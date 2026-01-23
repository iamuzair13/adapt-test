"use client";
import { useAuth } from "@/context/auth";
import { cn } from "@/lib/utils";
import { MenuIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const MobileNav = () => {
  const [show, setShow] = React.useState(false);
  const { user, token, logout } = useAuth();
  const pathname = usePathname();

  React.useEffect(() => {
    setShow(false);
  }, [pathname]);

  return (
    <div>
      <div
        onClick={() => setShow(!show)}
        className="flex md:hidden cursor-pointer"
      >
        {show ? <XIcon /> : <MenuIcon />}
      </div>

      <div
        className={cn(
          "z-100 h-[calc(100vh-65px)] w-full left-0 bottom-0 fixed bg-background transition-all duration-300 ease-in-out flex flex-col items-center justify-center",
          show ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      >
        <div className="flex flex-col items-center justify-center h-full w-full gap-4 uppercase font-medium text-xl tracking-widest">
          {user?.isAdmin ? <Link href="/admin">Admin</Link> : null}
          {token ? <Link href="/dashboard">Dashboard</Link> : null}
          <Link href="/ground-classes">DGCA Ground Classes</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/about">About</Link>
          <Link href="/features">Features</Link>
          <Link href="/faqs">FAQs</Link>
          {token ? (
            <div onClick={logout}>Logout</div>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MobileNav;
