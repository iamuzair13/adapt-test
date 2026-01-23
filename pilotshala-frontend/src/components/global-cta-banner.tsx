"use client";

import { useAuth } from "@/context/auth";
import Link from "next/link";
import { X, Crown} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const GlobalCTABanner = () => {
  const { user, hasAccess } = useAuth();
  const [isVisible, setIsVisible] = useState(() => {
    // Check if banner was dismissed in this session
    if (typeof window !== 'undefined') {
      return !sessionStorage.getItem('cta-banner-dismissed');
    }
    return true;
  });
  if (!user?._id || hasAccess || user?.isAdmin || !isVisible) {
    return null;
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-6 right-14 z-50 bg-white border-2 border-primary rounded-lg shadow-2xl max-w-sm"
        >
          <div className="p-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center">
                  <Crown className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  🚀 You are on <strong>Free Trial</strong>
                </h3>
                <p className="text-xs text-gray-600 mb-3">
                    You can access 2 subjects and attempt maximum of 2 full length exams.
                    Buy a plan to access all subjects and attempt unlimited exams.
                </p>
                <div className="flex items-center gap-2">
                  <Link
                    href="/dashboard/subscription"
                    className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 flex items-center gap-1 animate-pulse hover:animate-none hover:shadow-lg"
                  >
                    <Crown className="w-3 h-3" />
                    Upgrade Now
                  </Link>
                  <button
                    onClick={() => {
                      setIsVisible(false);
                      sessionStorage.setItem('cta-banner-dismissed', 'true');
                    }}
                    className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-1"
                    aria-label="Dismiss banner"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default GlobalCTABanner; 