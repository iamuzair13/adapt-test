import React from "react";
import { Button } from "@/components/ui/button";
import { usePermissions } from "@/hooks/use-permissions";
import { cn } from "@/lib/utils";
import { User } from "@/utils/types";

interface PermissionButtonProps extends React.ComponentProps<typeof Button> {
  permission: "view" | "edit" | "delete" | "create" | "modify";
  targetUser?: User; // For user-specific permissions
  section?: "users" | "blogs" | "questions" | "general";
  children: React.ReactNode;
  disabled?: boolean;
  className?: string;
  tooltipText?: string;
}

export const PermissionButton: React.FC<PermissionButtonProps> = ({
  permission,
  targetUser,
  section = "general",
  children,
  disabled = false,
  className,
  tooltipText,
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

  const button = (
    <Button
      {...props}
      disabled={isDisabled}
      className={cn(
        className,
        !hasPermission && "opacity-50 cursor-not-allowed"
      )}
    >
      {children}
    </Button>
  );

  if (!hasPermission && tooltipText) {
    return (
      <div className="relative group">
        {button}
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-gray-800 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
          {tooltipText}
        </div>
      </div>
    );
  }

  return button;
}; 