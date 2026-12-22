import React from "react";
import { CounselorSidebar } from "@/components/counselor/CounselorSidebar";
import { CounselorNavbar } from "@/components/counselor/CounselorNavbar";

export default function CounselorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gvk-bg flex overflow-x-hidden">
      {/* Persistent Desktop Sidebar */}
      <CounselorSidebar className="hidden lg:flex" />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0 w-full">
        <CounselorNavbar />
        <main className="flex-1 p-3 sm:p-4 md:p-6 lg:p-8 max-w-[1600px] w-full mx-auto min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
