/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { editUserApi } from "@/apis/user";
import { Button } from "@/components/ui/button";
import { toastError } from "@/utils/toast";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import { toast } from "sonner";
import { useAdminUsers } from "./context";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";

interface EditUserProps {
  open: boolean;
  onClose: () => void;
  user: any; // Replace with actual user type if available
}

export const EditUser: React.FC<EditUserProps> = ({ open, onClose, user }) => {
  const { invalidateUsers } = useAdminUsers();

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  // Reset form when modal opens or user changes
  React.useEffect(() => {
    if (open && user) {
      setName(user.name || "");
      setEmail(user.email || "");
      setPassword("");
    }
  }, [open, user]);

  const editUser = useMutation({
    mutationFn: editUserApi,
    onSuccess: () => {
      invalidateUsers();
      toast.success("User edited successfully");
      onClose();
    },
    onError: (error) => {
      toastError(error);
      console.error("Edit user error:", error);
    },
  });

  const handleClose = () => {
    // Only close if not currently submitting
    if (!editUser.isPending) {
      onClose();
    }
  };

  const handleSubmit = () => {
    if (!name.trim() || !email.trim()) {
      toast.error("Name and email are required");
      return;
    }
    
    editUser.mutate({
      id: user._id,
      formData: { name: name.trim(), email: email.trim(), password: password || undefined },
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && !editUser.isPending) {
      onClose();
    }
  };

  // Don't render if not open
  if (!open) return null;

  return (
    <Modal open={open} onClose={handleClose}>
      <div className="p-4">
        <h1 className="text-xl font-semibold">Edit User</h1>
        <p className="text-sm text-gray-600">
          Edit the details of the user below. Make sure to save your changes.
        </p>
      </div>
      <div className="flex flex-col p-4 gap-4">
        <div className="flex flex-col gap-2">
          <Label>Name</Label>
          <Input 
            value={name} 
            onChange={(e) => setName(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={editUser.isPending}
            placeholder="Enter user name"
          />
        </div>
        {user?.authType === "email" && (
          <>
            <div className="flex flex-col gap-2">
              <Label>Email</Label>
              <Input 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={editUser.isPending}
                placeholder="Enter user email"
                type="email"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Password</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Leave blank to keep current password"
                disabled={editUser.isPending}
              />
            </div>
          </>
        )}
      </div>
      <div className="flex flex-row gap-4 justify-end p-4">
        <Button 
          variant="outline" 
          onClick={handleClose}
          disabled={editUser.isPending}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={editUser.isPending || !name.trim() || !email.trim()}
        >
          {editUser.isPending ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </Modal>
  );
};
