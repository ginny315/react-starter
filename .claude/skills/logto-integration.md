---
name: logto-integration
description: 在 React 项目中集成 Logto 登录系统，包含完整的实现步骤、踩坑记录和最佳实践
---

# Logto React 集成 Skill

当你在 React 项目中需要集成 Logto 登录时，使用此 skill 可以快速完成实现并避免常见的坑。

## 使用场景

- 需要在 React 项目中实现企业级登录系统
- 需要支持社交登录（Google、GitHub 等）
- 需要用户管理和组织管理功能
- 需要多因素认证（MFA）
- 需要替换现有的 Mock 登录系统

## 实现步骤

### 1. 安装依赖

```bash
npm install @logto/react
```

### 2. 创建配置文件

创建 `src/config/logto-config.ts`:

```typescript
export const getLogtoConfig = () => {
  if (!window.APP_CONFIG) {
    console.error('❌ APP_CONFIG not found!');
    throw new Error('APP_CONFIG not loaded');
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
```

### 3. 创建认证 Hook

创建 `src/hooks/useLogtoAuth.ts`:

```typescript
import { useLogto } from '@logto/react';
import { useEffect, useState } from 'react';
import { message } from 'antd';
import type { UserInfo } from '@/contexts/AuthContext';

export const useLogtoAuth = () => {
  const { signIn, signOut, isAuthenticated, getAccessToken, fetchUserInfo } = useLogto();
  const [user, setUser] = useState<UserInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuthStatus = async () => {
      if (!isAuthenticated) {
        setUser(null);
        setIsLoading(false);
        return;
      }

      try {
        const [userInfo, token] = await Promise.all([
          fetchUserInfo(),
          getAccessToken(),
        ]);

        if (userInfo && token) {
          const formattedUser: UserInfo = {
            id: (userInfo.sub as string) || '',
            username: (userInfo.username as string) || (userInfo.name as string) || 'User',
            email: userInfo.email as string | undefined,
            avatar: (userInfo.picture as string) || (userInfo.avatar as string),
            role: (userInfo.role as string) || 'user',
            token,
            customData: userInfo.custom_data as Record<string, any>,
          };
          setUser(formattedUser);
          
          // 保存到本地存储
          localStorage.setItem('auth_token', token);
          localStorage.setItem('user_info', JSON.stringify(formattedUser));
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
    const callbackUrl = window.location.origin + '/callback';
    signIn(callbackUrl);
  };

  const logout = async () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_info');
    await signOut();
  };

  return { user, isAuthenticated: !!user && isAuthenticated, isLoading, login, logout };
};
```

### 4. 创建回调页面

创建 `src/pages/CallbackPage.tsx`:

```typescript
import { useHandleSignInCallback } from '@logto/react';
import { useNavigate } from 'react-router-dom';
import { Spin } from 'antd';

const CallbackPage = () => {
  const navigate = useNavigate();

  useHandleSignInCallback(() => {
    navigate('/dashboard', { replace: true });
  });

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      flexDirection: 'column',
      gap: '16px'
    }}>
      <Spin size="large" description="正在登录..." />
    </div>
  );
};

export default CallbackPage;
```

### 5. 配置路由

在路由配置中添加回调路由:

```typescript
// src/router/index.tsx
{
  path: '/callback',
  element: <CallbackPage />,
},
```

### 6. 配置 Logto Provider

在 `src/main.tsx` 中:

```typescript
import { LogtoProvider, UserScope } from '@logto/react';
import { getLogtoConfig } from './config/logto-config';

function Root({ children }: { children: React.ReactNode }) {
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
      {children}
    </LogtoProvider>
  );
}
```

### 7. 配置环境变量

创建 `.env` 文件:

```env
VITE_LOGTO_ENDPOINT=https://your-logto-endpoint.logto.app
VITE_LOGTO_APP_ID=your-app-id
VITE_LOGTO_RESOURCES=your-api-resource
```

## 🚨 踩坑记录

### 坑 1: 回调 URL 配置错误

**问题**: 登录后无法回调到应用，报错 "Invalid redirect_uri"

**解决方案**:
1. 确保 Logto 控制台配置的回调 URL 与实际一致
2. 开发环境: `http://localhost:5173/callback`
3. 生产环境: `https://yourdomain.com/callback`
4. URL 必须完全匹配，包括协议和端口号

### 坑 2: window.APP_CONFIG 未定义

**问题**: 报错 "APP_CONFIG not loaded"

**解决方案**:
1. 在 `public/` 目录下创建 `config.js` 文件:

```javascript
window.APP_CONFIG = {
  localUrl: 'http://localhost:5173',
  logto: {
    endpoint: 'https://your-logto-endpoint.logto.app',
    appId: 'your-app-id',
    resources: ['your-api-resource'],
  },
};
```

2. 在 `index.html` 中引入:

```html
<script src="/config.js"></script>
```

### 坑 3: 用户信息获取失败

**问题**: 登录成功但获取不到用户信息

**解决方案**:
1. 检查 scopes 配置是否包含所需权限
2. 确保 Logto 应用配置了相应的权限
3. 检查网络请求是否成功

```typescript
scopes: [
  'openid',
  'profile',
  'email',
  'custom_data',
  'identities',
],
```

### 坑 4: CORS 跨域问题

**问题**: 浏览器控制台出现 CORS 错误

**解决方案**:
1. 在 Logto 控制台配置正确的 CORS 来源
2. 确保前端 URL 已添加到允许列表
3. 检查 API 资源的 CORS 配置

### 坑 5: Token 刷新失败

**问题**: Token 过期后无法自动刷新

**解决方案**:
```typescript
// 使用 getAccessToken() 时不需要传参，SDK 会自动处理
const token = await getAccessToken();

// 如果需要强制刷新
const token = await getAccessToken('your-resource');
```

### 坑 6: 登出后跳转错误

**问题**: 登出后没有跳转到指定页面

**解决方案**:
```typescript
const logout = async () => {
  await signOut(window.location.origin + '/login');
};
```

### 坑 7: 生产环境配置

**问题**: 开发环境正常，生产环境无法登录

**解决方案**:
1. 使用不同的环境变量文件:
   - `.env.development` - 开发环境
   - `.env.production` - 生产环境

2. 构建时确保环境变量正确:
```bash
npm run build
# 确认构建产物中包含了正确的配置
```

### 坑 8: 依赖版本冲突

**问题**: 安装 @logto/react 后出现依赖冲突

**解决方案**:
```bash
# 清理缓存重新安装
rm -rf node_modules package-lock.json
npm install
npm install @logto/react
```

## 🎯 最佳实践

### 1. 统一的认证接口

创建统一的认证接口，便于切换不同的登录方式:

```typescript
interface AuthContextType {
  user: UserInfo | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: () => void;
  logout: () => Promise<void>;
}
```

### 2. 安全配置

1. **不要在代码中硬编码敏感信息**
2. **使用环境变量存储配置**
3. **启用 HTTPS (生产环境)**
4. **定期更新依赖包**

### 3. 错误处理

```typescript
try {
  const userInfo = await fetchUserInfo();
  // 处理用户信息
} catch (error) {
  console.error('获取用户信息失败:', error);
  message.error('登录失败，请重试');
  // 清除无效的认证状态
  localStorage.removeItem('auth_token');
}
```

### 4. 加载状态管理

```typescript
const [isLoading, setIsLoading] = useState(true);

// 显示加载指示器
{isLoading && <Spin />}

// 防止认证完成前渲染受保护的组件
{!isLoading && isAuthenticated && <ProtectedComponent />}
```

## 📋 配置检查清单

### 基础配置
- [ ] 安装 `@logto/react` 依赖
- [ ] 创建 Logto 应用
- [ ] 配置 endpoint 和 appId
- [ ] 配置回调 URL

### 应用配置
- [ ] 添加 LogtoProvider
- [ ] 配置 scopes
- [ ] 创建回调页面
- [ ] 配置路由

### Logto 控制台配置
- [ ] 添加回调 URL 到白名单
- [ ] 配置 CORS 来源
- [ ] 配置登录方式
- [ ] 配置权限范围

### 测试
- [ ] 测试登录流程
- [ ] 测试登出流程
- [ ] 测试 Token 刷新
- [ ] 测试用户信息获取

## 🔧 调试技巧

### 1. 检查当前认证状态

```typescript
const { isAuthenticated, user } = useLogto();
console.log('认证状态:', isAuthenticated);
console.log('用户信息:', user);
```

### 2. 查看网络请求

打开浏览器开发者工具 → Network，查看:
- 认证请求
- Token 请求
- 用户信息请求

### 3. 清除认证状态

```javascript
localStorage.clear();
sessionStorage.clear();
// 刷新页面
```

## 🆘 常见问题

**Q: 如何切换回 Mock 登录?**

A: 修改配置文件中的 `type` 字段，或使用切换脚本:
```bash
npm run auth:mock
```

**Q: 如何添加社交登录?**

A: 在 Logto 控制台配置社交登录连接器，无需修改代码

**Q: 如何实现权限控制?**

A: 使用 Logto 的组织和角色功能，在用户信息中检查权限:
```typescript
const userRoles = user?.customData?.roles || [];
```

## 📚 相关资源

- [Logto 官方文档](https://docs.logto.io/)
- [@logto/react SDK](https://docs.logto.io/sdk/react/)
- [Logto Console](https://console.logto.io/)
