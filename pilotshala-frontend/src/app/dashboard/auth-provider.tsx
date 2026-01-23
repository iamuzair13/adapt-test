"use client";
import { useAuth } from "@/context/auth";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { token } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!token) {
      router.push("/login");
    }
  }, [token, router]);
  if (!token) {
    return (
      <div className="flex items-center justify-center h-screen">
        <h1 className="text-2xl font-bold">Redirecting...</h1>
      </div>
    );
  }
  return <div>{children}</div>;
};

export default AuthProvider;
