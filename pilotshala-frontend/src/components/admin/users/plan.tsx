/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { getActivePlansApi } from "@/apis/plan";
import { changePlanApi } from "@/apis/user";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { toastError } from "@/utils/toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import React from "react";
import { toast } from "sonner";
import { useAdminUsers } from "./context";
import { Modal } from "@/components/ui/modal";

interface ChangePlanProps {
  open: boolean;
  onClose: () => void;
  user: any; // Replace with actual user type if available
}

export const ChangePlan: React.FC<ChangePlanProps> = ({
  open,
  onClose,
  user,
}) => {
  const plans = useQuery({
    queryKey: ["plans"],
    queryFn: getActivePlansApi,
  });

  const { invalidateUsers } = useAdminUsers();

  const [selectedPlan, setSelectedPlan] = React.useState<string | null>(
    user?.subscription?.plan?._id || null
  );
  const [manualAmount, setManualAmount] = React.useState<string>("");

  // Reset selected plan when user changes
  React.useEffect(() => {
    if (user) {
      setSelectedPlan(user?.subscription?.plan?._id || null);
      setManualAmount("");
    }
  }, [user]);

  const change = useMutation({
    mutationFn: changePlanApi,
    onSuccess: () => {
      invalidateUsers();
      toast.success("Plan changed successfully");
      onClose();
    },
    onError: (error) => {
      toastError(error);
      console.error("Change plan error:", error);
    },
  });

  const handleClose = () => {
    // Reset selected plan and manual amount
    setSelectedPlan(user?.subscription?.plan?._id || null);
    setManualAmount("");
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <div className="p-4">
        <h1 className="text-xl font-semibold">Change Plan</h1>
        <p className="text-sm text-gray-600">
          Select a new plan to upgrade or downgrade the user&apos;s
          subscription.
        </p>
      </div>
      <div className="p-4">
        <div className="flex flex-col gap-2">
          {plans?.data
            ?.sort((a: any, b: any) => a.amount < b.amount)
            .map((plan: any, index: number) => (
              <div
                onClick={() => setSelectedPlan(plan._id)}
                key={index}
                className={cn(
                  "p-2 border-[1.5px] rounded-md cursor-pointer",
                  selectedPlan === plan._id
                    ? "bg-blue-200 border-blue-500"
                    : "hover:bg-gray-50"
                )}
              >
                {plan.title}
              </div>
            ))}
        </div>
      </div>

      <div className="p-4 border-t">
        <div className="space-y-3">
          <div>
            <Label htmlFor="manualAmount" className="text-sm font-medium">
              Manual Payment Amount (₹)
            </Label>
            <p className="text-xs text-gray-500 mb-2">
              Enter the amount the user paid manually for this plan change
            </p>
            <Input
              id="manualAmount"
              type="number"
              placeholder="0.00"
              value={manualAmount}
              onChange={(e) => setManualAmount(e.target.value)}
              className="w-full"
              min="0"
              step="0.01"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-row gap-4 justify-end p-4">
        <Button variant="outline" onClick={handleClose}>
          Cancel
        </Button>
        <Button
          onClick={() =>
            selectedPlan &&
            change.mutate({ 
              planId: selectedPlan, 
              userId: user._id,
              manualAmount: manualAmount ? parseFloat(manualAmount) * 100 : undefined
            })
          }
        >
          {change.isPending ? "Changing Plan..." : "Save Changes"}
        </Button>
      </div>
    </Modal>
  );
};
