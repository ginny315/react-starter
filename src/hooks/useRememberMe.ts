import { useState, useEffect } from 'react';

const REMEMBER_ME_KEY = 'remembered_credentials';
const REMEMBER_USERNAME_KEY = 'remembered_username';

export interface RememberedCredentials {
  username: string;
  timestamp: number;
}

/**
 * 记住我功能 Hook
 * 管理用户的登录凭据记忆功能
 */
export function useRememberMe() {
  const [rememberedUsername, setRememberedUsername] = useState<string>('');
  const [rememberedCredentials, setRememberedCredentials] = useState<RememberedCredentials | null>(null);

  // 初始化时从 localStorage 读取记住的用户名
  useEffect(() => {
    try {
      const savedUsername = localStorage.getItem(REMEMBER_USERNAME_KEY);
      if (savedUsername) {
        setRememberedUsername(savedUsername);
      }

      const savedCredentials = localStorage.getItem(REMEMBER_ME_KEY);
      if (savedCredentials) {
        const credentials = JSON.parse(savedCredentials) as RememberedCredentials;
        // 检查是否超过30天
        const thirtyDaysInMs = 30 * 24 * 60 * 60 * 1000;
        if (Date.now() - credentials.timestamp < thirtyDaysInMs) {
          setRememberedCredentials(credentials);
        } else {
          // 超过30天，清除存储的凭据
          localStorage.removeItem(REMEMBER_ME_KEY);
        }
      }
    } catch (error) {
      console.error('Error reading from localStorage:', error);
    }
  }, []);

  // 保存用户名
  const saveUsername = (username: string) => {
    try {
      localStorage.setItem(REMEMBER_USERNAME_KEY, username);
      setRememberedUsername(username);
    } catch (error) {
      console.error('Error saving username to localStorage:', error);
    }
  };

  // 保存凭据
  const saveCredentials = (username: string, password: string) => {
    try {
      const credentials: RememberedCredentials = {
        username,
        timestamp: Date.now(),
      };
      localStorage.setItem(REMEMBER_ME_KEY, JSON.stringify(credentials));
      localStorage.setItem(REMEMBER_USERNAME_KEY, username);
      setRememberedCredentials(credentials);
      setRememberedUsername(username);
    } catch (error) {
      console.error('Error saving credentials to localStorage:', error);
    }
  };

  // 清除凭据
  const clearCredentials = () => {
    try {
      localStorage.removeItem(REMEMBER_ME_KEY);
      setRememberedCredentials(null);
    } catch (error) {
      console.error('Error clearing credentials from localStorage:', error);
    }
  };

  // 清除用户名
  const clearUsername = () => {
    try {
      localStorage.removeItem(REMEMBER_USERNAME_KEY);
      setRememberedUsername('');
    } catch (error) {
      console.error('Error clearing username from localStorage:', error);
    }
  };

  return {
    rememberedUsername,
    rememberedCredentials,
    saveUsername,
    saveCredentials,
    clearCredentials,
    clearUsername,
  };
}
