"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MainNav } from "@/components/main-nav";
import { useAuth } from "@/context/auth";
import MobileNav from "./mobile-nav";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  const { token, logout } = useAuth();
  return (
    <header className="sticky  top-0 z-50 w-full border-b bg-background">
      <div className="  bg-red-800 ">
              <div className="flex items-center justify-center gap-4 p-2 px-6 inset-0">
                <h1 className="text-white font-medium text-xs md:text-base">Admissions Open for Pilot Shala DGCA Ground Classes</h1>
                <Link href='https://forms.gle/wpibuD9QqENeZdQ68' target="_blank" className="underline text-white ">Enroll Now</Link>
              </div>
          </div>
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <MainNav />
        <div className="hidden md:flex items-center space-x-4">
          <ThemeToggle />
          {token ? (
            <Button onClick={logout} variant="ghost">
              Logout
            </Button>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost">Log in</Button>
              </Link>
              <Link href="/register">
                <Button>Sign up</Button>
              </Link>
            </>
          )}
        </div>

        <div className="flex md:hidden items-center space-x-2">
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
