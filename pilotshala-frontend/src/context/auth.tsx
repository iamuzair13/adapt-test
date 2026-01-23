/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";
import { AUTH_TOKEN, AUTH_USER } from "@/constants/storage";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useContext } from "react";
import { FaEarthAsia, FaPlane } from "react-icons/fa6";
import { motion } from "motion/react";
import { userDetailsApi } from "@/apis/user";

const protectedRoutes = ["/admin", "/dashboard"];
const authRoutes = ["/login", "/register"];
const adminRoutes = ["/admin"];

interface AuthProviderProps {
  children?: React.ReactNode;
}

interface IAuthContext {
  login: (token: string, user: any) => void;
  logout: () => void;
  updateUser: (user: any) => void;
  token: string | null;
  user: any;
  isLoading: boolean;
  isSubscribed: boolean;
  hasActiveSubscription: boolean;
  hasFreeTrial: boolean;
  hasAccess: boolean;
  refreshUser: () => void;
}

const AuthContext = React.createContext<IAuthContext | null>(null);

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();

  const [token, setToken, tokenMounted] = useLocalStorage<string | null>(
    AUTH_TOKEN,
    null
  );
  const [user, setUser, userMounted] = useLocalStorage<any>(AUTH_USER, {});
  const [isLoading, setIsLoading] = React.useState(true);
  const [isRedirecting, setRedirecting] = React.useState(false);
  const redirect = useSearchParams().get("redirect");
  const plan = useSearchParams().get("plan");

  const login: IAuthContext["login"] = (token, user) => {
    setToken(token);
    setUser(user);
  };

  const logout: IAuthContext["logout"] = () => {
    setToken(null);
    setUser({});
  };

  const updateUser = (updatedUser: any) => {
    setUser(updatedUser);
  };

  const refreshUser = () => {
    userDetailsApi().then(setUser);
  };

  // Check if user has active subscription OR free trial access
  const isSubscribed = user.subscription?.status === "active" || user.subscription?.free === true;

  // Check if user has active subscription (paid plan or admin-granted access)
  const hasActiveSubscription = user.subscription?.status === "active";
  
  // Check if user has free trial access (but not active subscription)
  const hasFreeTrial = user.subscription?.free === true && user.subscription?.status !== "active";
  
  // Check if user has any form of access (subscription or free trial)
  // Note: Users with both free: true and status: active are treated as premium users
  const hasAccess = hasActiveSubscription || hasFreeTrial;

  React.useEffect(() => {
    refreshUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    setRedirecting(true);
    if (tokenMounted && userMounted) {
      if (!token) {
        if (protectedRoutes.some((route) => pathname.startsWith(route)))
          router.push("/login");
      } else if (pathname.startsWith("/confirm") && user?.verified)
        router.push("/dashboard");
      else if (user?.verified && redirect) {
        if (plan) router.push(redirect + `?plan=${plan}`);
        else router.push(redirect);
      } else if (authRoutes.some((route) => pathname.startsWith(route)))
        router.push("/dashboard");
      else if (
        protectedRoutes.some((route) => pathname.startsWith(route)) &&
        !user?.verified &&
        !pathname.startsWith("/dashboard/practice") // Allow unverified users to access practice (has its own topic locking)
      )
        if (redirect) router.push(`/confirm?redirect=${redirect}`);
        else router.push("/confirm");
      else if (
        adminRoutes.some((route) => pathname.startsWith(route)) &&
        !user?.isAdmin && !user?.isManager && !user?.isTeam
      )
        router.push("/");
      else if (pathname.startsWith("/confirm") && user?.verified) {
        router.push("/dashboard");
      } else if (
        // Only redirect to subscription if user is on exams (practice has its own topic-level locking)
        // AND user doesn't have access AND is not already on subscription page
        !user.isAdmin && !user.isManager && !user.isTeam &&
        !isSubscribed &&
        !user?.verified &&
        !user?._id &&
        pathname.startsWith("/dashboard/exams") &&
        !pathname.startsWith("/dashboard/subscription") &&
        pathname !== "/" // Don't redirect if user is on homepage
      ) {
        router.push("/dashboard/subscription");
      }
    }
    setRedirecting(false);
  }, [
    tokenMounted,
    userMounted,
    token,
    pathname,
    user.isAdmin,
    user.isManager,
    user.isTeam,
    user?.verified,
    user?._id,
    router,
    isSubscribed,
    redirect,
    plan,
  ]);

  React.useEffect(() => {
    if (tokenMounted && userMounted) {
      setIsLoading(false);
    }
  }, [tokenMounted, userMounted]);

  if (!userMounted || !tokenMounted) {
    return null;
  }

  return (
    <AuthContext.Provider
      value={{
        logout,
        login,
        updateUser,
        token,
        user,
        isLoading,
        isSubscribed,
        refreshUser,
        hasActiveSubscription,
        hasFreeTrial,
        hasAccess,
      }}
    >
      {isLoading ? (
        <div className="bg-white top-0 left-0 w-full h-screen z-[99999] fixed flex items-center justify-center">
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear",
            }}
            id="loading"
            className="w-32 h-32 relative rounded-full"
          >
            <FaPlane className="absolute top-0 -translate-1/2 left-1/2 size-6" />
          </motion.div>
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-1/2 left-1/2 -translate-1/2 size-24 bg-green-700 rounded-full"
          >
            <FaEarthAsia className="size-full text-sky-400" />
          </motion.div>
        </div>
      ) : isRedirecting ? (
        <div className="bg-white top-0 left-0 w-full h-screen z-[99999] fixed flex items-center justify-center">
          <motion.div>Redirecting...</motion.div>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const state = useContext(AuthContext);
  if (!state) throw new Error(`state is undefined`);

  return state;
};
