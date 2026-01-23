"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input, PasswordInput } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AdminHeading } from "@/components/admin/admin-heading";
import { useAuth } from "@/context/auth";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { updateUserApi } from "@/apis/user";
import { toast } from "sonner";
import { toastError } from "@/utils/toast";

export default function SettingsPage() {
  const { user, refreshUser } = useAuth();
  const [name, setName] = useState(user.name || "");
  const [phone, setPhone] = useState(user.phone || "");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const update = useMutation({
    mutationFn: updateUserApi,
    onSuccess: () => {
      refreshUser();
      toast.success("Profile updated successfully!");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    },
    onError: toastError,
  });

  return (
    <div className="flex flex-col gap-6">
      <AdminHeading title="Settings" desc="Manage your profile settings." />

      <Card>
        <CardHeader>
          <CardTitle>Profile Settings</CardTitle>
          <CardDescription>
            Configure general profile settings and preferences.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label>Phone</Label>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label>
              Email{" "}
              {user?.verified ? (
                <span className="text-green-500 dark:text-green-400 text-xs">(Verified)</span>
              ) : (
                <span className="text-red-500 dark:text-red-400 text-xs">(Unverified)</span>
              )}
            </Label>
            <Input value={user.email} disabled={true} />
          </div>

          <div className="space-y-2">
            <Label>Authentication Type</Label>
            <Input
              value={
                user.authType === "google" ? "Google Auth" : "Email/Password"
              }
              disabled={true}
              className="capitalize"
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-start">
          <Button
            onClick={() => update.mutate({ formData: { name, phone } })}
            disabled={
              (name.trim() == user?.name.trim() &&
                phone.trim() == user?.phone?.trim()) ||
              update.isPending
            }
          >
            Save Changes
          </Button>
        </CardFooter>
      </Card>
      {user?.authType === "email" && (
        <Card>
          <CardHeader>
            <CardTitle>Change Password</CardTitle>
            <CardDescription>
              Update your password to enhance account security.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Old Password</Label>

              <PasswordInput
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>New Password</Label>
              <PasswordInput
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Confirm New Password</Label>
              <PasswordInput
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-start">
            <Button
              onClick={() =>
                update.mutate({ formData: { newPassword, oldPassword } })
              }
              disabled={
                oldPassword.trim().length === 0 ||
                newPassword.trim().length === 0 ||
                confirmPassword.trim().length === 0 ||
                newPassword !== confirmPassword ||
                update.isPending
              }
            >
              Save Changes
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
