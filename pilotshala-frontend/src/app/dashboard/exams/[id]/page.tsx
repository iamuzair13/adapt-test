/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { getExamApi, startExamApi } from "@/apis/exam";
import { Button } from "@/components/ui/button";
import { useMutation, useQuery } from "@tanstack/react-query";
import React from "react";
import { useParams } from "next/navigation";
import Attempting from "./attempting";
import Completed from "./completed";

const Page = () => {
  const id = useParams().id as string;
  const [examData, setExamData] = React.useState<any>(null);

  const examQuery = useQuery({
    queryKey: ["exam", id],
    queryFn: () => getExamApi(id),
    refetchOnWindowFocus: false,
    retry: 0,
  });

  const start = useMutation({
    mutationFn: () => startExamApi(id),
    onSuccess: setExamData,
  });

  const exam = examData || examQuery.data;

  if (examQuery.isLoading) {
    return (
      <div className="w-full">
        <p className="text-sm text-muted-foreground">Loading exam...</p>
      </div>
    );
  }

  if (examQuery.error) {
    return (
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          An error occurred while fetching exam. Please try again.
        </p>
      </div>
    );
  }

  if (!exam) {
    <div className="w-full">
      <p className="text-sm text-muted-foreground">Loading exam...</p>
    </div>;
  }

  if (!exam.isStarted) {
    return (
      <div className="w-full py-12">
        <Button disabled={start.isPending} onClick={() => start.mutate()}>
          {start.isPending ? "Starting" : "Start Exam Now"}
        </Button>
      </div>
    );
  }

  if (exam.isStarted && !exam.isCompleted) {
    return <Attempting exam={exam} setExam={setExamData} />;
  }

  return <Completed exam={exam} />;
};

export default Page;
