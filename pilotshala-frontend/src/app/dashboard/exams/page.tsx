/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, AlertCircle, Crown } from "lucide-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createNewExamApi, getExamsApi, getUserExamStatusApi } from "@/apis/exam";
import ExamCard from "@/components/dashboard/exam-card";
import { DashboardHeading } from "@/components/dashboard/dashboard-heading";
import { toastError } from "@/utils/toast";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { getSubjectsApi } from "@/apis/question";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { useAuth } from "@/context/auth";
import dayjs from "dayjs";

export default function ExamsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [confirmModal, setConfirmModal] = useState(false);
  const [subject, setSubject] = useState("");
  const { user, hasAccess } = useAuth();

  const allExams = useQuery({
    queryKey: ["exams"],
    queryFn: getExamsApi,
    refetchOnWindowFocus: false,
    retry: 0,
  });

  const userExamStatus = useQuery({
    queryKey: ["user-exam-status"],
    queryFn: getUserExamStatusApi,
    refetchOnWindowFocus: false,
    retry: 0,
  });

  const subjects = useQuery({
    queryKey: ["subjects"],
    queryFn: getSubjectsApi,
  });

  // Check if user has full access (active subscription, free trial, or admin)
  const hasFullAccess = hasAccess || user?.isAdmin;
  
  // For users without full access, only show first 2 subjects as clickable
  const maxClickableSubjects = hasFullAccess ? (subjects?.data?.length || 0) : 2;

  // Sort subjects in the specified order
  const sortedSubjects = subjects?.data ? [...subjects.data].sort((a, b) => {
    const order = [
      "Meteorology",
      "Regulations", 
      "Navigation",
      "Radio Navigation",
      "Instruments",
      "Performance",
      "Technical",
      "Technical Specific"
    ];
    
    const indexA = order.indexOf(a);
    const indexB = order.indexOf(b);
    
    // If both subjects are in the order array, sort by their position
    if (indexA !== -1 && indexB !== -1) {
      return indexA - indexB;
    }
    
    // If only one is in the order array, prioritize it
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;
    
    // If neither is in the order array, sort alphabetically
    return a.localeCompare(b);
  }) : [];

  // Calculate days remaining for subscription expiry
  const expiry = user?.subscription?.expire;
  const daysLeft = expiry ? dayjs(expiry).diff(dayjs(), "days") : 0;

  const create = useMutation({
    mutationFn: createNewExamApi,
    onSuccess: () => {
      toast.success("Exam created successfully");
      setConfirmModal(false);
      allExams.refetch();
      userExamStatus.refetch();
    },
    onError: (error: any) => {
      if (error?.response?.data?.requiresSubscription) {
        toast.error(error.response.data.error);
      } else {
        toastError(error);
      }
    },
  });

  const handleCreateExam = () => {
    if (!userExamStatus.data?.canCreateExam) {
      toast.error(userExamStatus.data?.reason || "Cannot create exam");
      return;
    }
    setConfirmModal(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <DashboardHeading
        title="Exams"
        desc="Take practice exams and view your exam history."
      />

      {/* Exam Status Alert */}
      {userExamStatus.data && (
        <>
          {/* Show for free users with remaining exams or no remaining exams */}
          {userExamStatus.data.freeUser && (
            <Card className={cn(
              userExamStatus.data.remainingExams === 0
                ? "border-orange-500 dark:border-orange-600 bg-orange-50 dark:bg-orange-950/50"
                : "border-blue-500 dark:border-blue-600 bg-blue-50 dark:bg-blue-950/50"
            )}>
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-foreground" />
                  <div className="text-foreground">
                    <span className="font-medium">Free Plan:</span> You have created{" "}
                    <span className="font-bold">{userExamStatus.data.totalExams}</span> out of{" "}
                    <span className="font-bold">{userExamStatus.data.examLimit}</span> exams.
                    {userExamStatus.data.remainingExams > 0 && (
                      <span className="text-green-700 dark:text-green-400">
                        {" "}You can create {userExamStatus.data.remainingExams} more exam{userExamStatus.data.remainingExams !== 1 ? 's' : ''}.
                      </span>
                    )}
                  </div>
                </div>
                {userExamStatus.data.remainingExams === 0 && (
                  <Link href="/dashboard/subscription">
                    <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                      <Crown className="h-4 w-4 mr-2" />
                      Buy a plan
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          )}
          
          {/* Show for subscribed users only when days remaining < 7 */}
          {!userExamStatus.data.freeUser && daysLeft > 0 && daysLeft < 7 && (
            <Card className="border-orange-500 dark:border-orange-600 bg-orange-50 dark:bg-orange-950/50">
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-foreground" />
                  <div>
                    <span className="text-orange-700 dark:text-orange-400 font-medium">
                      Subscription expiring in {daysLeft} day{daysLeft !== 1 ? 's' : ''}.
                    </span>
                  </div>
                </div>
                <Link href="/dashboard/subscription">
                  <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                    <Crown className="h-4 w-4 mr-2" />
                    Renew Plan
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </>
      )}

      {confirmModal && (
        <Dialog
          open={confirmModal}
          onOpenChange={(v) => !v && setConfirmModal(false)}
        >
          <DialogContent className="sm:max-w-xl">
            <DialogHeader>
              <DialogTitle className="font-bold">Select Subject</DialogTitle>
              <DialogDescription>
                Please select the subject you want to take the exam for
              </DialogDescription>
              {!hasFullAccess && (
                <div className="bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 rounded-lg p-3 mt-2">
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    <strong>Free Trial:</strong> You can create exams for the first 2 subjects only. 
                    <Link href="/dashboard/subscription" className="text-blue-600 dark:text-blue-400 font-bold border dark:border-blue-600 p-2 underline ml-1 rounded-md bg-amber-500 dark:bg-amber-600">
                      Buy a plan
                    </Link> to access all subjects.
                  </p>
                </div>
              )}
            </DialogHeader>

            <div className="flex flex-col items-center gap-2 py-12">
              {sortedSubjects.map((subj: string, index: number) => {
                const isClickable = index < maxClickableSubjects;
                
                return (
                  <button
                    key={subj}
                    onClick={() => isClickable && setSubject(subj)}
                    disabled={!isClickable}
                    className={cn(
                      "w-full h-12 px-4 rounded max-w-xs flex justify-between items-center",
                      isClickable 
                        ? "cursor-pointer" 
                        : "cursor-not-allowed opacity-50",
                      subj === subject && isClickable
                        ? "bg-blue-600 text-primary-foreground"
                        : isClickable
                        ? "bg-muted text-secondary-foreground hover:bg-muted/80"
                        : "bg-muted/50 text-muted-foreground"
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <p className="text-base font-semibold">{subj}</p>
                      {!isClickable && (
                        <span className="text-xs bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-2 py-1 rounded">
                          Premium
                        </span>
                      )}
                    </div>
                    <div className="items-end flex flex-col">
                      <p className="text-xs font-medium font-mono">
                        {subj === "Meteorology" || subj === "Regulations" || subj === "RTR"
                          ? 50
                          : 100}{" "}
                        Questions
                      </p>
                      <p className="text-xs font-medium font-mono">
                        {subj === "Meteorology" || subj === "Regulations"
                          ? 90 : subj === "RTR" ? 60 : 180
                          }{" "}
                        minutes
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <DialogFooter className="grid grid-cols-2 gap-2">
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  setConfirmModal(false);
                }}
              >
                Cancel
              </Button>
              <Button
                size="lg"
                disabled={create.isPending || subject === ""}
                onClick={() => {
                  create.mutate({
                    subject,
                  });
                }}
              >
                Create Exam
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative w-full sm:w-[300px]">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search exams..."
            className="w-full pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {allExams.data?.length > 0 && (
          <div className="ml-auto">
            <Button 
              onClick={handleCreateExam}
              disabled={!userExamStatus.data?.canCreateExam}
            >
              Start New Exam
            </Button>
          </div>
        )}
      </div>

      {allExams.isLoading ? (
        <div className="p-4">
          <p className="text-sm text-muted-foreground">Loading exams...</p>
        </div>
      ) : allExams.data?.length === 0 ? (
        <div className="text-center py-10">
          {/* <CheckCircle className="mx-auto h-10 w-10 text-muted-foreground" /> */}
          <Button 
            onClick={handleCreateExam}
            disabled={!userExamStatus.data?.canCreateExam}
          >
            Start Your First Exam
          </Button>
          {!userExamStatus.data?.canCreateExam && (
            <p className="text-sm text-muted-foreground mt-2">
              {userExamStatus.data?.reason}
            </p>
          )}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {allExams.data
            ?.filter((exam: any) => {
              if (!searchQuery.trim()) return true;
              return (
                exam.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                exam.subject.toLowerCase().includes(searchQuery.toLowerCase())
              );
            })
            .map((exam: any) => (
              <ExamCard key={exam._id} exam={exam} />
            ))}
        </div>
      )}
    </div>
  );
}
