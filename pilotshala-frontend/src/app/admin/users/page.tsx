"use client";
import { Card, CardContent } from "@/components/ui/card";
import { AdminHeading } from "@/components/admin/admin-heading";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import {
  UsersProvider,
  UsersFilters,
  UsersList,
} from "@/components/admin/users";
import GroupExpiredUsers from "@/components/admin/users/GroupExpiredUsers";
import { CalendarIcon, ArrowUp,ArrowDown } from "lucide-react";

export default function UsersPage() {
  const [showExpiryGroups, setShowExpiryGroups] = useState(false);
  const [showScrollUp, setShowScrollUp] = useState(false);
  const [showScrollDown, setShowScrollDown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Find the scrollable container (main element)
      const scrollContainer = document.querySelector('main');
      if (scrollContainer) {
        const scrollTop = scrollContainer.scrollTop;
        const scrollHeight = scrollContainer.scrollHeight;
        const clientHeight = scrollContainer.clientHeight;
        
        // Show scroll up button if we're scrolled down more than 100px
        setShowScrollUp(scrollTop > 100);
        
        // Show scroll down button if we're not at the bottom and there's content to scroll
        const isAtBottom = scrollTop + clientHeight >= scrollHeight - 10; // 10px tolerance
        setShowScrollDown(!isAtBottom && scrollHeight > clientHeight);
      }
    };

    // Find the scrollable container (main element)
    const scrollContainer = document.querySelector('main');
    if (scrollContainer) {
      scrollContainer.addEventListener("scroll", handleScroll);
      handleScroll(); // Call once on mount
      
      return () => {
        scrollContainer.removeEventListener("scroll", handleScroll);
      };
    }
  }, []);

  const scrollToTop = () => {
    const scrollContainer = document.querySelector('main');
    if (scrollContainer) {
      scrollContainer.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const scrollToBottom = () => {
    const scrollContainer = document.querySelector('main');
    if (scrollContainer) {
      scrollContainer.scrollTo({
        top: scrollContainer.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      <AdminHeading
        title="Users"
        desc="Manage user accounts and permissions."
      />

      <div className="flex justify-between items-center">
        <Button
          variant={showExpiryGroups ? "default" : "outline"}
          onClick={() => setShowExpiryGroups(!showExpiryGroups)}
          className="flex items-center gap-2"
        >
          <CalendarIcon className="h-4 w-4" />
          {showExpiryGroups ? "Hide" : "Show"} Expiry Groups
        </Button>
      </div>

      {showExpiryGroups && (
        <Card className="w-full">
          <CardContent className="p-0">
            <GroupExpiredUsers />
          </CardContent>
        </Card>
      )}

      <Card className="w-full">
        <CardContent className="flex flex-col gap-4">
          <UsersProvider>
            <UsersFilters />
            <UsersList />
          </UsersProvider>
        </CardContent>
      </Card>

      {/* Floating Scroll Buttons */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col gap-3 z-[9999]">
        {showScrollUp && (
          <Button
            onClick={scrollToTop}
            size="icon"
            className="rounded-full shadow-2xl hover:shadow-2xl transition-all duration-200 bg-white hover:bg-gray-100 border w-10 h-10 text-black"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-5 w-5" />
          </Button>
        )}
        {showScrollDown && (
          <Button
            onClick={scrollToBottom}
            size="icon"
            className="rounded-full shadow-2xl hover:shadow-2xl transition-all duration-200 bg-white hover:bg-gray-100 border w-10 h-10 text-black"
            aria-label="Scroll to bottom"
          >
            <ArrowDown className="h-5 w-5" />
          </Button>
        )}
      </div>
    </div>
  );
}
