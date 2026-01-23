"use client";
import React, { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { 
  User, 
  Mail, 
  Calendar, 
  Clock, 
  CreditCard, 
  Shield, 
  Activity,
  Crown,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Ban
} from "lucide-react";
import { cn } from "@/lib/utils";
import dayjs from "dayjs";
import { User as UserType } from "@/utils/types";
import { PaymentHistory } from "./payment-history";
import { usePermissions } from "@/hooks/use-permissions";
import { revokeManagerAccessApi, revokeTeamAccessApi } from "@/apis/user";
import { toastError, toastSuccess } from "@/utils/toast";
import { useAdminUsers } from "./context";

interface UserDetailsProps {
  open: boolean;
  onClose: () => void;
  user: UserType;
}

export const UserDetails: React.FC<UserDetailsProps> = ({ open, onClose, user }) => {
  const { isAdmin } = usePermissions();
  const { invalidateUsers } = useAdminUsers();
  const [isRevoking, setIsRevoking] = useState(false);
  const [showRevokeConfirm, setShowRevokeConfirm] = useState(false);

  const formatDate = (dateString: string) => {
    return dayjs(dateString).format("DD MMM YYYY, hh:mm A");
  };

  const formatDateOnly = (dateString: string) => {
    return dayjs(dateString).format("DD MMM YYYY");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 border-green-200";
      case "inactive":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "suspended":
        return "bg-red-100 text-red-800 border-red-200";
      case "expired":
        return "bg-orange-100 text-orange-800 border-orange-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getExpiryStatus = (expireDate: string) => {
    if (!expireDate) return { status: "no-expiry", color: "text-gray-500", icon: null };
    
    const now = new Date();
    const expiry = new Date(expireDate);
    const diffTime = expiry.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return { status: "expired", color: "text-red-600", icon: <XCircle className="w-4 h-4" /> };
    } else if (diffDays <= 7) {
      return { status: "expiring-soon", color: "text-orange-600", icon: <AlertTriangle className="w-4 h-4" /> };
    } else {
      return { status: "active", color: "text-green-600", icon: <CheckCircle className="w-4 h-4" /> };
    }
  };

  const getPlanDisplay = () => {
    if (user?.subscription?.free) {
      return { title: "Free Access", description: "Temporary free access granted by admin" };
    }
    
    if (typeof user.subscription?.plan === 'string') {
      return { title: `Plan ID: ${user.subscription.plan.slice(-6)}`, description: "Plan details not available" };
    }
    
    if (user.subscription?.plan?.title) {
      return { 
        title: user.subscription.plan.title, 
        description: user.subscription.plan.description || "No description available"
      };
    }
    
    return { title: "No Plan", description: "User has no active subscription" };
  };

  const planInfo = getPlanDisplay();
  const expiryStatus = user.subscription?.expire ? getExpiryStatus(user.subscription.expire) : null;

  const handleClose = () => {
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
    }
  };

  const handleRevokeAccess = async () => {
    if (!isAdmin) {
      toastError("Only admin users can revoke access");
      return;
    }

    try {
      setIsRevoking(true);
      
      if (user.isManager) {
        await revokeManagerAccessApi({ userId: user._id });
        toastSuccess("Manager access revoked successfully");
      } else if (user.isTeam) {
        await revokeTeamAccessApi({ userId: user._id });
        toastSuccess("Team access revoked successfully");
      }

      // Update the user object locally
     

      // Invalidate the users query to refresh the data
      invalidateUsers();

      setShowRevokeConfirm(false);
    } catch (error) {
      console.error("Error revoking access:", error);
      toastError("Failed to revoke access. Please try again.");
    } finally {
      setIsRevoking(false);
    }
  };

  const canRevokeAccess = isAdmin && (user.isManager || user.isTeam);

  // Don't render if not open
  if (!open) return null;

  return (
    <>
      <Modal open={open} onClose={handleClose} size="xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 p-6 pb-0">
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12">
              <AvatarImage
                src={user.profilePicture || "/placeholder.svg"}
                alt={user.name}
              />
              <AvatarFallback className="text-lg">
                {user.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {user.isAdmin && (
              <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                <Crown className="w-3 h-3 mr-1" />
                Admin
              </Badge>
            )}
            <Badge
              variant="outline"
              className={cn("text-xs capitalize", getStatusColor(user.subscription?.status || "inactive"))}
            >
              {user.subscription?.status || "Not subscribed"}
            </Badge>
          </div>
        </div>

        <div className="px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Personal Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                    <p className="text-sm font-medium">{user.name}</p>
                  </div>
                  <div className="flex flex-wrap-reverse flex-col">
                    <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                    <p className="text-sm font-medium flex items-center gap-1 inset-0">
                      <Mail className="w-3 h-3" />
                      {user.email}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Email Verified</label>
                    <div className="flex items-center gap-1">
                      {user.verified ? (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-600" />
                      )}
                      <span className="text-sm">{user.verified ? "Verified" : "Not Verified"}</span>
                    </div>
                  </div>
                  <div className="flex gap-2 flex-col">
                    <label className="text-sm font-medium text-muted-foreground">Account Type</label>
                    <Badge variant='outline' className="text-xs capitalize">
                      {user.isAdmin ? 'Admin' : user.isManager ? 'Manager' : user.isTeam ? 'Team' : 'User'}
                    </Badge>
                    {canRevokeAccess && (
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => setShowRevokeConfirm(true)}
                        className="w-fit"
                      >
                        <Ban className="w-3 h-3 mr-1" />
                        Revoke Access
                      </Button>
                    )}
                  </div>
                </div>
                
                <Separator />
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Joined Date</label>
                    <p className="text-sm font-medium flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDateOnly(user.createdAt)}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Last Updated</label>
                    <p className="text-sm font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDateOnly(user.updatedAt)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Subscription Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Subscription Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Current Plan</label>
                    <p className="text-sm font-medium">{planInfo.title}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Subscription Status</label>
                    <Badge
                      variant="outline"
                      className={cn("text-xs capitalize mt-1", getStatusColor(user.subscription?.status || "inactive"))}
                    >
                      {user.subscription?.status || "Not subscribed"}
                    </Badge>
                  </div>
                </div>

                {user.subscription?.expire && (
                  <>
                    <Separator />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Expiry Date</label>
                        <div className="flex items-center gap-2 mt-1">
                          {expiryStatus?.icon}
                          <span className={cn("text-sm font-medium", expiryStatus?.color)}>
                            {formatDate(user.subscription.expire)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {user.subscription?.purchaseDate && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Purchase Date</label>
                    <p className="text-sm font-medium">{formatDate(user.subscription.purchaseDate)}</p>
                  </div>
                )}

                {user.subscription?.startDate && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Start Date</label>
                    <p className="text-sm font-medium">{formatDate(user.subscription.startDate)}</p>
                  </div>
                )}

                <Separator />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Payment Gateway</label>
                    <p className="text-sm font-medium capitalize">
                      {user.subscription?.gateway || "Not specified"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Auto Renewal</label>
                    <div className="flex items-center gap-1">
                      {user.subscription?.auto_pay ? (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-600" />
                      )}
                      <span className="text-sm">{user.subscription?.auto_pay ? "Enabled" : "Disabled"}</span>
                    </div>
                  </div>
                </div>

                {user.subscription?.duration && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Duration</label>
                    <p className="text-sm font-medium">{user.subscription.duration} days</p>
                  </div>
                )}

                {user.subscription?.autoRenewalCount && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Auto Renewal Count</label>
                    <p className="text-sm font-medium">{user.subscription.autoRenewalCount} times</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Activity Information */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Activity Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Last Activity</label>
                    <p className="text-sm font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {user?.lastActive
                        ? dayjs(user.lastActive).format("DD MMM YYYY, hh:mm A")
                        : "No activity recorded"
                      }
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Account Status</label>
                    <div className="flex items-center gap-1">
                      <Shield className="w-3 h-3" />
                      <span className="text-sm font-medium">
                        {user.subscription?.status === "active" ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>
                </div>

                {user.subscription?.createdAt && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Subscription Created</label>
                    <p className="text-sm font-medium">{formatDate(user.subscription.createdAt)}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Payment History */}
          <div className="mt-6">
            <PaymentHistory userId={user._id} />
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
            <Button variant="outline" onClick={handleClose} onKeyDown={handleKeyDown}>
              Close
            </Button>
          </div>
        </div>
      </Modal>

      {/* Revoke Access Confirmation Modal */}
      <Modal 
        open={showRevokeConfirm} 
        onClose={() => setShowRevokeConfirm(false)}
        size="md"
      >
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-red-100 rounded-full">
              <Ban className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Revoke Access</h3>
              <p className="text-sm text-muted-foreground">
                Are you sure you want to revoke {user.isManager ? 'manager' : 'team'} access for {user.name}?
              </p>
            </div>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-yellow-800">
                <p className="font-medium">This action cannot be undone.</p>
                <p className="mt-1">
                  {user.name} will lose {user.isManager ? 'manager' : 'team'} privileges and will only have regular user access.
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setShowRevokeConfirm(false)}
              disabled={isRevoking}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleRevokeAccess}
              disabled={isRevoking}
            >
              {isRevoking ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Revoking...
                </>
              ) : (
                <>
                  <Ban className="w-4 h-4 mr-2" />
                  Revoke Access
                </>
              )}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}; 