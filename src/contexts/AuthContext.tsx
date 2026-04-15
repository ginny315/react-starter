import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { message } from 'antd';
import { DEFAULT_AUTH_CONFIG } from '@/config/auth-config';
import { useLogtoAuth } from '@/hooks/useLogtoAuth';
import { storage, sessionStorage as sessionStorageUtil } from '@/utils/storage';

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

// 存储键常量
const STORAGE_KEYS = {
  TOKEN: 'auth_token',
  USER_INFO: 'user_info',
  REMEMBER_ME: 'remember_me',
} as const;

// Mock 用户数据
const MOCK_USERS = {
  admin: {
    id: '1',
    username: 'admin',
    email: 'admin@example.com',
    avatar: '',
    role: 'admin',
  },
  user: {
    id: '2',
    username: 'user',
    email: 'user@example.com',
    avatar: '',
    role: 'user',
  },
} as const;

// 创建认证上下文
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 认证Provider组件
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // 判断是否使用 Logto 登录
  const isLogtoEnabled = DEFAULT_AUTH_CONFIG.type === 'logto';

  // 总是调用 hook，但根据配置决定是否使用其返回值
  const logtoAuth = useLogtoAuth();

  // 使用 Mock 认证
  const [user, setUser] = useState<UserInfo | null>(null);
  const [isLoading, setIsLoading] = useState(isLogtoEnabled ? false : true);

  // 初始化时检查本地存储的登录状态（仅在用户选择了"记住我"时）
  useEffect(() => {
    if (isLogtoEnabled) return;

    const checkAuthStatus = () => {
      try {
        const rememberMe = storage.get<boolean>(STORAGE_KEYS.REMEMBER_ME);

        if (rememberMe) {
          const token = storage.get<string>(STORAGE_KEYS.TOKEN);
          const userInfo = storage.get<UserInfo>(STORAGE_KEYS.USER_INFO);

          if (token && userInfo) {
            setUser({ ...userInfo, token });
          }
        }
      } catch (error) {
        console.error('Failed to parse user info:', error);
        // 清除无效的数据
        storage.remove(STORAGE_KEYS.TOKEN);
        storage.remove(STORAGE_KEYS.USER_INFO);
        storage.remove(STORAGE_KEYS.REMEMBER_ME);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, [isLogtoEnabled]);

  // 保存用户信息到存储
  const saveUserToStorage = (userInfo: UserInfo, rememberMe: boolean) => {
    const targetStorage = rememberMe ? storage : sessionStorageUtil;

    targetStorage.set(STORAGE_KEYS.TOKEN, userInfo.token);
    targetStorage.set(STORAGE_KEYS.USER_INFO, userInfo);
    targetStorage.set(STORAGE_KEYS.REMEMBER_ME, rememberMe);
  };

  // 清除用户信息
  const clearUserFromStorage = () => {
    storage.remove(STORAGE_KEYS.TOKEN);
    storage.remove(STORAGE_KEYS.USER_INFO);
    storage.remove(STORAGE_KEYS.REMEMBER_ME);
    sessionStorageUtil.remove(STORAGE_KEYS.TOKEN);
    sessionStorageUtil.remove(STORAGE_KEYS.USER_INFO);
  };

  // 登录函数 (Mock 模式)
  const mockLogin = async (username: string, password: string, rememberMe: boolean = false) => {
    try {
      setIsLoading(true);

      // 模拟登录 API 调用
      await new Promise(resolve => setTimeout(resolve, 1000));

      // 验证用户凭证
      const mockUserData = MOCK_USERS[username as keyof typeof MOCK_USERS];
      if (!mockUserData || password !== '123456') {
        throw new Error('用户名或密码错误');
      }

      const mockUser: UserInfo = {
        ...mockUserData,
        token: `mock_token_${Date.now()}`,
      };

      // 保存用户信息
      saveUserToStorage(mockUser, rememberMe);
      setUser(mockUser);
      message.success('登录成功');
    } catch (error) {
      message.error(error instanceof Error ? error.message : '登录失败');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // 登出函数 (Mock 模式)
  const mockLogout = () => {
    clearUserFromStorage();
    setUser(null);
    message.success('已退出登录');
  };

  // 更新用户信息 (Mock 模式)
  const mockUpdateUser = (updates: Partial<UserInfo>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);

      const rememberMe = storage.get<boolean>(STORAGE_KEYS.REMEMBER_ME);
      const targetStorage = rememberMe ? storage : sessionStorageUtil;

      if (rememberMe !== undefined && rememberMe) {
        targetStorage.set(STORAGE_KEYS.USER_INFO, updatedUser);
      }
    }
  };

  // 根据认证模式返回相应的值
  const value: AuthContextType = isLogtoEnabled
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
