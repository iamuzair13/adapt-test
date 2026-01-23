/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { addFreeAccessApi } from "@/apis/user";
import { Button } from "@/components/ui/button";

import { toastError } from "@/utils/toast";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import { toast } from "sonner";
import { useAdminUsers } from "./context";

import { Label } from "@/components/ui/label";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";

interface FreeAccessProps {
  open: boolean;
  onClose: () => void;
  user: any; // Replace with actual user type if available
}

export const FreeAccess: React.FC<FreeAccessProps> = ({
  open,
  onClose,
  user,
}) => {
  const [days, setDays] = React.useState(7);

  const { invalidateUsers } = useAdminUsers();

  // Reset days when modal opens
  React.useEffect(() => {
    if (open) {
      setDays(7);
    }
  }, [open]);

  const change = useMutation({
    mutationFn: addFreeAccessApi,
    onSuccess: () => {
      invalidateUsers();
      toast.success("Free access given successfully");
      onClose();
    },
    onError: (error) => {
      toastError(error);
      console.error("Free access error:", error);
    },
  });

  const handleClose = () => {
    setDays(7);
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <div className="p-4">
        <h1 className="text-xl font-semibold">Give Free Access</h1>
        <p className="text-sm text-gray-600">
          Select the number of days to give free access to the user. This will
          override any existing subscription.
        </p>
      </div>

      <div className="flex flex-col p-4">
        <div className="flex flex-col gap-2">
          <Label>Select Days</Label>
          <Input
          value={days}
          onChange={(e)=>setDays(+e.target.value)}
          placeholder="Enter days to extend"
          />
        </div>

        <div className="p-4 mt-4 bg-green-50 border border-green-200 rounded-md">
          <p className="text-sm text-green-800">
            <strong>Note:</strong> This will give <strong>{days} days</strong>{" "}
            of free access to user <strong>{user.email}</strong>.
          </p>
        </div>
      </div>

      <div className="flex flex-row gap-4 justify-end p-4">
        <Button variant="outline" onClick={handleClose}>
          Cancel
        </Button>
        <Button
          onClick={() => days && change.mutate({ days, userId: user._id })}
          disabled={!days || change.isPending}
        >
          {change.isPending ? "Giving Access..." : "Give Free Access"}
        </Button>
      </div>
    </Modal>
  );
};
