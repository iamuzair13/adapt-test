/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAdminUsers } from "./context";
import { User } from "@/utils/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { MoreHorizontalIcon, XIcon, SendIcon } from "lucide-react";
import { useState } from "react";
import { ChangePlan } from "./plan";
import { SuspendUser } from "./suspend";
import { cn } from "@/lib/utils";
import dayjs from "dayjs";
import { DeleteUser } from "./delete";
import { EditUser } from "./edit";
import { FreeAccess } from "./free";
import { ExtendAccess } from "./extend";
import { UserDetails } from "./details";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { PermissionDropdownItem } from "@/components/ui/permission-dropdown-item";
import { AccessSelection } from "./access-selection";
import BulkEmailModel from "./BulkEmailModel";

export const UsersList = () => {
  const { query, searchQuery, filters, plansList, statusesList, setFilters } =
    useAdminUsers();
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [bulkEmailModal, setBulkEmailModal] = useState(false);


  const filteredUsers = query.data?.users?.filter((user: any) => {
    let plan = true;
    let status = true;
    if (filters.plan && filters.plan.length > 0) {
      const planValue = typeof user.subscription?.plan === 'string' 
        ? 'none'
        : user.subscription?.plan?.title?.toLowerCase() || "none";
      plan = filters.plan.includes(planValue);
    }
    if (filters.status && filters.status.length > 0) {
      status = filters.status.includes(
        user.subscription?.status || "not_subscribed"
      );
    }
    return plan && status;
  });

  const searchFilteredUsers = filteredUsers?.filter((user: any) => {
    if (!searchQuery) return true;
    const searchLower = searchQuery.trim().toLowerCase();
    return (
      user.name.toLowerCase().includes(searchLower) ||
      user.email.toLowerCase().includes(searchLower)
    );
  });

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedUsers(searchFilteredUsers?.map(user => user._id) || []);
    } else {
      setSelectedUsers([]);
    }
  };

  const handleSelectUser = (userId: string, checked: boolean) => {
    if (checked) {
      setSelectedUsers(prev => [...prev, userId]);
    } else {
      setSelectedUsers(prev => prev.filter(id => id !== userId));
    }
  };

  const isAllSelected = searchFilteredUsers && searchFilteredUsers.length > 0 && 
    selectedUsers.length === searchFilteredUsers.length;

  const isIndeterminate = selectedUsers.length > 0 && selectedUsers.length < (searchFilteredUsers?.length || 0);

  return (
    <div>
      {query.isLoading ? (
        <div className="p-8">
          <p className="text-sm text-muted-foreground">Loading users...</p>
        </div>
      ) : query.error ? (
        <div className="p-8">
          <p className="text-sm text-muted-foreground">
            An error occurred while fetching users. Please try again.
          </p>
        </div>
      ) : query.data?.users.length === 0 ? (
        <div className="p-8">
          <p className="text-sm text-muted-foreground">
            No users found for the given criteria.
          </p>
        </div>
      ) : (
        <>
          <div className="flex flex-row items-center mb-3 gap-8 flex-wrap">
            <p className="font-mono font-medium text-sm">
              {filteredUsers?.length || 0} Users
            </p>
            {selectedUsers.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  {selectedUsers.length} selected
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setBulkEmailModal(true)}
                  className="flex items-center gap-2"
                >
                  <SendIcon className="h-4 w-4" />
                  Send Bulk Email ({selectedUsers.length})
                </Button>
               
              </div>
            )}
            {filters.plan.length > 0 && (
              <div className="flex flex-row items-center text-xs gap-2 border rounded-md p-1 px-2 select-none">
                <p className="text-sm font-medium">Plan</p>
                <div className="flex flex-row gap-1 ml-2">
                  {filters.plan.map((a: string) => (
                    <div
                      key={a}
                      className="bg-blue-600 rounded px-1 text-white"
                    >
                      {plansList?.find((b) => b.value === a)?.label}
                    </div>
                  ))}
                </div>
                <XIcon
                  size="16"
                  className="cursor-pointer"
                  onClick={() =>
                    setFilters((prev: any) => {
                      return {
                        ...prev,
                        plan: [],
                      };
                    })
                  }
                />
              </div>
            )}
            {filters.status.length > 0 && (
              <div className="flex flex-row items-center text-xs gap-2 border rounded-md p-1 px-2 select-none">
                <p className="text-sm font-medium">Status</p>
                <div className="flex flex-row gap-1 ml-2">
                  {filters.status.map((a: string) => (
                    <div
                      key={a}
                      className="bg-blue-600 rounded px-1 text-white"
                    >
                      {statusesList?.find((b) => b.value === a)?.label}
                    </div>
                  ))}
                </div>
                <XIcon
                  size="16"
                  className="cursor-pointer"
                  onClick={() =>
                    setFilters((prev: any) => {
                      return {
                        ...prev,
                        status: [],
                      };
                    })
                  }
                />
              </div>
            )}
          </div>
          {/* Subscription Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="bg-blue-50 p-3 rounded-lg border">
              <p className="text-sm text-blue-600 font-medium">Total Users</p>
              <p className="text-2xl font-bold text-blue-800">{filteredUsers?.length || 0}</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg border">
              <p className="text-sm text-green-600 font-medium">Active Subscriptions</p>
              <p className="text-2xl font-bold text-green-800">
                {filteredUsers?.filter((user: any) => user.subscription?.status === "active").length || 0}
              </p>
            </div>
            <div className="bg-orange-50 p-3 rounded-lg border">
              <p className="text-sm text-orange-600 font-medium">Expiring Soon</p>
              <p className="text-2xl font-bold text-orange-800">
                {filteredUsers?.filter((user: any) => {
                  if (!user.subscription?.expire || user.subscription?.status !== "active") return false;
                  const now = new Date();
                  const expiry = new Date(user.subscription.expire);
                  const diffDays = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
                  return diffDays <= 7 && diffDays >= 0;
                }).length || 0}
              </p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg border">
              <p className="text-sm text-gray-600 font-medium">Inactive Users</p>
              <p className="text-2xl font-bold text-gray-800">
                {(filteredUsers?.length || 0) - (filteredUsers?.filter((user: any) => user.subscription?.status === "active").length || 0)}
              </p>
            </div>
          </div>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={isAllSelected}
                      ref={(el) => {
                        if (el && 'indeterminate' in el) {
                          (el as any).indeterminate = isIndeterminate;
                        }
                      }}
                      onCheckedChange={handleSelectAll}
                      aria-label="Select all users"
                    />
                  </TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Expiry Date</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead>Last Activity</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {searchFilteredUsers?.map((user: User) => {
                  // Find the original index in the complete user list
                  const originalIndex = query.data?.users?.findIndex((u: any) => u._id === user._id) ?? -1;
                  return (
                    <UserRow 
                      key={user._id} 
                      user={user} 
                      isSelected={selectedUsers.includes(user._id)}
                      onSelect={(checked) => handleSelectUser(user._id, checked)}
                      index={originalIndex}
                    />
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </>
      )}
      <BulkEmailModel 
        open={bulkEmailModal} 
        onClose={() => setBulkEmailModal(false)}
        selectedUsers={searchFilteredUsers?.filter(user => selectedUsers.includes(user._id)) || []}
      />
    </div>
  );
};

const UserRow = ({ 
  user, 
  isSelected, 
  onSelect,
  index
}: { 
  user: User; 
  isSelected: boolean; 
  onSelect: (checked: boolean) => void;
  index: number;
  }) => {
  const [planModal, setPlanModal] = useState(false);
  const [suspendModal, setSuspendModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [freeModal, setFreeModal] = useState(false);
  const [extendModal, setExtendModal] = useState(false);
  const [detailsModal, setDetailsModal] = useState(false);
  const [accessSelectionModal, setAccessSelectionModal] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatDetailedDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };



  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "inactive":
        return "bg-gray-100 text-gray-800";
      case "suspended":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getExpiryStatus = (expireDate: string) => {
    if (!expireDate) return { status: "no-expiry", color: "text-gray-500" };
    
    const now = new Date();
    const expiry = new Date(expireDate);
    const diffTime = expiry.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return { status: "expired", color: "text-red-600 font-medium" };
    } else if (diffDays <= 7) {
      return { status: "expiring-soon", color: "text-orange-600 font-medium" };
    } else {
      return { status: "active", color: "text-green-600" };
    }
  };

  const handleModalOpen = (modalSetter: (value: boolean) => void) => {
    setDropdownOpen(false);
    modalSetter(true);
  };



  return (
    <>
      <ChangePlan
        open={planModal}
        user={user}
        onClose={() => setPlanModal(false)}
      />
      <SuspendUser
        open={suspendModal}
        user={user}
        onClose={() => setSuspendModal(false)}
      />
      <DeleteUser
        open={deleteModal}
        user={user}
        onClose={() => setDeleteModal(false)}
      />
      <EditUser
        open={editModal}
        user={user}
        onClose={() => setEditModal(false)}
      />
      <FreeAccess
        open={freeModal}
        user={user}
        onClose={() => setFreeModal(false)}
      />
      <ExtendAccess
        open={extendModal}
        user={user}
        onClose={() => setExtendModal(false)}
      />
      <UserDetails
        open={detailsModal}
        user={user}
        onClose={() => setDetailsModal(false)}
      />
      <AccessSelection
        open={accessSelectionModal}
        user={user}
        onClose={() => setAccessSelectionModal(false)}
      />

      <TableRow>
        <TableCell>{index >= 0 ? index + 1 : '-'}</TableCell>
        <TableCell className="w-12">
          <Checkbox
            checked={isSelected}
            onCheckedChange={onSelect}
            aria-label={`Select user ${user.name}`}
          />
        </TableCell>
        <TableCell>
          <div 
            className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-md transition-colors"
            onClick={() => setDetailsModal(true)}
          >
            
            <Avatar>
              <AvatarImage
                src={user.profilePicture || "/placeholder.svg"}
                alt={user.name}
              />
              <AvatarFallback>
                {user.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="font-medium">{user.name}</div>
              <div className="text-sm text-muted-foreground">{user.email}</div>
            </div>
          </div>
        </TableCell>
        <TableCell className="capitalize">
          <Badge variant="outline" className={cn("text-xs capitalize", user.isAdmin ? "bg-blue-100 text-blue-800" : user.isManager ? "bg-green-100 text-green-800" : user.isTeam ? "bg-orange-100 text-orange-800" : "bg-gray-100 text-gray-800")}>
            {user.isAdmin ? "Admin" : user.isManager? "Manager": user.isTeam? "Team": "User"}
          </Badge>

        </TableCell>
        <TableCell>
          {user?.subscription?.free
            ? "Free"
            : typeof user.subscription?.plan === 'string' 
            ? `Plan ID: ${user.subscription.plan.slice(-6)}`
            : user.subscription?.plan?.title || "-"}
        </TableCell>
        <TableCell>
          <Badge
            variant="outline"
            className={cn(
              "text-xs capitalize",
              getStatusColor(user.subscription?.status || "inactive")
            )}
          >
            {user.subscription?.status || "Not subscribed"}
          </Badge>
        </TableCell>
       
        
        <TableCell>
          {user.subscription?.expire ? (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center gap-2">
                    <span className={getExpiryStatus(user.subscription.expire).color}>
                      {formatDetailedDate(user.subscription.expire)}
                    </span>
                    {getExpiryStatus(user.subscription.expire).status === "expired" && (
                      <Badge variant="destructive" className="text-xs">Expired</Badge>
                    )}
                    {getExpiryStatus(user.subscription.expire).status === "expiring-soon" && (
                      <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-800">Expiring Soon</Badge>
                    )}
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>
                    {getExpiryStatus(user.subscription.expire).status === "expired" && "Subscription has expired"}
                    {getExpiryStatus(user.subscription.expire).status === "expiring-soon" && "Subscription expires within 7 days"}
                    {getExpiryStatus(user.subscription.expire).status === "active" && "Subscription is active"}
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ) : (
            "-"
          )}
        </TableCell>
        <TableCell>{formatDate(user.createdAt)}</TableCell>
        <TableCell>
          {user?.lastActive
            ? dayjs(user?.lastActive).format("DD/MM/YYYY hh:mm:A")
            : "N/A"}
        </TableCell>
        <TableCell className="text-right">
          <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontalIcon className="h-4 w-4" />
                <span className="sr-only">Actions</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <PermissionDropdownItem 
                permission="view" 
                section="users" 
                targetUser={user}
                onClick={() => handleModalOpen(setDetailsModal)}
              >
                View details
              </PermissionDropdownItem>
              <PermissionDropdownItem 
                permission="edit" 
                section="users" 
                targetUser={user}
                onClick={() => handleModalOpen(setEditModal)}
              >
                Edit user
              </PermissionDropdownItem>
              <PermissionDropdownItem 
                permission="delete" 
                section="users" 
                targetUser={user}
                onClick={() => handleModalOpen(setDeleteModal)}
              >
                Delete user
              </PermissionDropdownItem>
              <PermissionDropdownItem 
                permission="modify" 
                section="users" 
                targetUser={user}
                onClick={() => handleModalOpen(setPlanModal)}
              >
                Change plan
              </PermissionDropdownItem>
              <PermissionDropdownItem 
                permission="modify" 
                section="users" 
                targetUser={user}
                onClick={() => handleModalOpen(setAccessSelectionModal)}
              >
                Grant Access
              </PermissionDropdownItem>
              {user?.subscription?.status !== "active" ? (
                <PermissionDropdownItem 
                  permission="modify" 
                  section="users" 
                  targetUser={user}
                  onClick={() => handleModalOpen(setFreeModal)}
                >
                  Give Free Access
                </PermissionDropdownItem>
              ) : (
                <PermissionDropdownItem 
                  permission="modify" 
                  section="users" 
                  targetUser={user}
                  onClick={() => handleModalOpen(setExtendModal)}
                >
                  Extend Free Access
                </PermissionDropdownItem>
              )}
              <PermissionDropdownItem
                permission="modify"
                section="users"
                targetUser={user}
                onClick={() => handleModalOpen(setSuspendModal)}
                className="text-red-600"
              >
                Suspend user
              </PermissionDropdownItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </TableCell>
      </TableRow>
    </>
  );
};
