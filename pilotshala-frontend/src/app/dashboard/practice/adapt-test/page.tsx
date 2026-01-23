"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdaptTest() {
  return (
    <div className="px-12 pt-10">
      <h1 className="text-[48px] leading-[52px] font-black text-black">
        Welcome to ADAPT
      </h1>

      <div className="mt-6">
        <div className="font-bold text-[18px] text-black">ADAPT Test Rules:</div>
        <ul className="mt-2 list-disc pl-6 text-[18px] leading-7 text-black">
          <li>Strict time limit for each section</li>
          <li>No calculator, no mobile, no notes allowed</li>
          <li>Questions are MCQ + task-based</li>
          <li>Once a test starts, you cannot go back</li>
          <li>Accuracy + speed both matter</li>
          <li>
            Instructions are given before each test, and you must follow them carefully
          </li>
          <li>Negative marking may apply (depends on test setup)</li>
          <li>Practice attempts are limited</li>
          <li>Test is usually computer-based</li>
        </ul>

        <div className="mt-6 text-[18px] leading-7 text-black">
          <span className="font-bold">Remember:</span> Stay calm, follow instructions, don’t
          guess blindly.
        </div>
      </div>

      <div className="mt-10 flex justify-center">
        <Button
          asChild
          className="h-12 px-14 rounded-xl bg-[#D83434] hover:bg-[#C12E2E] text-white text-[18px] font-semibold"
        >
          <Link href="/dashboard/practice/adapt-test/exam">Start ADAPT Exam</Link>
        </Button>
      </div>
    </div>
  );
}