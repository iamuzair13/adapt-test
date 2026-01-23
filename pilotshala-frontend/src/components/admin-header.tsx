"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MainNav } from "@/components/main-nav";
import { useAuth } from "@/context/auth";
import { ThemeToggle } from "@/components/theme-toggle";

export function AdminHeader() {
  const { token, logout } = useAuth();
  return (
    <header className="sticky px-4 top-0 z-50 w-full border-b bg-background">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <MainNav />
        <div className="flex items-center space-x-4">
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
      </div>
    </header>
  );
}
