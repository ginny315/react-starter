# React + Logto 集成 Skill

## 概述
在 React + Vite 项目中集成 Logto 认证，确保支持 PKCE 流程和 Crypto API。

## 前置条件
- React 项目（Vite 构建）
- 已安装 `@logto/react`
- 需要 HTTPS 或 localhost（Crypto API 要求）

## 集成步骤

### 1. 安装依赖
\`\`\`bash
npm install @logto/react
npm install --save-dev @vitejs/plugin-basic-ssl
\`\`\`

### 2. 配置 HTTPS 开发环境

**vite.config.ts**:
\`\`\`typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import basicSsl from '@vitejs/plugin-basic-ssl'

export default defineConfig({
  plugins: [
    react(),
    basicSsl() // 自动生成本地 HTTPS 证书
  ],
  server: {
    port: 9222,
    host: true,
  },
})
\`\`\`

**关键点**：
- ❌ 不要使用 `define: { 'window.APP_CONFIG': '{}' }` - 这会覆盖配置！
- ✅ 使用 `@vitejs/plugin-basic-ssl` 启用 HTTPS
- ✅ HTTPS 是必需的，否则 `crypto.subtle` API 不可用

### 3. 创建配置文件

**public/config.js**:
\`\`\`javascript
window.APP_CONFIG = {
  company: "公司名称",
  localUrl: "https://192.168.3.34:9222", // 使用 HTTPS
  logto: {
    endpoint: "https://your-logto-endpoint",
    appId: "your-app-id",
    resources: ["https://your-api-resource"],
  },
};
\`\`\`

**关键点**：
- ✅ 必须使用 `https://` 或 `http://localhost`
- ❌ 不要使用 `http://IP地址` - Crypto API 不可用
- ✅ 文件放在 `public/` 目录，浏览器可以直接访问

### 4. 配置全局类型

**src/types/global.d.ts**:
\`\`\`typescript
declare global {
  interface Window {
    APP_CONFIG: {
      company: string;
      localUrl: string;
      logto: {
        endpoint: string;
        appId: string;
        resources: string[];
      };
    };
  }
}

export {};
\`\`\`

### 5. 创建 Logto 配置模块

**src/config/logto-config.ts**:
\`\`\`typescript
// 导出函数，避免模块导入时执行
export const getLogtoConfig = () => {
  if (!window.APP_CONFIG) {
    throw new Error('APP_CONFIG not loaded');
  }
  
  if (!window.APP_CONFIG.logto) {
    throw new Error('APP_CONFIG.logto is undefined');
  }

  return {
    endpoint: window.APP_CONFIG.logto.endpoint,
    appId: window.APP_CONFIG.logto.appId,
    resources: window.APP_CONFIG.logto.resources,
    baseUrl: window.APP_CONFIG.localUrl,
    callbackUrl: window.APP_CONFIG.localUrl + '/callback',
    logoutRedirectUrl: window.APP_CONFIG.localUrl + '/login',
  };
};
\`\`\`

**关键点**：
- ✅ 导出**函数**而不是对象，延迟到组件渲染时才读取配置
- ❌ 不要导出常量 - 模块导入时就会执行，此时配置可能还没加载

### 6. 创建 Auth Context

**src/contexts/AuthContext.tsx**:
\`\`\`typescript
import { useLogto } from '@logto/react';
import { createContext, useContext, useState, useEffect } from 'react';

// 自定义 Hook - 使用 Logto 认证
export const useLogtoAuth = () => {
  const { signIn, signOut, isAuthenticated, getAccessToken, fetchUserInfo } = useLogto();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      if (!isAuthenticated) {
        setUser(null);
        setIsLoading(false);
        return;
      }

      const [userInfo, token] = await Promise.all([
        fetchUserInfo(),
        getAccessToken(),
      ]);

      if (userInfo && token) {
        setUser({ ...userInfo, token });
      }
      setIsLoading(false);
    };

    checkAuth();
  }, [isAuthenticated, fetchUserInfo, getAccessToken]);

  return {
    user,
    isAuthenticated: !!user && isAuthenticated,
    isLoading,
    login: () => {
      const callbackUrl = window.location.origin + '/callback';
      signIn(callbackUrl);
    },
    logout: async () => {
      await signOut();
    },
  };
};
\`\`\`

### 7. 配置应用入口

**index.html**:
\`\`\`html
<body>
  <div id="root"></div>
  <!-- 配置文件必须在 main.tsx 之前加载 -->
  <script src="/config.js"></script>
  <script type="module" src="/src/main.tsx"></script>
</body>
\`\`\`

**src/main.tsx**:
\`\`\`typescript
import { LogtoProvider, UserScope } from '@logto/react';
import { getLogtoConfig } from './config/logto-config';
import { AuthProvider } from './contexts/AuthContext';

function Root({ children }: { children: React.ReactNode }) {
  // 在组件渲染时才读取配置
  const logtoConfig = getLogtoConfig();
  
  const config = {
    endpoint: logtoConfig.endpoint,
    appId: logtoConfig.appId,
    resources: logtoConfig.resources,
    scopes: [
      'all',
      UserScope.Email,
      UserScope.Phone,
      UserScope.CustomData,
      UserScope.Identities,
      UserScope.Organizations,
      UserScope.Profile,
      UserScope.Roles,
      UserScope.OrganizationRoles,
    ],
  };

  return (
    <LogtoProvider config={config}>
      <AuthProvider>
        {children}
      </AuthProvider>
    </LogtoProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <Root>
      <App />
    </Root>
  </QueryClientProvider>
);
\`\`\`

**关键点 - 组件层级顺序**：
\`\`\`
✅ 正确：
<QueryClientProvider>
  <Root>
    <LogtoProvider>
      <AuthProvider> ← 在这里调用 useLogto()
        <App />
      </AuthProvider>
    </LogtoProvider>
  </Root>
</QueryClientProvider>

❌ 错误：
<QueryClientProvider>
  <AuthProvider> ← 在 LogtoProvider 外面！
    <Root>
      <LogtoProvider>
        <App />
      </LogtoProvider>
    </Root>
  </AuthProvider>
</QueryClientProvider>
\`\`\`

### 8. 创建登录和回调页面

**src/pages/LoginPage.tsx**:
\`\`\`typescript
import { useAuth } from '@/contexts/AuthContext';

export const LoginPage = () => {
  const { login } = useAuth();
  
  useEffect(() => {
    login();
  }, [login]);

  return (
    <div>
      <Spin size="large" description="正在跳转到登录页面..." />
    </div>
  );
};
\`\`\`

**src/pages/CallbackPage.tsx**:
\`\`\`typescript
import { useHandleSignInCallback } from '@logto/react';
import { useNavigate } from 'react-router-dom';

export const CallbackPage = () => {
  const navigate = useNavigate();

  useHandleSignInCallback(() => {
    navigate('/dashboard', { replace: true });
  });

  return (
    <div>
      <Spin size="large" description="正在登录..." />
    </div>
  );
};
\`\`\`

### 9. 配置路由

**src/router.tsx**:
\`\`\`typescript
import { createBrowserRouter } from 'react-router-dom';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/callback',
    element: <CallbackPage />,
  },
  {
    path: '/',
    element: <Layout />,
    children: [
      // 受保护的路由
    ],
  },
]);
\`\`\`

## 常见问题和解决方案

### 问题1：`Must be used inside <LogtoProvider> context`

**原因**：组件层级顺序错误，`AuthProvider` 在 `LogtoProvider` 外面

**解决**：调整层级，确保 `AuthProvider` 在 `LogtoProvider` 里面

### 问题2：`Crypto.subtle is unavailable in insecure contexts`

**原因**：Logto 使用 PKCE 流程，需要 `crypto.subtle` API，但这个 API 只在安全上下文（HTTPS 或 localhost）中可用

**解决**：
- ✅ 使用 `https://localhost:9222` 或 `https://IP地址`
- ✅ 配置 `@vitejs/plugin-basic-ssl` 启用 HTTPS
- ❌ 不要使用 `http://IP地址`

### 问题3：`Cannot read properties of undefined (reading 'endpoint')`

**原因**：
1. `vite.config.ts` 中有 `define: { 'window.APP_CONFIG': '{}' }`，覆盖了配置
2. 模块导入时就执行，配置还没加载

**解决**：
1. 删除 `vite.config.ts` 中的 `define` 配置
2. 使用函数导出配置，延迟到组件渲染时读取

### 问题4：`APP_CONFIG not loaded` 或 `APP_CONFIG.logto is undefined`

**原因**：config.js 文件格式错误或没有正确加载

**检查**：
1. 浏览器访问 `https://localhost:9222/config.js`，确认文件可访问
2. 打开控制台，输入 `window.APP_CONFIG.logto.endpoint`，检查是否有值

## 验证清单

- [ ] 已安装 `@logto/react` 和 `@vitejs/plugin-basic-ssl`
- [ ] vite.config.ts 中配置了 basicSsl 插件
- [ ] public/config.js 文件存在且格式正确
- [ ] index.html 中 config.js 在 main.tsx 之前加载
- [ ] src/types/global.d.ts 定义了 Window.APP_CONFIG 类型
- [ ] src/config/logto-config.ts 导出函数而不是常量
- [ ] src/main.tsx 中组件层级正确：LogtoProvider > AuthProvider
- [ ] 使用 HTTPS 访问（https://localhost:9222 或 https://IP地址）
- [ ] 浏览器控制台显示 `✅ APP_CONFIG loaded successfully`
- [ ] 点击登录能正常跳转到 Logto 登录页面

## 参考项目
- sunera: `/Users/guoningyan/Desktop/html/sunera`
