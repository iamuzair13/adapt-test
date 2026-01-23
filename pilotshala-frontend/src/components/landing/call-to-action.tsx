"use client";
import { useAuth } from "@/context/auth";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { ArrowRight, ArrowRightIcon } from "lucide-react";

export const CallToAction = () => {
  const { token } = useAuth();
  return (
    <>
      {token ? (
        <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center mt-6">
          <Link href="/dashboard/practice">
            <Button size="lg">
              Start Practicing
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="/dashboard/exams">
            <Button size="lg" variant="outline">
              Take an Exam
            </Button>
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center mt-6">
          <Link className="hidden" href="/register">
            <Button size="lg">
              Sign up Now! <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="/pricing">
            <Button size="lg">Subscribe Now</Button>
          </Link>
        </div>
      )}
    </>
  );
};

export const PracticeButton = () => {
  const { token } = useAuth();

  return (
    <Link className="w-full" href={token ? "/dashboard/practice" : "/pricing"}>
      <Button className="bg-blue-600 hover:bg-blue-700">
        Start Practicing Now <ArrowRightIcon className="ml-2 h-4 w-4" />
      </Button>
    </Link>
  );
};

export const ExamButton = () => {
  const { token } = useAuth();

  return (
    <Link className="w-full" href={token ? "/dashboard/exams" : "/pricing"}>
      <Button className="bg-blue-600 hover:bg-blue-700">
        Take Exam <ArrowRightIcon className="ml-2 h-4 w-4" />
      </Button>
    </Link>
  );
};

export const JoinButton = () => {
  const { token } = useAuth();

  if (token) return null;

  return (
    <Link className="w-full" href={token ? "/dashboard/exam" : "/pricing"}>
      <Button className="bg-white hover:bg-gray-100 text-blue-600 w-full">
        Join Now <ArrowRightIcon className="ml-2 h-4 w-4" />
      </Button>
    </Link>
  );
};
