import { cn } from "@/lib/utils";
import React from "react";

const PlanCardSkeleton = () => {
  return (
    <div
      className={cn(`relative flex flex-col p-4 border rounded-xl bg-card`)}
    >
      <div className="flex flex-row items-start w-full justify-between">
        <div className="flex flex-col gap-1">
          <div className="h-6 w-24 rounded bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
          <div className="h-3 w-12 rounded bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
        </div>
        <div className="flex flex-col gap-1 items-end">
          <div className="h-7 w-24 rounded bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
          <div className="h-3 w-18 rounded bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
        </div>
      </div>

      <div className="my-8 flex flex-col gap-1 flex-1">
        <div className="h-5 w-[78%] rounded bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
        <div className="h-5 w-[71%] rounded bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
        <div className="h-5 w-[67%] rounded bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
        <div className="h-5 w-[81%] rounded bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
        <div className="h-5 w-[59%] rounded bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
      </div>

      <div className="flex gap-4 mt-4 w-full bg-gray-200 dark:bg-gray-700 rounded-md">
        <div className="w-full h-11"></div>
      </div>
    </div>
  );
};

export default PlanCardSkeleton;
