import { useLogto } from '@logto/react';
import { useEffect, useState } from 'react';
import { message } from 'antd';
import type { UserInfo } from '@/contexts/AuthContext';

interface UseLogtoAuthResult {
  user: UserInfo | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: () => void;
  logout: () => Promise<void>;
  updateUser: (user: Partial<UserInfo>) => void;
}

export const useLogtoAuth = (): UseLogtoAuthResult => {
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
          localStorage.setItem('auth_token', token);
          localStorage.setItem('user_info', JSON.stringify(formattedUser));
          localStorage.setItem('remember_me', 'true');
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

  const login = () => {
    // 跳转到 Logto 登录页面
    const callbackUrl = window.location.origin + '/callback';
    signIn(callbackUrl);
  };

  const logout = async () => {
    try {
      // 清除本地存储
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_info');
      localStorage.removeItem('remember_me');

      // 调用 Logto 登出
      await signOut();
    } catch (error) {
      console.error('Logout failed:', error);
      message.error('登出失败');
    }
  };

  const updateUser = (updates: Partial<UserInfo>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('user_info', JSON.stringify(updatedUser));
    }
  };

  return {
    user,
    isAuthenticated: !!user && isAuthenticated,
    isLoading,
    login,
    logout,
    updateUser,
  };
};
