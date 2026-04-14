import { useAuth as useAuthContext } from '@/contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';

/**
 * 使用认证信息的 Hook
 * 提供登录状态、用户信息和认证方法
 */
export const useAuth = () => {
  return useAuthContext();
};

/**
 * 检查用户是否已认证的 Hook
 */
export const useIsAuthenticated = () => {
  const { isAuthenticated, isLoading } = useAuth();
  return { isAuthenticated, isLoading };
};

/**
 * 获取用户信息的 Hook
 * 使用 React Query 进行缓存和自动更新
 */
export const useUserInfo = () => {
  const { user, isAuthenticated } = useAuth();

  return useQuery({
    queryKey: ['userInfo'],
    queryFn: async () => {
      // 这里可以调用真实的 API 来获取最新的用户信息
      return user;
    },
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000, // 5分钟缓存
  });
};

/**
 * 检查用户权限的 Hook
 */
export const useHasPermission = () => {
  const { user } = useAuth();

  /**
   * 检查用户是否有特定角色
   */
  const hasRole = (roles: string | string[]): boolean => {
    if (!user?.role) return false;

    const roleArray = Array.isArray(roles) ? roles : [roles];
    return roleArray.includes(user.role);
  };

  /**
   * 检查用户是否是管理员
   */
  const isAdmin = (): boolean => {
    return hasRole('admin');
  };

  /**
   * 检查用户是否是组织管理员
   */
  const isOrgAdmin = (): boolean => {
    return hasRole(['admin', 'org_admin']);
  };

  /**
   * 检查用户是否可以访问特定资源
   */
  const canAccess = (resource: string): boolean => {
    // 这里可以实现更复杂的权限检查逻辑
    if (isAdmin()) return true;

    // 根据用户角色和资源类型进行权限检查
    const permissions: Record<string, string[]> = {
      admin: ['all'],
      user: ['dashboard', 'data', 'knowledge', 'search'],
      org_admin: ['dashboard', 'log', 'user_management', 'system_settings'],
    };

    const userPermissions = permissions[user?.role || 'user'] || [];
    return userPermissions.includes('all') || userPermissions.includes(resource);
  };

  return {
    hasRole,
    isAdmin,
    isOrgAdmin,
    canAccess,
  };
};

export default useAuth;