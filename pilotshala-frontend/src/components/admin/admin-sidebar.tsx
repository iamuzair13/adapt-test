"use client";

import {
  BarChart3,
  Users,
  FileQuestion,
  LogOut,
  Home,
  Menu,
  CaptionsIcon,
  MedalIcon,
  NewspaperIcon,
  ImagesIcon,
  MessagesSquareIcon,
  QuoteIcon,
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
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth";
import { useEffect } from "react";

export function AdminSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const { open, toggleSidebar, setOpenMobile } = useSidebar();

  const isActive = (path: string) => {
    return pathname === path;
  };

  useEffect(() => {
    setOpenMobile(false);
  }, [pathname, setOpenMobile]);

  return (
    <Sidebar collapsible="icon" className="overflow-hidden">
      <SidebarHeader className="border-b">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Menu onClick={toggleSidebar} />
              <Link href="/" className="font-semibold">
                PilotShala
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive("/admin")}>
              <Link href="/admin">
                <BarChart3 className="h-4 w-4" />
                <span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive("/admin/users")}>
              <Link href="/admin/users">
                <Users className="h-4 w-4" />
                <span>Users</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive("/admin/questions")}>
              <Link href="/admin/questions">
                <FileQuestion className="h-4 w-4" />
                <span>Questions</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive("/admin/plans")}>
              <Link href="/admin/plans">
                <CaptionsIcon className="h-4 w-4" />
                <span>Subscription Plans</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive("/admin/queries")}>
              <Link href="/admin/queries">
                <MessagesSquareIcon className="h-4 w-4" />
                <span>Queries</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive("/admin/blogs")}>
              <Link href="/admin/blogs">
                <NewspaperIcon className="h-4 w-4" />
                <span>Blogs</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/admin/testimonials")}
            >
              <Link href="/admin/testimonials">
                <QuoteIcon className="h-4 w-4" />
                <span>Testimonials</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive("/admin/media")}>
              <Link href="/admin/media">
                <ImagesIcon className="h-4 w-4" />
                <span>Media</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive("/admin/ranking")}>
              <Link href="/admin/ranking">
                <MedalIcon className="h-4 w-4" />
                <span>Ranking</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarSeparator />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/">
                <Home className="h-4 w-4" />
                <span>Back to Website</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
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
              <span className="text-xs text-gray-500">{user.email}</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="ml-auto"
            onClick={logout}
          >
            <LogOut className="h-4 w-4" />
            <span className="sr-only">Log out</span>
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
