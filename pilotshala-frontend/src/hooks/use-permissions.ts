import { useAuth } from "@/context/auth";
import { User } from "@/utils/types";

export interface PermissionConfig {
  canView: boolean;
  canEdit: boolean;
  canDelete: boolean;
  canCreate: boolean;
  canModify: boolean;
}

export const usePermissions = () => {
  const { user } = useAuth();

  const isAdmin = user?.isAdmin || false;
  const isManager = user?.isManager || false;
  const isTeam = user?.isTeam || false;

  // Helper functions
  const canDeleteAdmin = (targetUser: User) => {
    // Only super admins (isAdmin but not isManager) can delete other admins
    // Managers cannot delete other admins
    if (isTeam) return false;
    if (isManager) return !targetUser.isAdmin;
    return isAdmin;
  };

  const canModifyAdmin = (targetUser: User) => {
    // Team members cannot modify anything
    if (isTeam) return false;
    // Managers cannot modify other admins
    if (isManager) return !targetUser.isAdmin;
    return isAdmin;
  };

  // Permission configurations for different sections
  const getUserPermissions = (targetUser?: User): PermissionConfig => {
    if (isTeam) {
      return {
        canView: true,
        canEdit: false,
        canDelete: false,
        canCreate: false,
        canModify: false,
      };
    }

    if (isManager) {
      return {
        canView: true,
        canEdit: targetUser ? !targetUser.isAdmin : true,
        canDelete: targetUser ? !targetUser.isAdmin : true,
        canCreate: true,
        canModify: targetUser ? !targetUser.isAdmin : true,
      };
    }

    if (isAdmin) {
      return {
        canView: true,
        canEdit: true,
        canDelete: true,
        canCreate: true,
        canModify: true,
      };
    }

    return {
      canView: false,
      canEdit: false,
      canDelete: false,
      canCreate: false,
      canModify: false,
    };
  };

  const getBlogPermissions = (): PermissionConfig => {
    if (isTeam) {
      return {
        canView: true,
        canEdit: false,
        canDelete: false,
        canCreate: false,
        canModify: false,
      };
    }

    if (isManager || isAdmin) {
      return {
        canView: true,
        canEdit: true,
        canDelete: true,
        canCreate: true,
        canModify: true,
      };
    }

    return {
      canView: false,
      canEdit: false,
      canDelete: false,
      canCreate: false,
      canModify: false,
    };
  };

  const getQuestionPermissions = (): PermissionConfig => {
    if (isTeam) {
      return {
        canView: true,
        canEdit: false,
        canDelete: false,
        canCreate: false,
        canModify: false,
      };
    }

    if (isManager || isAdmin) {
      return {
        canView: true,
        canEdit: true,
        canDelete: true,
        canCreate: true,
        canModify: true,
      };
    }

    return {
      canView: false,
      canEdit: false,
      canDelete: false,
      canCreate: false,
      canModify: false,
    };
  };

  const getGeneralPermissions = (): PermissionConfig => {
    if (isTeam) {
      return {
        canView: true,
        canEdit: false,
        canDelete: false,
        canCreate: false,
        canModify: false,
      };
    }

    if (isManager || isAdmin) {
      return {
        canView: true,
        canEdit: true,
        canDelete: true,
        canCreate: true,
        canModify: true,
      };
    }

    return {
      canView: false,
      canEdit: false,
      canDelete: false,
      canCreate: false,
      canModify: false,
    };
  };

  return {
    isAdmin,
    isManager,
    isTeam,
    canDeleteAdmin,
    canModifyAdmin,
    getUserPermissions,
    getBlogPermissions,
    getQuestionPermissions,
    getGeneralPermissions,
  };
}; 