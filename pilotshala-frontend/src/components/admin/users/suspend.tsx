/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { suspendUserApi } from "@/apis/user";
import { Button } from "@/components/ui/button";
import { toastError } from "@/utils/toast";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import { toast } from "sonner";
import { useAdminUsers } from "./context";
import { Modal } from "@/components/ui/modal";

interface SuspendUserProps {
  open: boolean;
  onClose: () => void;
  user: any; // Replace with actual user type if available
}

export const SuspendUser: React.FC<SuspendUserProps> = ({
  open,
  onClose,
  user,
}) => {
  const { invalidateUsers } = useAdminUsers();

  const change = useMutation({
    mutationFn: suspendUserApi,
    onSuccess: () => {
      invalidateUsers();
      toast.success("User suspended successfully");
      onClose();
    },
    onError: (error) => {
      toastError(error);
      console.error("Suspend user error:", error);
    },
  });

  const handleClose = () => {
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <div className="p-4">
        <h1 className="text-xl font-semibold">Suspend User Plan</h1>
        <p className="text-sm text-gray-600">
          Suspend the user&apos;s current subscription plan. They will not be
          able to access premium features until they reactivate their plan.
        </p>
      </div>

      <div className="p-4">
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
          <p className="text-sm text-yellow-800">
            <strong>Note:</strong> This will suspend the subscription for user{" "}
            <strong>{user.email}</strong>.
          </p>
        </div>
      </div>

      <div className="flex flex-row gap-4 justify-end p-4">
        <Button variant="outline" onClick={handleClose}>
          Cancel
        </Button>
        <Button
          onClick={() => change.mutate({ userId: user._id })}
          disabled={user?.subscription?.status !== "active" || change.isPending}
        >
          {change.isPending ? "Suspending..." : "Suspend User"}
        </Button>
      </div>
    </Modal>
  );
};
