/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { ClockIcon, FileText } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import { Progress } from "../ui/progress";
import { cn } from "@/lib/utils";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteExamApi } from "@/apis/exam";
import { toastError } from "@/utils/toast";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";

dayjs.extend(duration);

interface ExamCardProps {
  exam: any;
}

const getStatusColor = (exam: any) => {
  if (exam.isCompleted) return "bg-green-100 dark:bg-green-900 border-green-600 dark:border-green-500 text-green-600 dark:text-green-400";
  if (exam.isStarted) return "bg-amber-100 dark:bg-amber-900 border-amber-600 dark:border-amber-500 text-amber-600 dark:text-amber-400";
  return "bg-blue-100 dark:bg-blue-900 border-blue-600 dark:border-blue-500 text-blue-600 dark:text-blue-400";
};

const ExamCard: React.FC<ExamCardProps> = ({ exam }) => {
  const correctAnswers = exam.questions.filter((a: any, i: number) => {
    if (!exam.isCompleted) return false;
    const correct = a.choices.findIndex((o: any) => o.isCorrect);
    if (correct === exam.answers[i]) {
      return true;
    } else {
      return false;
    }
  });

  const [timeLeft, setTimeLeft] = React.useState<number>(60 * 60 * 1000);
  const [deleteModal, setDeleteModal] = React.useState<boolean>(false);

  let status = "Not Started";
  if (exam.isStarted) status = "In Progress";
  if (exam.isCompleted) status = "Completed";

  exam.score = Math.round(
    (correctAnswers.length / exam.questions.length) * 100
  );

  React.useEffect(() => {
    if (!exam.endTime || status !== "In Progress") return;

    const interval = setInterval(() => {
      const now = new Date();
      const end = new Date(new Date(exam.endTime).toISOString());
      const utc = new Date(now.toISOString());
      const diff = end.getTime() - utc.getTime();
      setTimeLeft(diff > 0 ? diff : 0);
    }, 1000);

    return () => clearInterval(interval);
  }, [exam.endTime, status]);

  const formattedTime =
    status === "In Progress"
      ? dayjs.duration(timeLeft).format("HH:mm:ss")
      : null;

  const qc = useQueryClient();

  const deleteExam = useMutation({
    mutationFn: deleteExamApi,
    onError: toastError,
    onSuccess: () => {
      toast.success("Exam deleted successfully");
      qc.refetchQueries({ queryKey: ["exams"] });
    },
  });
  return (
    <Card
      key={exam._id}
      className={cn(
        "overflow-hidden",
        !exam?.isStarted && "border-blue-600 dark:border-blue-500 ring-2 ring-blue-600/30 dark:ring-blue-500/30"
      )}
    >
      <Dialog open={deleteModal} onOpenChange={setDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Exam</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this exam? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="destructive"
              onClick={() => {
                deleteExam.mutate({ id: exam._id });
                setDeleteModal(false);
              }}
            >
              Delete
            </Button>
            <Button variant="outline" onClick={() => setDeleteModal(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <CardHeader className="pb-3 flex-1">
        <div
          className={cn(
            "text-xs border w-fit rounded-sm font-medium px-2 py-px",
            getStatusColor(exam)
          )}
        >
          {status} {formattedTime}
        </div>
        <CardTitle>{exam.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Score</span>
              <span>{exam.score}%</span>
            </div>
            <Progress value={exam.score} className="h-2 *:bg-blue-600" />
          </div>
          <div className="flex justify-between text-sm">
            <div className="flex items-center">
              <FileText className="mr-1 h-4 w-4 text-muted-foreground" />
              <span>{exam.questions.length} questions</span>
            </div>
            <div className="flex items-center">
              <ClockIcon className="mr-1 h-4 w-4 text-muted-foreground" />
              <span>{exam.duration} minutes</span>
            </div>
          </div>

          <div className="flex flex-row gap-3">
            <Button
              variant={exam?.isStarted ? "outline" : "default"}
              className="flex-1"
              asChild
            >
              <Link href={`/dashboard/exams/${exam._id}`}>
                {exam?.isCompleted
                  ? "View Result"
                  : exam?.isStarted
                  ? "Continue Exam"
                  : "Start Exam"}
              </Link>
            </Button>
            {!exam.isCompleted && (
              <Button
                onClick={() => setDeleteModal(true)}
                variant="outline"
                className="flex-1"
              >
                Cancel Exam
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExamCard;
