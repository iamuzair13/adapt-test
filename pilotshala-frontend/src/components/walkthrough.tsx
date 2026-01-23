/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { hideWalkthroughApi } from "@/apis/user";
import { useAuth } from "@/context/auth";
import { useMutation } from "@tanstack/react-query";
import { GraduationCapIcon, Home, NotebookPenIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

interface WalkthroughProps {
  refs: React.RefObject<any>[];
}

const descriptions = [
  "Here, you can track all your performance and progress in one place.",
  "In this section, you can practice all subjects individually, with subject-wise tests and questions.",
  "This is where you can take full-length mock exams under real exam pressure and time limits.",
];

const routes = ["/dashboard", "/dashboard/practice", "/dashboard/exams"];

export const Walkthrough: React.FC<WalkthroughProps> = ({ refs }) => {
  const { user, isSubscribed, refreshUser } = useAuth();
  const [walkthrough, setWalkthrough] = useState(false);
  const router = useRouter();

  const [index, setIndex] = useState(0);

  const hide = useMutation({
    mutationFn: hideWalkthroughApi,
    onSuccess: () => {
      setWalkthrough(false);
      refreshUser();
    },
  });

  const onHide = () => {
    hide.mutate();
    setWalkthrough(false);
  };

  useEffect(() => {
    if (refs.every((ref) => ref.current)) {
      setWalkthrough(isSubscribed && user?.showWalkthrough);
    }
  }, [isSubscribed, user, refs]);

  useEffect(() => {
    if (walkthrough) router.push(routes[index]);
  }, [index, walkthrough, router]);

  if (!walkthrough) {
    return null;
  }
  return (
    <div className="w-screen h-screen top-0 left-0 fixed z-[101] bg-black/70 backdrop-blur-[0px]">
      <div
        className="rounded-md absolute flex flex-row bg-white items-center px-2 gap-2 text-sm font-medium"
        style={{
          top: refs[index].current?.offsetTop,
          left: refs[index].current?.offsetLeft,
          width: refs[index].current?.offsetWidth,
          height: refs[index].current?.offsetHeight,
        }}
      >
        {index === 0 && (
          <>
            <Home className="h-4 w-4" />
            <span>Dashboard</span>
          </>
        )}
        {index === 1 && (
          <>
            <NotebookPenIcon className="h-4 w-4" />
            <span>Practice</span>
          </>
        )}
        {index === 2 && (
          <>
            <GraduationCapIcon className="h-4 w-4" />
            <span>Exams</span>
          </>
        )}
      </div>
      <div
        className="absolute flex flex-col p-3 border rounded-lg border-white backdrop-blur-sm z-10"
        style={{
          top:
            refs[index].current?.offsetTop +
            refs[index].current?.offsetHeight +
            10,
          left: refs[index].current?.offsetLeft,
          width: refs[index].current?.offsetWidth,
        }}
      >
        <p className="text-white text-sm font-medium">{descriptions[index]}</p>

        <div className="mt-4 flex items-center justify-between text-sm w-full">
          <button
            onClick={onHide}
            className="px-3 py-1 border rounded-sm border-white text-white cursor-pointer"
          >
            Skip
          </button>
          <button
            onClick={() => {
              if (index === 2) {
                onHide();
                return;
              }
              setIndex((p) => p + 1);
            }}
            className="px-3 py-1 rounded-sm border border-white bg-white cursor-pointer"
          >
            {index === 2 ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
};
