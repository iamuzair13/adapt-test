"use client";
import { DashboardHeading } from "@/components/dashboard/dashboard-heading";
import { usePractice } from "@/context/practice";
import { useAuth } from "@/context/auth";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import React from "react";

// Fallback books data for subjects that might not be in API
const fallbackBooks: Record<string, string[]> = {
  "Color Blind Test": ["Shall We Start?"],
};

const Practice = () => {
  const subject = decodeURIComponent(useParams().subject as string);
  const path = usePathname();

  const { getBooks } = usePractice();
  const { hasActiveSubscription } = useAuth();
  const apiBooks = getBooks(subject);
  
  // Use fallback if API doesn't return books
  const books = apiBooks && apiBooks.length > 0 ? apiBooks : (fallbackBooks[subject] || []);

  return (
    <div className="flex flex-col gap-6">
      <DashboardHeading
        title="Practice"
        desc="Practice and prepare for your exams."
      />

      <div className="flex flex-col gap-4 @container py-6 border-t">
        <div className="flex items-center gap-2 font-mono font-medium">
          <Link
            className="text-muted-foreground text-sm"
            href="/dashboard/practice"
          >
            Subjects
          </Link>
          <span>/</span>
          <Link href={`/dashboard/practice/${subject}`}>{subject}</Link>
        </div>

        {books?.length === 0 ? (
          <div className="flex items-center justify-center">
            <p></p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <h2 className="font-medium">Select Book</h2>
            <div className="w-full grid grid-cols-1 @[400px]:grid-cols-2 @[800px]:grid-cols-3 gap-4">
              {books?.slice(0, subject === 'Regulations' ? 1 : books.length).map((book: string) => (
                <Link
                  href={`${path}/${book}`}
                  key={book}
                  className="p-4 border rounded-lg hover:border-gray-400 select-none cursor-pointer"
                >
                  <h3 className="text-lg font-semibold text-center">{book}</h3>
                </Link>
              ))}
               {hasActiveSubscription && subject === "RTR" && (
                <Link href="/rtr-notes.pdf" className="p-4 border rounded-lg hover:border-gray-400 select-none cursor-pointer text-center font-bold">
                RTR (A) Notes
                </Link>
                
            )}
            {
              hasActiveSubscription && subject=== "Regulations" && (
                <Link
                  href="/Regulation Notes.pdf"
                  className="p-4 border rounded-lg hover:border-gray-400 select-none cursor-pointer text-center font-bold"
                >
                  Easy Regs Notes
                </Link>
              )
            }
             {
              hasActiveSubscription && subject=== "Meteorology" && (
                <button  className="p-4 border rounded-lg hover:border-gray-400 select-none cursor-not-allowed text-center font-bold text-gray-500">
                Easy Met Notes (Coming soon)
                </button>
              )
            }
            {
              hasActiveSubscription && subject==="Navigation" &&  (
                <Link
                  href="/General Navigation First edition 2026.pdf"
                  className="p-4 border rounded-lg hover:border-gray-400 select-none cursor-pointer text-center font-bold"
                  target="_blank"
                >
                  General Navigation Notes
                </Link>
              )
            }
            </div>
           
          </div>
        )}
      </div>
    </div>
  );
};

export default Practice;
