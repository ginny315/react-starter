import { useAuth } from '@/contexts/AuthContext';

export type Permission = 'admin' | 'org-admin' | 'user' | 'guest';

export function usePermission() {
  const { user } = useAuth();

  // Check if user has admin role
  const hasAdminPermission = (): boolean => {
    return user?.role === 'admin';
  };

  // Check if user has organization admin permission
  const hasOrgAdminPermission = (): boolean => {
    if (user?.role === 'admin') return true;

    // Check organization memberships
    const organizationMemberships = (user as any)?.custom_data
      ?.organizationMemberships as Record<string, any> | undefined;

    if (organizationMemberships) {
      return Object.values(organizationMemberships).some(
        (membership: any) => membership.role === 'admin' || membership.role === 'owner'
      );
    }

    return false;
  };

  // Check if user has normal user permission
  const hasNormalUserPermission = (): boolean => {
    return user?.role === 'user';
  };

  // Check if user has specific permission
  const hasPermission = (permission: Permission): boolean => {
    switch (permission) {
      case 'admin':
        return hasAdminPermission();
      case 'org-admin':
        return hasOrgAdminPermission();
      case 'user':
        return hasNormalUserPermission();
      case 'guest':
        return true; // Everyone has guest permission
      default:
        return false;
    }
  };

  return {
    hasAdminPermission,
    hasOrgAdminPermission,
    hasNormalUserPermission,
    hasPermission,
  };
}

export default usePermission;
