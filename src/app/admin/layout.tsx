"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminNavbar } from "@/components/admin/AdminNavbar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // If on admin login page, render bare without the admin shell
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-gvk-bg flex overflow-x-hidden">
      {/* Admin Sidebar */}
      <AdminSidebar
        isMobileOpen={mobileMenuOpen}
        setIsMobileOpen={setMobileMenuOpen}
      />

      {/* Main Admin Workspace */}
      <div className="flex-1 flex flex-col min-w-0 w-full">
        <AdminNavbar
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />
        <main className="flex-1 p-3 sm:p-4 md:p-6 lg:p-8 max-w-[1700px] w-full mx-auto space-y-5 sm:space-y-6 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
