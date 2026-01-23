"use client";
import type React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { StudentSidebar } from "@/components/dashboard/student-sidebar";
import Script from "next/script";
import AuthProvider from "./auth-provider";
import { usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdaptShell = pathname?.startsWith("/dashboard/practice/adapt-test");

  return (
    <div className="h-screen overflow-hidden bg-background w-full">
      
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <AuthProvider>
        {isAdaptShell ? (
          <>{children}</>
        ) : (
          <SidebarProvider defaultOpen={true}>
            <div className="flex h-screen overflow-hidden w-full sticky top-0">
              <StudentSidebar />
              <div className="flex flex-1 flex-col h-screen overflow-hidden sm:pr-10">
                <main className="flex-1 overflow-y-auto p-4 lg:p-6 relative">
                  {children}
                </main>
              </div>
            </div>
          </SidebarProvider>
        )}
      </AuthProvider>
    </div>
  );
}
