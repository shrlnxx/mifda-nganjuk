import { NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  isAuthConfigured,
  safeEqual,
} from "@/lib/auth/session";

// Pembatas percobaan login per IP. Di serverless sifatnya per-instance (best effort).
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const attempts = new Map<string, { count: number; first: number }>();

function getClientIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
}

export async function POST(req: Request) {
  if (!isAuthConfigured()) {
    return NextResponse.json(
      {
        message:
          "Login admin belum dikonfigurasi di server. Atur ADMIN_EMAIL, ADMIN_PASSWORD, dan ADMIN_SESSION_SECRET.",
      },
      { status: 503 }
    );
  }

  const ip = getClientIp(req);
  const now = Date.now();
  const record = attempts.get(ip);
  if (record && now - record.first < WINDOW_MS && record.count >= MAX_ATTEMPTS) {
    const minutes = Math.ceil((WINDOW_MS - (now - record.first)) / 60000);
    return NextResponse.json(
      { message: `Terlalu banyak percobaan gagal. Coba lagi dalam ${minutes} menit.` },
      { status: 429 }
    );
  }

  let email = "";
  let password = "";
  try {
    const body = await req.json();
    email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    password = typeof body?.password === "string" ? body.password : "";
  } catch {
    return NextResponse.json({ message: "Permintaan tidak valid." }, { status: 400 });
  }

  // Keduanya selalu dievaluasi agar waktu respons tidak membedakan email salah vs sandi salah.
  const [emailOk, passwordOk] = await Promise.all([
    safeEqual(email, process.env.ADMIN_EMAIL!.trim().toLowerCase()),
    safeEqual(password, process.env.ADMIN_PASSWORD!),
  ]);

  if (!emailOk || !passwordOk) {
    if (!record || now - record.first >= WINDOW_MS) {
      attempts.set(ip, { count: 1, first: now });
    } else {
      record.count += 1;
    }
    await new Promise((r) => setTimeout(r, 600));
    return NextResponse.json({ message: "Email atau kata sandi salah." }, { status: 401 });
  }

  attempts.delete(ip);
  const token = await createSessionToken(email);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return res;
}
