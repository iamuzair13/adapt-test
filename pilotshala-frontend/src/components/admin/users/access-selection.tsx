/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { grantManagerAccessApi, grantTeamAccessApi } from "@/apis/user";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";
import { toastError } from "@/utils/toast";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import { toast } from "sonner";
import { useAdminUsers } from "./context";
import { Users, UserCheck } from "lucide-react";

interface AccessSelectionProps {
  open: boolean;
  onClose: () => void;
  user: any;
}

export const AccessSelection: React.FC<AccessSelectionProps> = ({
  open,
  onClose,
  user,
}) => {
  const { invalidateUsers } = useAdminUsers();
  const [selectedAccess, setSelectedAccess] = React.useState<"team" | "manager" | null>(null);

  const grantAccess = useMutation({
    mutationFn: async ({ accessType }: { accessType: "team" | "manager" }) => {
      if (accessType === "manager") {
        return await grantManagerAccessApi({ userId: user._id });
      } else {
        return await grantTeamAccessApi({ userId: user._id });
      }
    },
    onSuccess: (_, variables) => {
      invalidateUsers();
      toast.success(`${variables.accessType === "manager" ? "Manager" : "Team"} access granted successfully`);
      onClose();
    },
    onError: (error) => {
      toastError(error);
      console.error("Grant access error:", error);
    },
  });

  const handleClose = () => {
    setSelectedAccess(null);
    onClose();
  };

  const handleGrantAccess = () => {
    if (selectedAccess) {
      grantAccess.mutate({ accessType: selectedAccess });
    }
  };

  return (
    <Modal open={open} onClose={handleClose} size="md">
      <div className="p-6">
        <h2 className="text-xl font-semibold mb-2">Grant Access</h2>
        <p className="text-sm text-gray-600 mb-6">
          Select the type of access you want to grant to{" "}
          <span className="font-medium">{user?.name || user?.email}</span>
        </p>

        <div className="space-y-4">
          <div
            onClick={() => setSelectedAccess("team")}
            className={cn(
              "p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-blue-300 hover:bg-blue-50",
              selectedAccess === "team"
                ? "border-blue-500 bg-blue-50"
                : "border-gray-200"
            )}
          >
            <div className="flex items-center gap-3">
              <div className={cn(
                "p-2 rounded-full",
                selectedAccess === "team" ? "bg-blue-100" : "bg-gray-100"
              )}>
                <Users className={cn(
                  "h-5 w-5",
                  selectedAccess === "team" ? "text-blue-600" : "text-gray-600"
                )} />
              </div>
              <div>
                <h3 className="font-medium">Team Access</h3>
                <p className="text-sm text-gray-600">
                  Grant team member access with limited permissions
                </p>
              </div>
            </div>
          </div>

          <div
            onClick={() => setSelectedAccess("manager")}
            className={cn(
              "p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-green-300 hover:bg-green-50",
              selectedAccess === "manager"
                ? "border-green-500 bg-green-50"
                : "border-gray-200"
            )}
          >
            <div className="flex items-center gap-3">
              <div className={cn(
                "p-2 rounded-full",
                selectedAccess === "manager" ? "bg-green-100" : "bg-gray-100"
              )}>
                <UserCheck className={cn(
                  "h-5 w-5",
                  selectedAccess === "manager" ? "text-green-600" : "text-gray-600"
                )} />
              </div>
              <div>
                <h3 className="font-medium">Manager Access</h3>
                <p className="text-sm text-gray-600">
                  Grant manager access with elevated permissions
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            onClick={handleGrantAccess}
            disabled={!selectedAccess || grantAccess.isPending}
            className={cn(
              selectedAccess === "team" ? "bg-blue-600 hover:bg-blue-700" : "",
              selectedAccess === "manager" ? "bg-green-600 hover:bg-green-700" : ""
            )}
          >
            {grantAccess.isPending ? "Granting..." : `Grant ${selectedAccess === "team" ? "Team" : selectedAccess === "manager" ? "Manager" : ""} Access`}
          </Button>
        </div>
      </div>
    </Modal>
  );
}; 