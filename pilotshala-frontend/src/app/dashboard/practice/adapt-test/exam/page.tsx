"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdaptExamPage() {
  return (
    <div className="px-12 pt-6 pb-10">
      <h1 className="text-[44px] leading-[48px] font-black text-black">ADAPT Overview</h1>

      <div className="mt-4 w-[760px] max-w-full border-2 border-black rounded-md overflow-hidden">
        <div className="grid grid-cols-[1fr_130px_150px]">
          <div className="px-4 py-3 text-[18px] border-r-2 border-b-2 border-black text-black">
            APQ (Aviation Personality Questionnaire)
          </div>
          <div className="px-4 py-3 text-[18px] border-r-2 border-b-2 border-black text-black text-center">
            60 Mins
          </div>
          <div className="px-4 py-3 text-[18px] border-b-2 border-black flex items-center justify-center">
            <Button
              asChild
              className="h-9 px-6 rounded-md bg-[#D83434] hover:bg-[#C12E2E] text-white font-semibold"
            >
              <Link href="/dashboard/practice/adapt-test/exam/apq">Start Test</Link>
            </Button>
          </div>

          <div className="px-4 py-3 text-[18px] border-r-2 border-b-2 border-black text-black">
            Cognitive Teat
          </div>
          <div className="px-4 py-3 text-[18px] border-r-2 border-b-2 border-black text-black text-center">
            30 Mins
          </div>
          <div className="px-4 py-3 text-[18px] border-b-2 border-black flex items-center justify-center">
            <Button
              asChild
              className="h-9 px-6 rounded-md bg-[#00B050] hover:bg-[#009645] text-white font-semibold"
            >
              <Link href="/dashboard/practice/adapt-test/exam/cognitive">Completed</Link>
            </Button>
          </div>

          <div className="px-4 py-3 text-[18px] border-r-2 border-b-2 border-black text-black">
            Maths/Physics/English
          </div>
          <div className="px-4 py-3 text-[18px] border-r-2 border-b-2 border-black text-black text-center">
            30 Mins
          </div>
          <div className="px-4 py-3 text-[18px] border-b-2 border-black flex items-center justify-center">
            <Button
              asChild
              className="h-9 px-6 rounded-md bg-[#D83434] hover:bg-[#C12E2E] text-white font-semibold"
            >
              <Link href="/dashboard/practice/adapt-test/exam/maths">Start Test</Link>
            </Button>
          </div>

          <div className="px-4 py-3 text-[18px] border-r-2 border-b-2 border-black text-black">Fast</div>
          <div className="px-4 py-3 text-[18px] border-r-2 border-b-2 border-black text-black text-center">
            15 Mins
          </div>
          <div className="px-4 py-3 text-[18px] border-b-2 border-black flex items-center justify-center">
            <Button
              asChild
              className="h-9 px-6 rounded-md bg-[#D83434] hover:bg-[#C12E2E] text-white font-semibold"
            >
              <Link href="/dashboard/practice/adapt-test/exam/fast">Start Test</Link>
            </Button>
          </div>

          <div className="px-4 py-3 text-[18px] border-r-2 border-black text-black">
            Control &amp; Corrdination
          </div>
          <div className="px-4 py-3 text-[18px] border-r-2 border-black text-black text-center">
            15 Mins
          </div>
          <div className="px-4 py-3 text-[18px] flex items-center justify-center">
            <Button
              asChild
              className="h-9 px-6 rounded-md bg-[#D83434] hover:bg-[#C12E2E] text-white font-semibold"
            >
              <Link href="/dashboard/practice/adapt-test/exam/control">Start Test</Link>
            </Button>
          </div>
        </div>
      </div>

      <ul className="mt-6 list-disc pl-6 text-[18px] leading-7 text-black w-[760px] max-w-full">
        <li>Once the test starts, you cannot go back.</li>
        <li>If you exit, your attempt will be wasted and re-attempt is not allowed.</li>
        <li>
          Make sure you are fully prepared, your system is charged, and your internet
          connection is stable.
        </li>
      </ul>
    </div>
  );
}
