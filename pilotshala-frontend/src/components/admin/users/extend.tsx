/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { extendPlanApi } from "@/apis/user";
import { Button } from "@/components/ui/button";
import { toastError } from "@/utils/toast";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import { toast } from "sonner";
import { useAdminUsers } from "./context";
import { Label } from "@/components/ui/label";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";

interface ExtendAccessProps {
  open: boolean;
  onClose: () => void;
  user: any; // Replace with actual user type if available
}

export const ExtendAccess: React.FC<ExtendAccessProps> = ({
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
    mutationFn: extendPlanApi,
    onSuccess: () => {
      invalidateUsers();
      toast.success("Access extended successfully");
      onClose();
    },
    onError: (error) => {
      toastError(error);
      console.error("Extend access error:", error);
    },
  });

  const handleClose = () => {
    setDays(7);
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <div className="p-4">
        <h1 className="text-xl font-semibold">Extend Free Access</h1>
        <p className="text-sm text-gray-600">
          Select the number of days to extend free access for the user. This
          will add to their existing subscription period.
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

        <div className="p-4 bg-blue-50 border border-blue-200 rounded-md mt-4">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> This will extend the access by{" "}
            <strong>{days} days</strong> for user <strong>{user.email}</strong>.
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
          {change.isPending ? "Extending Access..." : "Extend Access"}
        </Button>
      </div>
    </Modal>
  );
};
