import type { Metadata, Viewport } from "next";
import "@/lib/fontawesome";
import "./globals.css";
import PublicLayoutWrapper from "@/components/layout/PublicLayoutWrapper";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://miftahulhudanganjuk.sch.id"
  ),
  title: "Pondok Pesantren Miftahul Huda Nganjuk | Salafiyah, Formal",
  description:
    "Website Resmi Pondok Pesantren Miftahul Huda, Cerme, Pace, Nganjuk Jawa Timur. Berdiri sejak 1858, membina santri mandiri, berakhlak mulia, dan berwawasan global.",
  keywords: [
    "Pondok Pesantren Miftahul Huda",
    "PPMH Nganjuk",
    "Ponpes Mifda",
    "Pesantren Nganjuk",
    "Pendaftaran Santri Baru Nganjuk",
    "Pondok Pesantren Salafiyah Nganjuk",
    "Pondok Cerme Pace",
  ],
  authors: [{ name: "Pondok Pesantren Miftahul Huda" }],
  icons: {
    icon: "/images/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0037b0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
      </head>
      <body className="bg-surface text-on-surface antialiased flex flex-col min-h-screen selection:bg-primary-fixed selection:text-primary">
        <PublicLayoutWrapper>{children}</PublicLayoutWrapper>
      </body>
    </html>
  );
}
