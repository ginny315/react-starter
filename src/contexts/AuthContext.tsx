import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { message } from 'antd';
import { DEFAULT_AUTH_CONFIG } from '@/config/auth-config';
import { useLogtoAuth } from '@/hooks/useLogtoAuth';

// 用户信息接口
export interface UserInfo {
  id: string;
  username: string;
  email?: string;
  avatar?: string;
  role?: string;
  token?: string;
  customData?: Record<string, any>;
}

// 认证上下文接口
interface AuthContextType {
  user: UserInfo | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: ((username: string, password: string, rememberMe?: boolean) => Promise<void>) | (() => void);
  logout: (() => void) | (() => Promise<void>);
  updateUser: (user: Partial<UserInfo>) => void;
}

// 创建认证上下文
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 认证Provider组件
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // 判断是否使用 Logto 登录
  const isLogtoEnabled = DEFAULT_AUTH_CONFIG.type === 'logto';

  // 使用 Logto 认证（只有在 Logto 模式下才调用）
  // 注意：LogtoProvider 现在在 AuthProvider 外面（main.tsx），所以可以安全调用 useLogtoAuth
  const logtoAuth = isLogtoEnabled ? useLogtoAuth() : null;

  // 使用 Mock 认证
  const [user, setUser] = useState<UserInfo | null>(null);
  const [isLoading, setIsLoading] = useState(isLogtoEnabled ? false : true);

  // 初始化时检查本地存储的登录状态（仅在用户选择了"记住我"时）
  useEffect(() => {
    if (isLogtoEnabled) return; // Logto 模式下不需要这个逻辑

    const checkAuthStatus = () => {
      try {
        const rememberMe = localStorage.getItem('remember_me') === 'true';

        // 只有当用户选择了"记住我"时，才自动恢复登录状态
        if (rememberMe) {
          const token = localStorage.getItem('auth_token');
          const userInfo = localStorage.getItem('user_info');

          if (token && userInfo) {
            const parsedUserInfo = JSON.parse(userInfo);
            setUser({ ...parsedUserInfo, token });
          }
        }
      } catch (error) {
        console.error('Failed to parse user info:', error);
        // 清除无效的数据
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_info');
        localStorage.removeItem('remember_me');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, [isLogtoEnabled]);

  // 登录函数 (Mock 模式)
  const mockLogin = async (username: string, password: string, rememberMe: boolean = false) => {
    try {
      setIsLoading(true);

      // 模拟登录 API 调用
      // 实际项目中这里应该调用真实的后端 API
      await new Promise(resolve => setTimeout(resolve, 1000));

      // 模拟登录验证逻辑
      if (username === 'admin' && password === '123456') {
        const mockUser: UserInfo = {
          id: '1',
          username: 'admin',
          email: 'admin@example.com',
          avatar: '',
          role: 'admin',
          token: `mock_token_${Date.now()}`,
        };

        // 根据"记住我"选项决定是否保存到本地存储
        if (rememberMe) {
          localStorage.setItem('auth_token', mockUser.token || '');
          localStorage.setItem('user_info', JSON.stringify(mockUser));
          localStorage.setItem('remember_me', 'true');
        } else {
          // 不选择"记住我"时，仅在当前会话中保存
          // 使用 sessionStorage 而不是 localStorage
          sessionStorage.setItem('auth_token', mockUser.token || '');
          sessionStorage.setItem('user_info', JSON.stringify(mockUser));
        }

        setUser(mockUser);
        message.success('登录成功');
      } else if (username === 'user' && password === '123456') {
        const mockUser: UserInfo = {
          id: '2',
          username: 'user',
          email: 'user@example.com',
          avatar: '',
          role: 'user',
          token: `mock_token_${Date.now()}`,
        };

        // 根据"记住我"选项决定是否保存到本地存储
        if (rememberMe) {
          localStorage.setItem('auth_token', mockUser.token || '');
          localStorage.setItem('user_info', JSON.stringify(mockUser));
          localStorage.setItem('remember_me', 'true');
        } else {
          sessionStorage.setItem('auth_token', mockUser.token || '');
          sessionStorage.setItem('user_info', JSON.stringify(mockUser));
        }

        setUser(mockUser);
        message.success('登录成功');
      } else {
        throw new Error('用户名或密码错误');
      }
    } catch (error) {
      message.error(error instanceof Error ? error.message : '登录失败');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // 登出函数 (Mock 模式)
  const mockLogout = () => {
    // 清除所有存储的认证信息
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_info');
    localStorage.removeItem('remember_me');
    sessionStorage.removeItem('auth_token');
    sessionStorage.removeItem('user_info');

    setUser(null);
    message.success('已退出登录');
  };

  // 更新用户信息 (Mock 模式)
  const mockUpdateUser = (updates: Partial<UserInfo>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);

      // 根据"记住我"状态决定存储位置
      const rememberMe = localStorage.getItem('remember_me') === 'true';
      if (rememberMe) {
        localStorage.setItem('user_info', JSON.stringify(updatedUser));
      } else {
        sessionStorage.setItem('user_info', JSON.stringify(updatedUser));
      }
    }
  };

  // 根据认证模式返回相应的值
  const value: AuthContextType = isLogtoEnabled && logtoAuth
    ? {
        user: logtoAuth.user,
        isAuthenticated: logtoAuth.isAuthenticated,
        isLoading: logtoAuth.isLoading,
        login: logtoAuth.login,
        logout: logtoAuth.logout,
        updateUser: logtoAuth.updateUser,
      }
    : {
        user,
        isAuthenticated: !!user,
        isLoading,
        login: mockLogin,
        logout: mockLogout,
        updateUser: mockUpdateUser,
      };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// 自定义Hook来使用认证上下文
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
