import React from "react";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { usePermissions } from "@/hooks/use-permissions";
import { cn } from "@/lib/utils";
import { User } from "@/utils/types";

interface PermissionDropdownItemProps {
  permission: "view" | "edit" | "delete" | "create" | "modify";
  targetUser?: User; // For user-specific permissions
  section?: "users" | "blogs" | "questions" | "general";
  children: React.ReactNode;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
}

export const PermissionDropdownItem: React.FC<PermissionDropdownItemProps> = ({
  permission,
  targetUser,
  section = "general",
  children,
  disabled = false,
  className,
  onClick,
  ...props
}) => {
  const { getUserPermissions, getBlogPermissions, getQuestionPermissions, getGeneralPermissions } = usePermissions();

  const getPermissions = () => {
    switch (section) {
      case "users":
        return getUserPermissions(targetUser);
      case "blogs":
        return getBlogPermissions();
      case "questions":
        return getQuestionPermissions();
      default:
        return getGeneralPermissions();
    }
  };

  const permissions = getPermissions();
  const hasPermission = permissions[`can${permission.charAt(0).toUpperCase() + permission.slice(1)}` as keyof typeof permissions];
  
  const isDisabled = disabled || !hasPermission;

  const handleClick = () => {
    if (isDisabled) {
      return;
    }
    onClick?.();
  };

  return (
    <DropdownMenuItem
      {...props}
      disabled={isDisabled}
      className={cn(
        className,
        !hasPermission && "opacity-50 cursor-not-allowed"
      )}
      onClick={handleClick}
    >
      {children}
    </DropdownMenuItem>
  );
}; 