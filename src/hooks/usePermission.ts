import { useMemo } from 'react';
import { useFetchUserInfo } from './user-setting-hooks';

// 用户角色类型
export type UserRole = 'admin' | 'user' | 'guest';

// 权限类型
export interface Permission {
  canViewDashboard: boolean;
  canManageUsers: boolean;
  canManageSystem: boolean;
  canAccessPrediction: boolean;
  canAccessVirtualScreening: boolean;
  canManageTasks: boolean;
  canManageData: boolean;
  canAccessKnowledge: boolean;
  canAccessSearch: boolean;
}

// 根据角色获取权限
const getPermissionsByRole = (role: UserRole): Permission => {
  const basePermissions: Permission = {
    canViewDashboard: true,
    canManageUsers: false,
    canManageSystem: false,
    canAccessPrediction: false,
    canAccessVirtualScreening: false,
    canManageTasks: false,
    canManageData: true,
    canAccessKnowledge: true,
    canAccessSearch: true,
  };

  const adminPermissions: Permission = {
    ...basePermissions,
    canManageUsers: true,
    canManageSystem: true,
    canAccessPrediction: true,
    canAccessVirtualScreening: true,
    canManageTasks: true,
  };

  const userPermissions: Permission = {
    ...basePermissions,
    canManageTasks: true,
  };

  switch (role) {
    case 'admin':
      return adminPermissions;
    case 'user':
      return userPermissions;
    case 'guest':
      return basePermissions;
    default:
      return basePermissions;
  }
};

// 用户权限 Hook
export const usePermission = () => {
  const { data: userInfo } = useFetchUserInfo();

  const userRole: UserRole = useMemo(() => {
    // 这里可以根据实际的用户信息结构来判断角色
    // 暂时使用简单的逻辑，实际项目中应该从后端获取
    if (!userInfo) return 'guest';

    // 检查用户自定义数据中的角色信息
    const customData = userInfo.custom_data as any;
    if (customData?.role) {
      return customData.role;
    }

    // 默认返回普通用户
    return 'user';
  }, [userInfo]);

  const permissions = useMemo(() => {
    return getPermissionsByRole(userRole);
  }, [userRole]);

  const isAdmin = userRole === 'admin';
  const isNormalUser = userRole === 'user';
  const isGuest = userRole === 'guest';

  // 检查是否有特定权限
  const hasPermission = (permission: keyof Permission): boolean => {
    return permissions[permission];
  };

  // 检查是否有组织管理员权限
  const hasOrgAdminPermission = useMemo(() => {
    // 这里可以根据实际的组织成员信息来判断
    const customData = userInfo?.custom_data as any;
    const organizationMemberships = customData?.organizationMemberships;

    if (organizationMemberships) {
      // 检查是否是组织管理员
      return Object.values(organizationMemberships).some(
        (membership: any) => membership.role === 'admin'
      );
    }

    return false;
  }, [userInfo]);

  return {
    userRole,
    permissions,
    isAdmin,
    isNormalUser,
    isGuest,
    hasPermission,
    hasOrgAdminPermission,
  };
};

export default usePermission;