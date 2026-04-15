import { useLogto } from '@logto/react';
import { useEffect, useState, useMemo, useCallback } from 'react';
import { message } from 'antd';
import type { UserInfo } from '@/contexts/AuthContext';
import { DEFAULT_AUTH_CONFIG } from '@/config/auth-config';
import { storage } from '@/utils/storage';

interface UseLogtoAuthResult {
  user: UserInfo | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: () => void;
  logout: () => Promise<void>;
  updateUser: (user: Partial<UserInfo>) => void;
}

export const useLogtoAuth = (): UseLogtoAuthResult => {
  // 检查是否启用 Logto
  const isLogtoEnabled = DEFAULT_AUTH_CONFIG.type === 'logto';

  // 如果没有启用 Logto，返回安全的默认值
  if (!isLogtoEnabled) {
    return {
      user: null,
      isAuthenticated: false,
      isLoading: false,
      login: () => {},
      logout: async () => {},
      updateUser: () => {},
    };
  }

  const {
    signIn,
    signOut,
    isAuthenticated,
    getAccessToken,
    fetchUserInfo,
  } = useLogto();

  const [user, setUser] = useState<UserInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // 初始化时检查认证状态
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        if (!isAuthenticated) {
          setUser(null);
          setIsLoading(false);
          return;
        }

        // 获取用户信息和 token
        const [userInfo, token] = await Promise.all([
          fetchUserInfo(),
          getAccessToken(),
        ]);

        if (userInfo && token) {
          const formattedUser: UserInfo = {
            id: (userInfo.sub as string) || '',
            username: (userInfo.username as string) || (userInfo.name as string) || (userInfo.email as string) || 'User',
            email: userInfo.email as string | undefined,
            avatar: (userInfo.picture as string | undefined) || (userInfo.avatar as string | undefined),
            role: (userInfo.role as string) || 'user',
            token,
            customData: userInfo.custom_data as Record<string, any> | undefined,
          };

          setUser(formattedUser);

          // 保存到本地存储
          storage.set('auth_token', token);
          storage.set('user_info', formattedUser);
          storage.set('remember_me', true);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error('Failed to fetch user info:', error);
        message.error('获取用户信息失败');
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, [isAuthenticated, fetchUserInfo, getAccessToken]);

  const login = useCallback(() => {
    // 跳转到 Logto 登录页面
    const callbackUrl = window.location.origin + '/callback';
    signIn(callbackUrl);
  }, [signIn]);

  const logout = useCallback(async () => {
    try {
      // 清除本地存储
      storage.remove('auth_token');
      storage.remove('user_info');
      storage.remove('remember_me');

      // 调用 Logto 登出
      await signOut();
    } catch (error) {
      console.error('Logout failed:', error);
      message.error('登出失败');
    }
  }, [signOut]);

  const updateUser = useCallback((updates: Partial<UserInfo>) => {
    setUser(prevUser => {
      if (prevUser) {
        const updatedUser = { ...prevUser, ...updates };
        storage.set('user_info', updatedUser);
        return updatedUser;
      }
      return prevUser;
    });
  }, []);

  // 使用 useMemo 派生值，避免不必要的重新计算
  const result = useMemo(() => ({
    user,
    isAuthenticated: !!user && isAuthenticated,
    isLoading,
    login,
    logout,
    updateUser,
  }), [user, isAuthenticated, isLoading, login, logout, updateUser]);

  return result;
};
