"use client";
import type React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { useScheduledBlogs } from "@/hooks/use-scheduled-blogs";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Initialize scheduled blogs monitoring
  useScheduledBlogs();

  return (
    <div className="h-screen overflow-hidden bg-gray-50 w-full">
      <SidebarProvider defaultOpen={true}>
        <div className="flex h-screen overflow-hidden w-full sticky top-0">
          <AdminSidebar />
          <div className="flex flex-1 flex-col h-screen overflow-hidden pr-10">
            <main className="flex-1 overflow-y-auto p-4 lg:p-6">
              {children}
            </main>
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
}
