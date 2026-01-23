/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { deleteUserApi } from "@/apis/user";
import { Button } from "@/components/ui/button";
import { toastError } from "@/utils/toast";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import { toast } from "sonner";
import { useAdminUsers } from "./context";
import { Modal } from "@/components/ui/modal";

interface DeleteUserProps {
  open: boolean;
  onClose: () => void;
  user: any; // Replace with actual user type if available
}

export const DeleteUser: React.FC<DeleteUserProps> = ({
  open,
  onClose,
  user,
}) => {
  const { invalidateUsers } = useAdminUsers();

  const deleteUser = useMutation({
    mutationFn: deleteUserApi,
    onSuccess: () => {
      invalidateUsers();
      toast.success("User deleted successfully");
      onClose();
    },
    onError: (error) => {
      toastError(error);
      console.error("Delete user error:", error);
    },
  });

  const handleClose = () => {
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <div className="p-4">
        <h1 className="text-xl font-semibold">Delete User</h1>
        <p className="text-sm text-gray-600">
          Are you sure you want to delete this user? This action cannot be
          undone.
        </p>
      </div>

      <div className="p-4">
        <div className="p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-800">
            <strong>Warning:</strong> Deleting user{" "}
            <strong>{user.email}</strong> will permanently remove their account
            and all associated data.
          </p>
        </div>
      </div>

      <div className="flex flex-row gap-4 justify-end p-4">
        <Button variant="outline" onClick={handleClose}>
          Cancel
        </Button>
        <Button
          variant="destructive"
          onClick={() => deleteUser.mutate({ id: user._id })}
          disabled={deleteUser.isPending}
        >
          {deleteUser.isPending ? "Deleting..." : "Delete User"}
        </Button>
      </div>
    </Modal>
  );
};
