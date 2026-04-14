// 认证配置文件
// 用于选择和配置不同的登录方式

export const AuthType = {
  MOCK: 'mock',        // Mock 登录（用于开发和测试）
  LOGTO: 'logto',      // Logto 登录（用于生产环境）
} as const;

export type AuthType = typeof AuthType[keyof typeof AuthType];

// 认证配置接口
export interface AuthConfig {
  // 认证类型
  type: AuthType;

  // Mock 登录配置
  mock?: {
    // 默认用户列表
    users: Array<{
      username: string;
      password: string;
      id: string;
      role: string;
      email?: string;
    }>;
  };

  // Logto 配置
  logto?: {
    // Logto 服务器端点
    endpoint: string;
    // 应用 ID
    appId: string;
    // 资源标识符
    resources?: string[];
    // 回调 URL
    callbackUrl: string;
    // 登出后跳转 URL
    logoutRedirectUrl: string;
    // 请求的权限范围
    scopes?: string[];
  };
}

// 默认配置
export const DEFAULT_AUTH_CONFIG: AuthConfig = {
  // 在这里选择认证类型：'mock' 或 'logto'
  type: AuthType.MOCK,

  // Mock 登录配置
  mock: {
    users: [
      {
        username: 'admin',
        password: '123456',
        id: '1',
        role: 'admin',
        email: 'admin@example.com',
      },
      {
        username: 'user',
        password: '123456',
        id: '2',
        role: 'user',
        email: 'user@example.com',
      },
    ],
  },

  // Logto 配置（当 type 为 'logto' 时使用）
  logto: {
    // 从 window.APP_CONFIG 读取 Logto 配置（参考 sunera 项目）
    endpoint: (typeof window !== 'undefined' && window.APP_CONFIG?.logto?.endpoint) ||
              'https://your-logto-endpoint.logto.app',

    appId: (typeof window !== 'undefined' && window.APP_CONFIG?.logto?.appId) ||
            'your-app-id',

    resources: (typeof window !== 'undefined' && window.APP_CONFIG?.logto?.resources) ||
                [],

    // 回调 URL（会根据当前环境自动配置）
    callbackUrl: (typeof window !== 'undefined' && window.APP_CONFIG?.localUrl)
      ? `${window.APP_CONFIG.localUrl}/callback`
      : `${window.location.origin}/callback`,

    // 登出后跳转 URL
    logoutRedirectUrl: (typeof window !== 'undefined' && window.APP_CONFIG?.localUrl)
      ? `${window.APP_CONFIG.localUrl}/login`
      : `${window.location.origin}/login`,

    // 请求的权限范围
    scopes: [
      'openid',
      'profile',
      'email',
      'phone',
      'custom_data',
      'identities',
      'organizations',
      'roles',
      'organization_roles',
    ],
  },
};

// 获取当前认证配置
export const getAuthConfig = (): AuthConfig => {
  // 可以从环境变量或配置文件中读取
  // 这里使用默认配置
  return DEFAULT_AUTH_CONFIG;
};

// 获取当前认证类型
export const getAuthType = (): AuthType => {
  const config = getAuthConfig();
  return config.type;
};

// 判断是否使用 Logto 登录
export const isLogtoEnabled = (): boolean => {
  return getAuthType() === AuthType.LOGTO;
};

// 判断是否使用 Mock 登录
export const isMockEnabled = (): boolean => {
  return getAuthType() === AuthType.MOCK;
};