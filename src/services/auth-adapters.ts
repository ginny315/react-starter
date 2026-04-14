// 认证适配器 - 为不同的登录方式提供统一的接口

import type { UserInfo } from '@/contexts/AuthContext';

// 认证适配器接口
export interface IAuthAdapter {
  // 初始化
  initialize(): Promise<void>;

  // 登录
  login(username?: string, password?: string): Promise<void>;

  // 登出
  logout(): Promise<void>;

  // 获取用户信息
  getUserInfo(): Promise<UserInfo | null>;

  // 检查是否已认证
  isAuthenticated(): boolean;

  // 检查是否正在加载
  isLoading(): boolean;
}

// Mock 认证适配器
class MockAuthAdapter implements IAuthAdapter {
  private users: any[];
  private _isLoading: boolean = false;

  constructor(users: any[]) {
    this.users = users;
  }

  async initialize(): Promise<void> {
    // Mock 不需要初始化
  }

  async login(username?: string, password?: string): Promise<void> {
    this._isLoading = true;

    // 模拟网络延迟
    await new Promise(resolve => setTimeout(resolve, 1000));

    const user = this.users.find(
      u => u.username === username && u.password === password
    );

    if (!user) {
      this._isLoading = false;
      throw new Error('用户名或密码错误');
    }

    // 保存到本地存储
    const userInfo: UserInfo = {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      token: `mock_token_${Date.now()}`,
    };

    localStorage.setItem('auth_token', userInfo.token || '');
    localStorage.setItem('user_info', JSON.stringify(userInfo));

    this._isLoading = false;
  }

  async logout(): Promise<void> {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_info');
  }

  async getUserInfo(): Promise<UserInfo | null> {
    const userInfo = localStorage.getItem('user_info');
    if (userInfo) {
      try {
        return JSON.parse(userInfo);
      } catch (error) {
        return null;
      }
    }
    return null;
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('auth_token');
  }

  isLoading(): boolean {
    return this._isLoading;
  }
}

// Logto 认证适配器
class LogtoAuthAdapter implements IAuthAdapter {
  private logtoClient: any = null;
  private _isLoading: boolean = false;

  constructor() {
    // Logto 客户端会在 initialize 中创建
  }

  async initialize(): Promise<void> {
    // 动态导入 Logto SDK（避免在不需要时加载）
    try {
      // 检查是否安装了 @logto/react
      const logtoInstalled = await this.checkLogtoInstalled();

      if (!logtoInstalled) {
        throw new Error('@logto/react 未安装，请运行: npm install @logto/react');
      }

      // @ts-ignore - 动态导入，在运行时解析
      const { createLogto } = await import('@logto/react');

      // 获取配置
      const endpoint = (window as any).APP_CONFIG?.logto?.endpoint || 'https://your-logto-endpoint.com';
      const appId = (window as any).APP_CONFIG?.logto?.appId || 'your-app-id';
      const resources = (window as any).APP_CONFIG?.logto?.resources || [];

      const config = {
        endpoint,
        appId,
        resources,
        scopes: [
          'openid',
          'profile',
          'email',
          'custom_data',
          'organizations',
          'roles',
          'organization_roles',
        ],
      };

      // 创建 Logto 客户端
      this.logtoClient = createLogto(config);
    } catch (error) {
      console.error('Failed to initialize Logto:', error);
      throw new Error('Logto 初始化失败，请检查配置');
    }
  }

  private async checkLogtoInstalled(): Promise<boolean> {
    try {
      // @ts-ignore - 动态导入，在运行时解析
      await import('@logto/react');
      return true;
    } catch {
      return false;
    }
  }

  async login(_username?: string, _password?: string): Promise<void> {
    if (!this.logtoClient) {
      await this.initialize();
    }

    this._isLoading = true;

    try {
      // 使用 Logto 的 signIn 方法
      // @ts-ignore - Logto 客户端会在运行时动态加载
      await this.logtoClient.signIn();
      // Logto 会重定向到登录页面，成功后会回调到 callback 页面
    } catch (error) {
      this._isLoading = false;
      throw error;
    }
  }

  async logout(): Promise<void> {
    if (!this.logtoClient) {
      await this.initialize();
    }

    try {
      // @ts-ignore - Logto 客户端会在运行时动态加载
      await this.logtoClient.signOut();
      // 清除本地存储
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_info');
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  }

  async getUserInfo(): Promise<UserInfo | null> {
    if (!this.logtoClient) {
      await this.initialize();
    }

    try {
      // @ts-ignore - Logto 客户端会在运行时动态加载
      const isAuthenticated = this.logtoClient.isAuthenticated;

      if (!isAuthenticated) {
        return null;
      }

      // 获取用户信息
      // @ts-ignore
      const user = await this.logtoClient.fetchUserInfo();

      // 获取 Token
      // @ts-ignore
      const token = await this.logtoClient.getAccessToken();

      // 转换为我们的 UserInfo 格式
      const userInfo: UserInfo = {
        id: user.sub,
        username: user.username || user.name || user.email || 'User',
        email: user.email,
        avatar: user.picture,
        role: user.custom_data?.role || 'user',
        token: token || '',
        customData: user.custom_data,
      };

      return userInfo;
    } catch (error) {
      console.error('Get user info error:', error);
      return null;
    }
  }

  isAuthenticated(): boolean {
    // @ts-ignore - Logto 客户端会在运行时动态加载
    return this.logtoClient?.isAuthenticated || false;
  }

  isLoading(): boolean {
    return this._isLoading;
  }
}

// 认证适配器工厂
export const createAuthAdapter = (type: string, config?: any): IAuthAdapter => {
  switch (type) {
    case 'mock':
      return new MockAuthAdapter(config?.users || []);

    case 'logto':
      // Logto 适配器会在运行时动态检查依赖
      return new LogtoAuthAdapter();

    default:
      throw new Error(`Unsupported auth type: ${type}`);
  }
};

export { MockAuthAdapter, LogtoAuthAdapter };