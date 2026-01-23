"use client";

import type React from "react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { HeadphonesIcon, X } from "lucide-react";
import { useAuth } from "@/context/auth";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { useMutation } from "@tanstack/react-query";
import { sendQueryApi } from "@/apis/query";
import { toastError } from "@/utils/toast";
import { toast } from "sonner";
import { usePathname } from "next/navigation";

export function ContactWidget() {
  const { user } = useAuth();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);

  const send = useMutation({
    mutationFn: sendQueryApi,
    onSuccess: () => {
      setIsSent(true);
      setMessage("");
    },
    onError: toastError,
  });

  const toggleChat = () => {
    setIsOpen(!isOpen);
    setIsSent(false);
  };

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in all fields.");
    } else {
      send.mutate({
        formData: { name, email, message },
      });
      setMessage("");
    }
  };

  useEffect(() => {
    const handleOpenWidget = () => setIsOpen(true);
    window.addEventListener("open-contact-widget", handleOpenWidget);
    return () => {
      window.removeEventListener("open-contact-widget", handleOpenWidget);
    };
  }, []);

  return (
    <>
      {/* Chat Widget */}
      {isOpen && (
        <Card
          className={`fixed flex flex-col gap-0 bottom-16 border rounded-xl overflow-hidden border-white right-2 w-80 p-0 bg-white shadow-2xl z-100 transition-all duration-300 h-[520px]`}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-blue-600 text-white">
            <div className="flex items-center space-x-2">
              <HeadphonesIcon className="h-5 w-5" />
              <div>
                <h3 className="font-semibold text-sm">Pilot Shala Support</h3>
                <p className="text-xs opacity-90">We&apos;re here to help!</p>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleChat}
                className="h-6 w-6 p-0 text-white hover:bg-blue-700"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>

          {isSent ? (
            <div className="flex-1 flex flex-col items-center justify-center p-4 h-full overflow-hidden bg-gray-50">
              <div className="text-center">
                <HeadphonesIcon className="h-8 w-8 mx-auto mb-2 text-green-600" />
                <h3 className="text-lg font-semibold">Message Sent!</h3>
                <p className="text-sm text-gray-500 mt-2">
                  Thank you for reaching out! We will get back to you soon.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col gap-4 p-4 h-full overflow-hidden bg-gray-50">
              <div className="flex flex-col gap-1">
                <Label>Name</Label>
                <Input
                  placeholder="Enter your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1">
                <Label>Email</Label>
                <Input
                  placeholder="Enter your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1 flex-1">
                <Label>Message</Label>
                <Textarea
                  placeholder="Type your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-1"
                />
              </div>

              <Button
                disabled={
                  !name.trim() ||
                  !email.trim() ||
                  !message.trim() ||
                  send.isPending
                }
                onClick={handleSubmit}
              >
                Submit
              </Button>
            </div>
          )}
        </Card>
      )}

      {/* Chat Toggle Button */}

      <Button
        onClick={toggleChat}
        className={
          pathname?.startsWith("/dashboard/practice/adapt-test")
            ? "fixed bottom-2 right-2 size-12 rounded-full bg-[#0B4B6B] hover:bg-[#083A54] shadow-lg z-50 transition-all duration-300 group"
            : "fixed bottom-2 right-2 size-12 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg z-50 transition-all duration-300 hover:scale-110 group"
        }
        size="sm"
      >
        {isOpen ? (
          <X className="size-5 text-white" />
        ) : (
          <div className="relative">
            <HeadphonesIcon className="size-5 text-white" />
          </div>
        )}

        <div className="absolute bg-gray-800 rounded-sm right-1/2 px-2 py-1 text-xs text-white opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:-translate-x-7 transform">
          Contact
        </div>
      </Button>
    </>
  );
}
