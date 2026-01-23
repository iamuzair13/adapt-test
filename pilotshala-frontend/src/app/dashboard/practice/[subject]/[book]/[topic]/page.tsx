/* eslint-disable @next/next/no-img-element */
"use client";

import { getPracticeQuestionsApi, saveTopicCompletionApi } from "@/apis/practice";
import { DashboardHeading } from "@/components/dashboard/dashboard-heading";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Question } from "@/utils/types";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import React from "react";
import { useAuth } from "@/context/auth";
import { usePractice } from "@/context/practice";
const choices = ["A", "B", "C", "D", "E"];

const Practice = () => {
  const subject = decodeURIComponent(useParams().subject as string);
  const bookParam = decodeURIComponent(useParams().book as string);
  const topicParam = decodeURIComponent(useParams().topic as string);
  const router = useRouter();
  const { hasActiveSubscription, user } = useAuth();
  const { refetchCompletedTopics, getBooks, getTopics } = usePractice();
  
  const hasPremiumAccess = hasActiveSubscription || user?.isAdmin || user?.isManager || user?.isTeam;

  // Get actual book and topic names from API to match exactly what backend expects
  const apiBooks = getBooks(subject);
  const actualBook = apiBooks?.find((b: string) => 
    b.toLowerCase().trim().replace(/[?.,;:!]+$/, '') === bookParam.toLowerCase().trim().replace(/[?.,;:!]+$/, '')
  ) || bookParam;
  
  const apiTopics = getTopics(subject, actualBook);
  const actualTopic = apiTopics?.find((t: string) => 
    t.trim().toLowerCase() === topicParam.trim().toLowerCase()
  ) || topicParam;

  // Simple logic: If Meteorology, allow. Otherwise redirect if no premium access
  React.useEffect(() => {
    if (hasPremiumAccess) {
      return; // Premium users can access everything
    }

    // Meteorology: Always allow (free for all)
    if (subject === "Meteorology") {
      return;
    }

    // Color Blind Test: Always allow (free for all)
    if (subject === "Color Blind Test") {
      return;
    }
    
    // All other subjects: Redirect to subscription
    router.push("/dashboard/subscription");
  }, [subject, hasPremiumAccess, router]);

  const [showResults, setShowResults] = React.useState(false);
  const [isSaving, setIsSaving] = React.useState(false);

  const [correct, setCorrect] = React.useState<number>(0);
  const [incorrect, setIncorrect] = React.useState<number>(0);

  const questions = useQuery({
    queryKey: ["questions", subject, actualBook, actualTopic],
    queryFn: () => getPracticeQuestionsApi(subject, actualBook, actualTopic),
    retry: 0,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchInterval: false,
  });

  return (
    <div className="flex flex-col gap-6">
      <DashboardHeading
        title="Practice"
        desc="Practice and prepare for your exams."
      />

      <div className="flex flex-col gap-8 @container py-6 border-t">
        <div className="flex items-center gap-2 font-mono font-medium flex-wrap">
          <Link
            className="text-muted-foreground text-sm"
            href="/dashboard/practice"
          >
            Subjects
          </Link>
          <span>/</span>
          <Link
            className="text-muted-foreground text-sm"
            href={`/dashboard/practice/${subject}`}
          >
            {subject}
          </Link>
          <span>/</span>
          <Link
            className="text-muted-foreground text-sm"
            href={`/dashboard/practice/${subject}/${bookParam}`}
          >
            {bookParam}
          </Link>
          <span>/</span>
          <Link href={`/dashboard/practice/${subject}/${bookParam}/${topicParam}`}>
            {topicParam}
          </Link>
        </div>

        {questions.isLoading || questions.isFetching ? (
          <div className="flex items-center justify-center">
            <p>Loading...</p>
          </div>
        ) : questions.isError ? (
          <div className="flex items-center justify-center">
            <p>Error loading questions</p>
          </div>
        ) : questions?.data?.length === 0 ? (
          <div className="flex items-center justify-center">
            <p>No questions</p>
          </div>
        ) : (
          <div className="w-full flex flex-col gap-12">
            {questions.data?.map((question: Question, index: number) => (
              <QuestionCard
                onAnswer={(isCorrect: boolean) => {
                  if (isCorrect) {
                    setCorrect((prev) => prev + 1);
                  } else {
                    setIncorrect((prev) => prev + 1);
                  }
                }}
                question={question}
                key={question._id}
                qNo={index + 1}
              />
            ))}

            <Dialog open={showResults} onOpenChange={setShowResults}>
              <DialogContent>
                <div className="w-full ">
                  <h2 className="flex flex-row gap-2 mb-4 border-b pb-1">
                    <p className="w-28">Result:</p>
                    <span className="font-mono font-semibold">
                      {Math.round((correct / questions?.data?.length) * 100)}%
                    </span>
                  </h2>
                  <div className="flex flex-row gap-2 mb-1">
                    <p className="w-28">Total:</p>
                    <span className="font-mono font-semibold">
                      {questions.data?.length}
                    </span>
                  </div>
                  <div className="flex flex-row gap-2 mb-1">
                    <p className="w-28">Correct:</p>
                    <span className="font-mono font-semibold">{correct}</span>
                  </div>
                  <div className="flex flex-row gap-2 mb-1">
                    <p className="w-28">Incorrect:</p>
                    <span className="font-mono font-semibold">{incorrect}</span>
                  </div>
                  <div className="flex flex-row gap-2 mb-1">
                    <p className="w-28">Unattempted:</p>
                    <span className="font-mono font-semibold">
                      {questions?.data?.length - correct - incorrect}
                    </span>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <div className="flex items-center justify-center">
              <Button 
                onClick={async () => {
                  setShowResults(true);
                  
                  // Save completion to database
                  try {
                    setIsSaving(true);
                    const totalQuestions = questions?.data?.length || 0;
                    const unattempted = totalQuestions - correct - incorrect;
                    const score = Math.round((correct / totalQuestions) * 100);
                    
                    await saveTopicCompletionApi({
                      subject,
                      book: actualBook,
                      topic: actualTopic,
                      totalQuestions,
                      correctAnswers: correct,
                      incorrectAnswers: incorrect,
                      unattempted,
                      score,
                    });
                    
                    // Refresh completed topics
                    refetchCompletedTopics();
                  } catch (error) {
                    console.error('Failed to save completion:', error);
                  } finally {
                    setIsSaving(false);
                  }
                }}
                disabled={isSaving}
              >
                {isSaving ? 'Saving...' : 'Submit'}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const QuestionCard = ({
  question,
  qNo,
  onAnswer,
}: {
  question: Question;
  qNo: number;
  onAnswer: (isCorrect: boolean) => void;
}) => {
  const [answer, setAnswer] = React.useState(-1);
  const questionRef = React.useRef<HTMLDivElement>(null);
  const scrollPositionRef = React.useRef<number>(0);
  
  const handleAnswer = (index: number, isCorrect: boolean) => {
    // Save current scroll position before state update
    scrollPositionRef.current = window.scrollY || document.documentElement.scrollTop;
    
    // Update answer state
    setAnswer(index);
    onAnswer(isCorrect);
  };
  
  // Restore scroll position after explanation appears
  React.useEffect(() => {
    if (answer >= 0 && scrollPositionRef.current > 0) {
      // Use multiple attempts to ensure scroll is restored after layout changes
      const restoreScroll = () => {
        window.scrollTo({
          top: scrollPositionRef.current,
          behavior: 'instant' as ScrollBehavior
        });
      };
      
      // Immediate restore
      restoreScroll();
      
      // Restore after layout update
      requestAnimationFrame(() => {
        restoreScroll();
        // One more attempt after a brief delay to handle any async layout changes
        setTimeout(restoreScroll, 0);
      });
    }
  }, [answer]);
  
  return (
    <div ref={questionRef}>
      <p className="text-sm text-muted-foreground font-medium mb-1">
        Question ID:
        <span className="font-mono ml-1">
          {question._id.toString().slice(18).toUpperCase()}
        </span>
      </p>
      <div className="p-4 grid md:grid-cols-5 gap-8 border border-border rounded-xl select-none bg-card">
        <div className="md:col-span-3">
          <h3 className="text-lg font-semibold text-foreground">
            {qNo}. {question.question}
          </h3>

          {question.image &&
          !question.explanation?.includes(question.image.split("?")[0]) ? (
            <img
              src={question.image}
              alt=""
              className="mt-2 max-h-60 border border-border object-contain rounded"
            />
          ) : null}

          <div className="flex flex-col gap-2 mt-4 items-start sm:w-fit">
            {question.choices.map((choice, index) => (
              <button
                type="button"
                disabled={answer >= 0}
                key={index}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleAnswer(index, choice.isCorrect);
                }}
                className={`flex items-center gap-2 text-base text-left w-full p-2 px-5 border-[1.5px] font-medium rounded-sm cursor-pointer disabled:pointer-events-none ${
                  answer >= 0 && choice.isCorrect
                    ? "text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 border-green-500 dark:border-green-600"
                    : answer === index
                    ? "text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30 border-red-500 dark:border-red-600"
                    : "text-foreground border-border hover:bg-accent"
                }`}
              >
                <div>
                  <span className="font-mono font-semibold">
                    {choices[index]}.
                  </span>
                </div>
                <div>{choice.choice}</div>
              </button>
            ))}
          </div>
        </div>

        {answer >= 0 && question?.explanation && (
          <div className="w-full p-3 bg-muted rounded-md md:col-span-2">
            <p className="font-semibold text-foreground">Explanation:</p>
            <div
              dangerouslySetInnerHTML={{ 
                __html: question.explanation.replace(/\\n/g, '<br>').replace(/\n/g, '<br>') 
              }}
              className="mt-2 text-sm text-foreground"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Practice;
