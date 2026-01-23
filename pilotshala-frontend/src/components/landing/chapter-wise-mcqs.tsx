/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Card } from "../ui/card";
import {
  CHAPTER_LABEL,
  CHAPTER_HEADING,
  CHAPTER_FEATURE_1_TITLE,
  CHAPTER_FEATURE_1_DESC,
  CHAPTER_FEATURE_2_TITLE,
  CHAPTER_FEATURE_2_DESC,
  CHAPTER_FEATURE_3_TITLE,
  CHAPTER_FEATURE_3_DESC,
  CHAPTER_FEATURE_4_TITLE,
  CHAPTER_FEATURE_4_DESC,
  CHAPTER_BOTTOM_LINE,
} from "@/content/landing-page/4-chapter-wise-mcqs";

const ChapterWiseMCQs = () => {
  return (
    <section className="w-full px-4 py-12 md:py-16 ">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-800">
              {CHAPTER_LABEL}
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              {CHAPTER_HEADING}
            </h2>
          </div>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 mt-12">
          <Card className="flex flex-col items-center justify-center p-6 text-center rounded-xl border shadow-sm">
            <BookIcon className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold">{CHAPTER_FEATURE_1_TITLE}</h3>
            <p className="text-gray-500 mt-2">{CHAPTER_FEATURE_1_DESC}</p>
          </Card>
          <Card className="flex flex-col items-center justify-center p-6 text-center rounded-xl border shadow-sm">
            <CalendarIcon className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold">{CHAPTER_FEATURE_2_TITLE}</h3>
            <p className="text-gray-500 mt-2">{CHAPTER_FEATURE_2_DESC}</p>
          </Card>
          <Card className="flex flex-col items-center justify-center p-6 text-center rounded-xl border shadow-sm">
            <TargetIcon className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold">{CHAPTER_FEATURE_3_TITLE}</h3>
            <p className="text-gray-500 mt-2">{CHAPTER_FEATURE_3_DESC}</p>
          </Card>
          <Card className="flex flex-col items-center justify-center p-6 text-center rounded-xl border shadow-sm">
            <RefreshIcon className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold">{CHAPTER_FEATURE_4_TITLE}</h3>
            <p className="text-gray-500 mt-2">{CHAPTER_FEATURE_4_DESC}</p>
          </Card>
        </div>
        <div className="text-center mt-10">
          <p className="text-gray-500 italic">{CHAPTER_BOTTOM_LINE}</p>
        </div>
      </div>
    </section>
  );
};

function BookIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>
  );
}

function CalendarIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  );
}

function TargetIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

function RefreshIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M3 21v-5h5" />
    </svg>
  );
}

export default ChapterWiseMCQs;
