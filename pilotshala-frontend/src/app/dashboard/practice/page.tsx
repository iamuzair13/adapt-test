"use client";

import { DashboardHeading } from "@/components/dashboard/dashboard-heading";
import { usePractice } from "@/context/practice";
import RTRPracticePopUp from "@/components/dashboard/rtr-practice-popup";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth";
const Practice = () => {
  const { subjects, isLoading, isInitialLoading } = usePractice();
  const router = useRouter();
  const { hasActiveSubscription, user } = useAuth();
  const hasPremiumAccess = hasActiveSubscription || user?.isAdmin || user?.isManager || user?.isTeam;
  console.log(subjects);
  // Show loading state if subjects are not loaded yet
  if (isLoading || isInitialLoading) {
    return (
      <div className="flex flex-col gap-6">
        <DashboardHeading
          title="Practice"
          desc="Practice and prepare for your exams."
        />
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400">Loading subjects...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show empty state if no subjects are available
  if (subjects.length === 0) {
    return (
      <div className="flex flex-col gap-6">
        <DashboardHeading
          title="Practice"
          desc="Practice and prepare for your exams."
        />
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400">No subjects available at the moment.</p>
          </div>
        </div>
      </div>
    );
  }

  const handleRTRPracticeStart = () => {
    router.push('/dashboard/practice/RTR');
  };

  return (
    <div className="flex flex-col gap-6">
      <DashboardHeading
        title="Practice"
        desc="Practice and prepare for your exams."
      />

      <div className="flex flex-col gap-8 @container py-6 border-t">
        <div className="flex items-center gap-2 font-mono font-medium">
          <h2 className="text-foreground">Subjects</h2>
        </div>
        <div className="w-full grid grid-cols-1 @[400px]:grid-cols-2 @[800px]:grid-cols-3 gap-4">
          {subjects.slice(0, -1).map((subject: string) => {
            const isRTRSubject = subject.includes('RTR')

            // For RTR subjects, show the popup instead of direct navigation
            if (isRTRSubject) {
              return (
                <RTRPracticePopUp
                  key={subject}
                  onStartPractice={handleRTRPracticeStart}
                >
                  <div className="p-4 border rounded-lg hover:border-gray-400 dark:hover:border-gray-600 select-none cursor-pointer">
                    <h3 className="text-lg font-semibold text-center text-foreground">{subject} (A)</h3>
                  </div>
                </RTRPracticePopUp>
              );
            }

            // For other subjects, use direct navigation
            const isMeteorology = subject === "Meteorology";
            const showFreeBadge = isMeteorology && !hasPremiumAccess;
            
            return (
              <Link
                href={`/dashboard/practice/${subject}`}
                key={subject}
                className="p-4 border rounded-lg hover:border-gray-400 dark:hover:border-gray-600 select-none cursor-pointer relative"
              >
                <h3 className="text-lg font-semibold text-center text-foreground">{subject}</h3>
                {showFreeBadge && (
                  <span className="absolute top-2 right-2 bg-green-500 text-white text-xs font-medium px-2 py-0.5 rounded">
                    Free
                  </span>
                )}
              </Link>
            );
          })}
        </div>
        <div className="flex items-center gap-2 font-mono font-medium">
          <h2 className="text-foreground">Other Tests</h2>
        </div>
        <div className="w-full grid grid-cols-1 @[400px]:grid-cols-2 @[800px]:grid-cols-3 gap-4">

          <button

            className="p-4 border text-gray-500 dark:text-gray-400 rounded-lg select-none cursor-not-allowed opacity-90 relative "
          >
            <h3 className="text-lg font-semibold text-center">ELP Test (Coming Soon)</h3>
          </button>

          <Link href="/dashboard/practice/adapt-test" className="w-full">
            <button

              className="w-full p-4 border hover:border-gray-400 dark:hover:border-gray-600 cursor-pointer rounded-lg relative "
            >
              <h3 className="text-lg font-semibold text-center text-foreground">ADAPT Test</h3>
            </button>
          </Link>
          <Link href="/dashboard/practice/Color Blind Test" className="w-full">
            <button

              className="w-full p-4 border hover:border-gray-400 dark:hover:border-gray-600 cursor-pointer rounded-lg relative "
            >
              <h3 className="text-lg font-semibold text-center text-foreground">Color Blind Test</h3>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Practice;
