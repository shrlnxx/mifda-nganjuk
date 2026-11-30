"use client";

import React from "react";
import { usePathname } from "next/navigation";
import TopBannerAlert from "@/components/layout/TopBannerAlert";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function PublicLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "";
  const isAdminOrLogin =
    pathname.startsWith("/admin") || pathname.startsWith("/login");

  if (isAdminOrLogin) {
    return <div className="flex-1 w-full min-h-screen">{children}</div>;
  }

  return (
    <>
      <TopBannerAlert />
      <Navbar />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
    </>
  );
}

