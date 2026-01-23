"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plane, ArrowLeft, Mail, Lock, Shield } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { 
  sendPasswordResetOtpApi, 
  verifyPasswordResetOtpApi, 
  resetPasswordApi 
} from "@/apis/user";
import { toastError,toastSuccess} from "@/utils/toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

// Step 1: Email validation schema
const emailSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

// Step 2: OTP validation schema
const otpSchema = z.object({
  otp: z.string().min(6, "OTP must be at least 6 characters").max(6, "OTP must be 6 characters"),
});

// Step 3: Password validation schema
const passwordSchema = z.object({
  newPassword: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Password must contain at least one uppercase letter, one lowercase letter, and one number"),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type Step = "email" | "otp" | "password";

export default function ForgetPasswordPage() {
  const [currentStep, setCurrentStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  // Step 1: Email form
  const emailForm = useForm({
    resolver: zodResolver(emailSchema),
    mode: "all",
  });

  // Step 2: OTP form
  const otpForm = useForm({
    resolver: zodResolver(otpSchema),
    mode: "all",
  });

  // Step 3: Password form
  const passwordForm = useForm({
    resolver: zodResolver(passwordSchema),
    mode: "all",
  });

  // Reset all forms on component mount to ensure clean state
  useEffect(() => {
    emailForm.reset({
      email: ''
    });
    otpForm.reset({
      otp: ''
    });
    passwordForm.reset({
      newPassword: '',
      confirmPassword: ''
    });
  }, []);

  // Function to completely clear password form
  const clearPasswordForm = () => {
    passwordForm.setValue('newPassword', '');
    passwordForm.setValue('confirmPassword', '');
    passwordForm.clearErrors();
  };

  // Clear password form when moving to password step
  useEffect(() => {
    if (currentStep === 'password') {
      clearPasswordForm();
    } else {
      // Clear password form when moving away from password step
      clearPasswordForm();
    }
  }, [currentStep]);

  // Cleanup effect to reset forms when component unmounts
  useEffect(() => {
    return () => {
      clearPasswordForm();
    };
  }, []);

  // Mutations
  const sendOtpMutation = useMutation({
    mutationFn: sendPasswordResetOtpApi,
    onSuccess: () => {
      toastSuccess("OTP sent to your email address");
      // Clear the OTP form when moving to next step
      otpForm.reset();
      setCurrentStep("otp");
    },
    onError: toastError,
  });

  const verifyOtpMutation = useMutation({
    mutationFn: verifyPasswordResetOtpApi,
    onSuccess: () => {
      toastSuccess("OTP verified successfully");
      // Clear the password form completely
      clearPasswordForm();
      setCurrentStep("password");
    },
    onError: toastError,
  });

  const resetPasswordMutation = useMutation({
    mutationFn: resetPasswordApi,
    onSuccess: () => {
      toastSuccess("Password reset successfully! You can now login with your new password.");
      // Redirect to login page
      window.location.href = "/login";
    },
    onError: toastError,
  });

  // Step 1: Handle email submission
  const handleEmailSubmit = async (formData: { email: string }) => {
    setEmail(formData.email);
    sendOtpMutation.mutate({ email: formData.email });
  };

  // Step 2: Handle OTP submission
  const handleOtpSubmit = async (formData: { otp: string }) => {
    setOtp(formData.otp);
    verifyOtpMutation.mutate({ email, otp: formData.otp });
  };

  // Step 3: Handle password reset
  const handlePasswordSubmit = async (formData: { newPassword: string; confirmPassword: string }) => {
    resetPasswordMutation.mutate({ 
      email, 
      otp, 
      newPassword: formData.newPassword 
    });
  };

  // Resend OTP
  const handleResendOtp = () => {
    sendOtpMutation.mutate({ email });
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-6">
      <div className="flex items-center space-x-4">
        <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
          currentStep === "email" || currentStep === "otp" || currentStep === "password"
            ? "bg-blue-600 border-blue-600 text-white"
            : "border-gray-300 text-gray-500"
        }`}>
          1
        </div>
        <div className={`w-12 h-0.5 ${
          currentStep === "otp" || currentStep === "password" ? "bg-blue-600" : "bg-gray-300"
        }`} />
        <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
          currentStep === "otp" || currentStep === "password"
            ? "bg-blue-600 border-blue-600 text-white"
            : "border-gray-300 text-gray-500"
        }`}>
          2
        </div>
        <div className={`w-12 h-0.5 ${
          currentStep === "password" ? "bg-blue-600" : "bg-gray-300"
        }`} />
        <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
          currentStep === "password"
            ? "bg-blue-600 border-blue-600 text-white"
            : "border-gray-300 text-gray-500"
        }`}>
          3
        </div>
      </div>
    </div>
  );

  const renderEmailStep = () => (
    <Form {...emailForm}>
      <form onSubmit={emailForm.handleSubmit(handleEmailSubmit)} className="space-y-8">
        <FormField
          control={emailForm.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email Address</FormLabel>
              <FormControl>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input 
                    placeholder="Enter your email address" 
                    className="pl-10 h-12"
                    {...field} 
                  />
                </div>
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />
        
        <Button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-base"
          disabled={sendOtpMutation.isPending}
        >
          {sendOtpMutation.isPending ? "Sending OTP..." : "Send OTP"}
        </Button>
      </form>
    </Form>
  );

  const renderOtpStep = () => (
    <Form {...otpForm}>
      <form onSubmit={otpForm.handleSubmit(handleOtpSubmit)} className="space-y-8">
        <div className="text-center space-y-2">
          <p className="text-sm text-gray-600">
            We&apos;ve sent a 6-digit OTP to <span className="font-medium">{email}</span>
          </p>
          <p className="text-xs text-gray-500">
            Please check your email and enter the OTP below
          </p>
        </div>

        <FormField
          control={otpForm.control}
          name="otp"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Enter OTP</FormLabel>
              <FormControl>
                <div className="relative">
                  <Shield className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input 
                    placeholder="Enter 6-digit OTP" 
                    className="pl-10 text-center text-lg tracking-widest h-12"
                    maxLength={6}
                    {...field} 
                  />
                </div>
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />
        
        <Button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-base"
          disabled={verifyOtpMutation.isPending}
        >
          {verifyOtpMutation.isPending ? "Verifying..." : "Verify OTP"}
        </Button>

        <div className="text-center">
          <button
            type="button"
            onClick={handleResendOtp}
            disabled={sendOtpMutation.isPending}
            className="text-sm text-blue-600 hover:underline disabled:text-gray-400"
          >
            {sendOtpMutation.isPending ? "Sending..." : "Resend OTP"}
          </button>
        </div>
      </form>
    </Form>
  );

  const renderPasswordStep = () => {
    // Only render the form when we're actually on the password step
    if (currentStep !== 'password') {
      return null;
    }
    
    return (
      <Form {...passwordForm} key="password-step">
        <form onSubmit={passwordForm.handleSubmit(handlePasswordSubmit)} className="space-y-8">
        <div className="text-center space-y-2">
          <p className="text-sm text-gray-600">
            Create a new password for your account
          </p>
        </div>

        <FormField
          control={passwordForm.control}
          name="newPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>New Password</FormLabel>
              <FormControl>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input 
                    placeholder="Enter new password" 
                    type="password"
                    className="pl-10 h-12"
                    autoComplete="new-password"
                    value={passwordForm.watch('newPassword') || ''}
                    onChange={(e) => passwordForm.setValue('newPassword', e.target.value)}
                    onBlur={field.onBlur}
                    name={field.name}
                    ref={field.ref}
                  />
                </div>
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={passwordForm.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirm Password</FormLabel>
              <FormControl>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input 
                    placeholder="Confirm new password" 
                    type="password"
                    className="pl-10 h-12"
                    autoComplete="new-password"
                    value={passwordForm.watch('confirmPassword') || ''}
                    onChange={(e) => passwordForm.setValue('confirmPassword', e.target.value)}
                    onBlur={field.onBlur}
                    name={field.name}
                    ref={field.ref}
                  />
                </div>
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />
        
        <Button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-base"
          disabled={resetPasswordMutation.isPending}
        >
          {resetPasswordMutation.isPending ? "Resetting Password..." : "Reset Password"}
        </Button>
      </form>
    </Form>
    );
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case "email":
        return "Forgot Password";
      case "otp":
        return "Verify OTP";
      case "password":
        return "Set New Password";
      default:
        return "Forgot Password";
    }
  };

  const getStepDescription = () => {
    switch (currentStep) {
      case "email":
        return "Enter your email address to receive a password reset OTP";
      case "otp":
        return "Enter the 6-digit OTP sent to your email";
      case "password":
        return "Create a strong new password for your account";
      default:
        return "Enter your email address to receive a password reset OTP";
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case "email":
        return renderEmailStep();
      case "otp":
        return renderOtpStep();
      case "password":
        return renderPasswordStep();
      default:
        return renderEmailStep();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Card className="max-w-4xl md:min-w-2xl">
        <CardHeader className="space-y-1">
          <div className="flex justify-center mb-4">
            <Link href="/" className="flex items-center space-x-2">
              <Plane className="h-6 w-6 text-blue-600" />
              <span className="font-bold text-xl">PilotShala</span>
            </Link>
          </div>
          
          {currentStep !== "email" && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                if (currentStep === "otp") setCurrentStep("email");
                if (currentStep === "password") setCurrentStep("otp");
              }}
              className="absolute top-4 left-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          )}

          {renderStepIndicator()}
          
          <CardTitle className="text-2xl font-bold text-center">
            {getStepTitle()}
          </CardTitle>
          <CardDescription className="text-center">
            {getStepDescription()}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="px-8 py-6">
          {renderCurrentStep()}
        </CardContent>
        
        <div className="px-6 pb-6">
          <div className="text-center text-sm">
            Remember your password?{" "}
            <Link href="/login" className="text-blue-600 hover:underline">
              Sign in
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
}
