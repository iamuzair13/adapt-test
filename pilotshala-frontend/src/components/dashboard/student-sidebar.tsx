/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import {
  BarChart3,
  GraduationCap,
  Home,
  LogOut,
  Settings,
  User,
  FileText,
  Calendar,
  HelpCircle,
  Menu,
  DollarSignIcon,
  NotebookPenIcon,
  SettingsIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth";
import { ThemeToggle } from "@/components/theme-toggle";
// import { Walkthrough } from "../walkthrough";
import { useEffect, useRef, useState } from "react";

export function StudentSidebar() {
  const pathname = usePathname();
  const { open, toggleSidebar, setOpenMobile } = useSidebar();
  const { user, logout, isSubscribed } = useAuth();
  const [init, setInit] = useState(false);



  const ref1 = useRef<any>(null);
  const ref2 = useRef<any>(null);
  const ref3 = useRef<any>(null);

  const isActive = (path: string) => {
    return pathname === path;
  };

  useEffect(() => {
    if (init) {
      setOpenMobile(!init);
    } else {
      setTimeout(() => {
        setOpenMobile(true);
        setInit(true);
      }, 500);
    }
  }, [pathname, setOpenMobile, init]);

  return (
    <>
      {/* <Walkthrough refs={[ref1, ref2, ref3]} /> */}
      <Sidebar collapsible="icon" className="overflow-hidden">
        <SidebarHeader className="border-b">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Menu onClick={toggleSidebar} />
                <Link href="/" className="font-semibold">
                  PilotShala
                </Link>
                <ThemeToggle />
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent className="p-2">
          <SidebarMenu>
            {(isSubscribed || user?.isAdmin || user?.verified || user?._id) && (
              <>
                <SidebarMenuItem ref={ref1}>
                  <SidebarMenuButton asChild isActive={isActive("/dashboard")}>
                    <Link href="/dashboard">
                      <Home className="h-4 w-4" />
                      <span>Dashboard</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem ref={ref2}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive("/dashboard/practice")}
                  >
                    <Link href="/dashboard/practice">
                      <NotebookPenIcon className="h-4 w-4" />
                      <span>Practice</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem ref={ref3}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive("/dashboard/exams")}
                  >
                    <Link href="/dashboard/exams">
                      <GraduationCap className="h-4 w-4" />
                      <span>Exams</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </>
            )}
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={isActive("/dashboard/subscription")}
              >
                <Link href="/dashboard/subscription">
                  <DollarSignIcon className="h-4 w-4" />
                  <span>Subscription</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={isActive("/dashboard/settings")}
              >
                <Link href="/dashboard/settings">
                  <SettingsIcon className="h-4 w-4" />
                  <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem className="hidden">
              <SidebarMenuButton
                asChild
                isActive={isActive("/dashboard/progress")}
              >
                <Link href="/dashboard/progress">
                  <BarChart3 className="h-4 w-4" />
                  <span>Progress</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem className="hidden">
              <SidebarMenuButton
                asChild
                isActive={isActive("/dashboard/schedule")}
              >
                <Link href="/dashboard/schedule">
                  <Calendar className="h-4 w-4" />
                  <span>Schedule</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem className="hidden">
              <SidebarMenuButton
                asChild
                isActive={isActive("/dashboard/resources")}
              >
                <Link href="/dashboard/resources">
                  <FileText className="h-4 w-4" />
                  <span>Resources</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          {/* <SidebarSeparator /> */}
          <SidebarMenu>
            <SidebarMenuItem className="hidden">
              <SidebarMenuButton
                asChild
                isActive={isActive("/dashboard/profile")}
              >
                <Link href="/dashboard/profile">
                  <User className="h-4 w-4" />
                  <span>Profile</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem className="hidden">
              <SidebarMenuButton
                asChild
                isActive={isActive("/dashboard/settings")}
              >
                <Link href="/dashboard/settings">
                  <Settings className="h-4 w-4" />
                  <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem className="hidden">
              <SidebarMenuButton asChild isActive={isActive("/dashboard/help")}>
                <Link href="/dashboard/help">
                  <HelpCircle className="h-4 w-4" />
                  <span>Help & Support</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <Link href="https://forms.gle/wpibuD9QqENeZdQ68" target="_blank">
            <img src="https://ik.imagekit.io/pilotshala/WhatsApp_Image_2025-12-11_at_18.05.03_a7499ae0_qw4zMiiqv.jpg" alt="Pilot Shala" className="w-full h-auto" />
          </Link>
        </SidebarContent>

        <SidebarFooter className="border-t p-2">
          <div className="flex items-center gap-4">
            {open && (
              <Avatar>
                <AvatarImage
                  src="/placeholder.svg?height=40&width=40"
                  alt="Admin User"
                />
                <AvatarFallback>
                  {user.name
                    .split(" ")
                    .map((a: string) => a.slice(0, 1))
                    .join("")
                    .slice(0, 2)}
                </AvatarFallback>
              </Avatar>
            )}
            {open && (
              <div className="flex flex-col">
                <span className="text-sm font-medium">{user.name}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{user.email}</span>
              </div>
            )}
            <div className="flex items-center gap-2 ml-auto">

              <Button
                variant="ghost"
                size="icon"
                onClick={logout}
              >
                <LogOut className="h-4 w-4" />
                <span className="sr-only">Log out</span>
              </Button>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
    </>
  );
}
