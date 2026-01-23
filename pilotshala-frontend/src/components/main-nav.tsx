"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Plane } from "lucide-react";
import { useAuth } from "@/context/auth";

export function MainNav() {
  const { token, user } = useAuth();
  return (
    <div className="flex items-center space-x-4 lg:space-x-6 flex-1">
      <Link href="/" className="flex items-center space-x-2">
        <Plane className="h-6 w-6 text-blue-600" />
        <span className="font-bold text-xl relative">
          PilotShala
          <span className="text-[6px]">TM</span>
        </span>
      </Link>
      <NavigationMenu className="mx-auto hidden md:flex">
        <NavigationMenuList>
          <NavigationMenuItem className="hidden">
            <NavigationMenuTrigger>Features</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-2">
                <li className="row-span-3">
                  <NavigationMenuLink asChild>
                    <Link
                      className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-blue-500 to-blue-700 p-6 no-underline outline-none focus:shadow-md"
                      href="/"
                    >
                      <Plane className="h-6 w-6 text-white" />
                      <div className="mb-2 mt-4 text-lg font-medium text-white">
                        PilotShala Platform
                      </div>
                      <p className="text-sm leading-tight text-white/90">
                        The most comprehensive MCQ preparation platform for
                        pilots
                      </p>
                    </Link>
                  </NavigationMenuLink>
                </li>
                <ListItem
                  href="/features/adaptive-learning"
                  title="Adaptive Learning"
                >
                  AI-powered system that adapts to your performance
                </ListItem>
                <ListItem
                  href="/features/performance-analytics"
                  title="Performance Analytics"
                >
                  Track your progress with detailed analytics
                </ListItem>
                <ListItem href="/features/study-planner" title="Study Planner">
                  Create personalized study plans
                </ListItem>
                <ListItem href="/features/mobile-access" title="Mobile Access">
                  Study anytime, anywhere with offline access
                </ListItem>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          {user?.isAdmin ? (
            <NavigationMenuItem>
              <Link href="/admin" passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  Admin
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          ) : null}
          {token ? (
            <NavigationMenuItem>
              <Link href="/dashboard" passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  Dashboard
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          ) : null}
            <NavigationMenuItem>
              <Link href="/ground-classes" passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                 DGCA Ground Classes
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/blog" passHref>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                Blog
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/pricing" passHref>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                Pricing
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/features" passHref>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                Features
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/about" passHref>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                About
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/faqs" passHref>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                FAQs
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
