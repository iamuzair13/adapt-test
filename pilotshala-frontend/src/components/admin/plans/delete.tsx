"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useMutation, UseQueryResult } from "@tanstack/react-query";
import { toast } from "sonner";
import { deletePlanApi } from "@/apis/plan";
import { toastError } from "@/utils/toast";
import { Plan } from "@/utils/types";

interface DeletePlanProps {
  open: boolean;
  onClose: () => void;
  plan?: Plan;
  plans?: UseQueryResult<Plan[]>;
}

export const DeletePlan: React.FC<DeletePlanProps> = ({
  plan,
  open,
  onClose,
  plans,
}) => {
  const deletePlan = useMutation({
    mutationFn: deletePlanApi,
    onSuccess: () => {
      toast.success("Plan deleted successfully");
      plans?.refetch();
      onClose();
    },
    onError: toastError,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // check if question is filled

    if (plan?._id)
      deletePlan.mutate({
        id: plan?._id,
      });
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Delete Plan</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this plan?
          </DialogDescription>
        </DialogHeader>

        <div className="py-3 text-lg font-semibold">{plan?.title}</div>

        <DialogFooter>
          <Button
            disabled={deletePlan.isPending}
            variant="destructive"
            onClick={handleSubmit}
          >
            Delete Plan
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
