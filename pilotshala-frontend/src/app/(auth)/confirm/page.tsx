/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { confirmEmailApi, sendCodeApi } from "@/apis/user";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/auth";
import { openChatWidgetEvent } from "@/utils/events";
import { toastError } from "@/utils/toast";
import { useMutation } from "@tanstack/react-query";
import { Plane } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

export default function ConfirmEmailPage() {
  const [code, setCode] = useState("");
  const { login } = useAuth();

  const handleInputChange = (e: any) => {
    setCode(e.target.value.slice(0, 6));
  };

  const onSuccess = (data: any) => {
    if (data.token) {
      login(data.token, data.user);
    }
  };

  const confirm = useMutation({
    mutationFn: confirmEmailApi,
    onSuccess,
    onError: toastError,
  });

  const resend = useMutation({
    mutationFn: sendCodeApi,
    onSuccess: () => {
      toast.success("Code sent Successfully");
    },
    onError: toastError,
  });

  const handleSubmit = () => {
    confirm.mutate({ code });
  };
  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <div className="flex justify-center mb-4">
          <Link href="/" className="flex items-center space-x-2">
            <Plane className="h-6 w-6 text-blue-600" />
            <span className="font-bold text-xl">PilotShala</span>
          </Link>
        </div>

        <CardTitle className="text-2xl font-bold text-center mt-4">
          Check your email
        </CardTitle>
        <CardDescription className="text-center">
          We&apos;ve sent a confirmation code to your email address. Please
          check your inbox and enter the code to verify your account.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input
          maxLength={6}
          value={code}
          onChange={handleInputChange}
          className="text-center font-mono text-xl"
        />
      </CardContent>
      <CardFooter className="flex flex-col space-y-4">
        <Button
          onClick={handleSubmit}
          className="w-full bg-blue-600 hover:bg-blue-700"
        >
          Confirm Code
        </Button>
        <div className="text-center text-sm">
          Didn&apos;t receive the email?{" "}
          <button
            className="text-blue-600 hover:underline"
            onClick={() => resend.mutate()}
            disabled={resend.isPending}
          >
            Resend Code
          </button>
        </div>
        <div className="text-center text-sm">
          Need help?{" "}
          <button
            onClick={openChatWidgetEvent}
            className="text-blue-600 hover:underline"
          >
            Contact Support
          </button>
        </div>
      </CardFooter>
    </Card>
  );
}
