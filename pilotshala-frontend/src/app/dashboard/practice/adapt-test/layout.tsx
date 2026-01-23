"use client";

import type React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth";
import { Info, LogOut } from "lucide-react";
import { FaPlane } from "react-icons/fa6";

export default function AdaptTestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const isActive = (path: string) => pathname === path;
  const isSectionActive = (prefix: string) => pathname?.startsWith(prefix);

  const userInitials = (user?.name || "")
    .split(" ")
    .filter(Boolean)
    .map((a: string) => a.slice(0, 1))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="h-screen overflow-hidden bg-white w-full">
      <header className="h-14 border-b border-black/20 bg-white">
        <div className="h-full flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <FaPlane className="text-[#1D4ED8]" />
            <span className="font-semibold text-black">PilotShala</span>
            <span className="text-black/40">..</span>
          </div>

          <Avatar>
            <AvatarFallback className="bg-[#0B4B6B] text-white">
              {userInitials || "U"}
            </AvatarFallback>
          </Avatar>
        </div>
      </header>

      <div className="flex h-[calc(100vh-56px)]">
        <aside className="w-[210px] bg-[#0B4B6B] text-white flex flex-col">
          <nav className="pt-2">
            <Link
              href="/dashboard/practice/adapt-test"
              className={`block px-4 py-2 text-[18px] leading-6 border-b border-white/20 ${
                isActive("/dashboard/practice/adapt-test")
                  ? "bg-[#3B82F6]"
                  : "hover:bg-white/10"
              }`}
            >
              Dashboard
            </Link>
            <Link
              href="/dashboard/practice/adapt-test/exam"
              className={`block px-4 py-2 text-[18px] leading-6 border-b border-white/20 ${
                isSectionActive("/dashboard/practice/adapt-test/exam")
                  ? "bg-[#3B82F6]"
                  : "hover:bg-white/10"
              }`}
            >
              ADAPT Exam
            </Link>
            <Link
              href="/dashboard/practice/adapt-test/results"
              className={`block px-4 py-2 text-[18px] leading-6 border-b border-white/20 ${
                isSectionActive("/dashboard/practice/adapt-test/results")
                  ? "bg-[#3B82F6]"
                  : "hover:bg-white/10"
              }`}
            >
              Results
            </Link>
            <Link
              href="/dashboard/practice/adapt-test/settings"
              className={`block px-4 py-2 text-[18px] leading-6 border-b border-white/20 ${
                isSectionActive("/dashboard/practice/adapt-test/settings")
                  ? "bg-[#3B82F6]"
                  : "hover:bg-white/10"
              }`}
            >
              Settings
            </Link>
            <Link
              href="/dashboard/practice/adapt-test/pricing"
              className={`block px-4 py-2 text-[18px] leading-6 border-b border-white/20 ${
                isSectionActive("/dashboard/practice/adapt-test/pricing")
                  ? "bg-[#3B82F6]"
                  : "hover:bg-white/10"
              }`}
            >
              Pricing
            </Link>
          </nav>

          <div className="mt-auto border-t border-black/20 bg-white text-black">
            <div className="flex items-center gap-3 px-3 py-2">
              <Avatar className="size-8">
                <AvatarFallback className="bg-black/10 text-black">
                  {userInitials || "A"}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0 flex-1">
                <div className="text-[12px] font-semibold leading-4 truncate">Admin</div>
                <div className="text-[10px] text-black/60 leading-4 truncate">
                  {user?.email || ""}
                </div>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={logout}
                className="h-8 w-8"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </aside>

        <main className="flex-1 overflow-hidden bg-white">
          <div className="h-10 bg-[#D83434] text-white flex items-center justify-center gap-3 px-4">
            <Info className="h-5 w-5" />
            <span className="font-semibold text-[18px] leading-5">
              You have 3 practice rounds available.
            </span>
          </div>

          <div className="h-[calc(100%-40px)] overflow-y-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
