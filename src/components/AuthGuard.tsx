import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Spin } from 'antd';
import { useFetchUserInfo } from '@/hooks/user-setting-hooks';
import { usePermission } from '@/hooks/usePermission';

interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireAdmin?: boolean;
  requireOrgAdmin?: boolean;
  requiredPermissions?: Array<keyof ReturnType<typeof usePermission>['permissions']>;
}

const AuthGuard: React.FC<AuthGuardProps> = ({
  children,
  requireAuth = true,
  requireAdmin = false,
  requireOrgAdmin = false,
  requiredPermissions = [],
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { data: userInfo, isLoading: userInfoLoading } = useFetchUserInfo();
  const { isAdmin, hasOrgAdminPermission, hasPermission } = usePermission();

  useEffect(() => {
    if (userInfoLoading) return;

    // 检查是否需要登录
    if (requireAuth && !userInfo) {
      navigate('/login', {
        replace: true,
        state: { from: location.pathname },
      });
      return;
    }

    // 检查是否需要管理员权限
    if (requireAdmin && !isAdmin) {
      navigate('/403', { replace: true });
      return;
    }

    // 检查是否需要组织管理员权限
    if (requireOrgAdmin && !hasOrgAdminPermission) {
      navigate('/403', { replace: true });
      return;
    }

    // 检查特定权限
    if (requiredPermissions.length > 0) {
      const hasAllPermissions = requiredPermissions.every(permission =>
        hasPermission(permission)
      );

      if (!hasAllPermissions) {
        navigate('/403', { replace: true });
        return;
      }
    }
  }, [
    userInfo,
    userInfoLoading,
    requireAuth,
    requireAdmin,
    requireOrgAdmin,
    requiredPermissions,
    isAdmin,
    hasOrgAdminPermission,
    hasPermission,
    navigate,
    location,
  ]);

  // 加载中显示加载指示器
  if (userInfoLoading) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
        }}
      >
        <Spin size="large" description="加载中..." />
      </div>
    );
  }

  // 如果需要认证但用户未登录，返回 null（会重定向到登录页）
  if (requireAuth && !userInfo) {
    return null;
  }

  // 渲染子组件
  return <>{children}</>;
};

export default AuthGuard;