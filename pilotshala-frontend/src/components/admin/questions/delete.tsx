"use client";
import { deleteQuestionApi } from "@/apis/question";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogClose,
  DialogFooter,
} from "@/components/ui/dialog";
import { Question } from "@/utils/types";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAdminQuestions } from "./context";

interface DeleteQuestionProps {
  q: Question;
  onClose: () => void;
}

export const DeleteQuestion: React.FC<DeleteQuestionProps> = ({
  q,
  onClose,
}) => {
  const { query } = useAdminQuestions();
  const deleteQuestion = useMutation({
    mutationFn: deleteQuestionApi,
    onSuccess: () => {
      toast.success("Question deleted successfully");
      query.refetch();
      onClose();
    },
  });
  return (
    <Dialog open={q !== null} onOpenChange={(q) => !q && onClose()}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Delete Question</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this question? This action cannot be
            undone.
          </DialogDescription>
        </DialogHeader>

        <p className="text-sm text-muted-foreground border p-2 rounded-md bg-muted">
          <span className="font-medium">Question:</span> {q.question}
        </p>

        <DialogFooter>
          <Button
            disabled={deleteQuestion.isPending}
            onClick={() => deleteQuestion.mutate({ id: q._id })}
            variant="destructive"
          >
            Delete Question
          </Button>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
