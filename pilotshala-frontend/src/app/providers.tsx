"use client";

import { GoogleOAuthProvider } from "@react-oauth/google";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "@/context/auth";
import { ThemeProvider } from "@/components/theme-provider";
import { Heartbeat } from "@/components/heartbeat";
import { Suspense } from "react";
import { PracticeProvider } from "@/context/practice";

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 3,
    },
  },
});

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_OAUTH_CLIENT_ID!}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Suspense
            fallback={
              <div className="h-screen w-full flex items-center justify-center">
                Loading...
              </div>
            }
          >
            <Heartbeat />
            <AuthProvider>
              <PracticeProvider>{children}</PracticeProvider>
            </AuthProvider>
          </Suspense>
        </ThemeProvider>
      </QueryClientProvider>
    </GoogleOAuthProvider>
  );
}
