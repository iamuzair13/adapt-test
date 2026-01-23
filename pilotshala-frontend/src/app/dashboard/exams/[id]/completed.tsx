/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { DashboardHeading } from "@/components/dashboard/dashboard-heading";
import { Card, CardContent } from "@/components/ui/card";
// import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { CHOICES } from "@/utils/constants";
import { Question } from "@/utils/types";
import React from "react";
import { IoMdClose, IoMdCheckmark } from "react-icons/io";
import { useAuth } from "@/context/auth";
import SubscriptionReminder from "@/components/Subscription-Reminder";
interface CompletedProps {
  exam: any;
}

const Completed: React.FC<CompletedProps> = ({ exam }) => {
  const {  hasActiveSubscription } = useAuth();
  const isFullAccess = hasActiveSubscription;
  const hasPassed=exam.result.correct/exam.result.total * 100 >=70


  return (
    <div className="w-full">
      <DashboardHeading
        title="Result Summary"
        desc={"View your exam results and performance."}
      />

     {!isFullAccess &&(
      <SubscriptionReminder description="Want to check your result? Choose your prefferred plan and unlock your result now. I am sure you have scored well." />
     )}

      <div className="my-4">
        <p className="text-muted-foreground">
          Exam Name:{" "}
          <span className="font-semibold text-foreground">{exam.title}</span>
        </p>
        <p className="text-muted-foreground">
          Subject:{" "}
          <span className="font-semibold text-foreground">{exam.subject}</span>
        </p>
      </div>
       {isFullAccess && (
        <>
          {hasPassed ? (
            <div className="p-2 bg-green-200 border border-green-600 text-green-600 rounded-lg text-center">
              Congratulations! You have cleared this exam
            </div>
          ):(
            <div className="p-2 bg-red-200 border border-red-600 text-red-600 rounded-lg text-center">
              Unfortunately, you have not cleared this exam. Try again next time.
            </div>
          )}
        </>
       )}
      <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 my-6 w-full max-w-3xl ${!isFullAccess && "blur-sm"} `}>
        <div className="flex flex-col-reverse gap-2 p-3 border-[1.5px] border-gray-600  bg-gray-50 rounded-lg items-center">
          <p className="text-sm font-medium text-muted-foreground">
            Total Questions
          </p>
          <p className="text-2xl font-semibold font-mono">
            {exam.result.total}
          </p>
        </div>
        <div className="flex flex-col-reverse gap-2 p-3 border-[1.5px] border-green-600 bg-green-50 rounded-lg items-center">
          <p className="text-sm font-medium text-muted-foreground">
            Correct Answers
          </p>
          <p className="text-2xl font-semibold font-mono">
            {exam.result.correct}
          </p>
        </div>
        <div className="flex flex-col-reverse gap-2 p-3 border-[1.5px] border-red-600 bg-red-50 rounded-lg items-center">
          <p className="text-sm font-medium text-muted-foreground">
            Incorrect Answers
          </p>
          <p className="text-2xl font-semibold font-mono">
            {exam.result.incorrect}
          </p>
        </div>
        <div className="flex flex-col-reverse gap-2 p-3 border-[1.5px] border-yellow-600 bg-yellow-50  rounded-lg items-center">
          <p className="text-sm font-medium text-muted-foreground">
            Not Attempted
          </p>
          <p className="text-2xl font-semibold font-mono">
            {exam.result.unattempted}
          </p>
        </div>
      </div>

      <div className={`flex flex-col gap-4 ${!isFullAccess && "blur-sm"} `}>
        {exam.questions?.map((question: Question, index: number) => (
          <Card
            key={question._id}
            className={cn(
              "shadow-none border-[1.5px] py-0",
              exam.answers[index] === -1
                ? "border-yellow-600 bg-yellow-50"
                : exam.answers[index] ===
                  question.choices.findIndex((o) => o.isCorrect)
                ? "border-green-600 bg-green-50"
                : "border-red-600 bg-red-50"
            )}
          >
            <CardContent className="p-4">
              <p className="text-xs font-mono font-medium text-muted-foreground mb-1">
                ID: {question._id.slice(18)}
              </p>
              <p>
                <span>{index + 1}. </span>
                <span className="font-semibold">{question.question}</span>
              </p>
              <div>
                {question.choices.map((choice, i) => (
                  <div key={i}>
                    <p>
                      <span className="font-mono mx-3">{CHOICES[i]}</span>
                      {choice.choice}{" "}
                      {choice?.isCorrect && (
                        <IoMdCheckmark className="inline text-green-600 text-lg -translate-y-0.5 p-1 bg-green-600 rounded text-white" />
                      )}
                      {exam.answers[index] === i && !choice?.isCorrect && (
                        <IoMdClose className="inline text-red-600 text-lg -translate-y-0.5 p-1 bg-red-600 rounded text-white" />
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Completed;
