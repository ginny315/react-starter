# 登录系统配置指南

## 概述

本项目支持两种登录方式，可以通过修改配置文件来切换：

1. **Mock 登录** - 用于开发和测试（默认）
2. **Logto 登录** - 用于生产环境

## 快速切换

### 方式一：使用 Mock 登录（默认）

适用于开发和测试环境，不需要配置第三方服务。

**配置文件**: `src/config/auth-config.ts`

```typescript
export const DEFAULT_AUTH_CONFIG: AuthConfig = {
  type: AuthType.MOCK,  // ✅ 使用 Mock 登录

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
};
```

**登录账户**:
- 管理员: `admin` / `123456`
- 普通用户: `user` / `123456`

---

### 方式二：使用 Logto 登录

适用于生产环境，提供完整的身份认证和授权功能。

#### 1. 安装依赖

```bash
npm install @logto/react
```

#### 2. 配置 Logto

**配置文件**: `src/config/auth-config.ts`

```typescript
export const DEFAULT_AUTH_CONFIG: AuthConfig = {
  type: AuthType.LOGTO,  // ✅ 使用 Logto 登录

  logto: {
    // 替换为你的 Logto 服务器地址
    endpoint: 'https://your-logto-endpoint.com',

    // 替换为你的应用 ID
    appId: 'your-app-id',

    // 资源标识符（可选）
    resources: [
      'https://your-api-resource.com'
    ],

    // 回调 URL（自动配置）
    callbackUrl: `${window.location.origin}/callback`,

    // 登出后跳转 URL
    logoutRedirectUrl: `${window.location.origin}/login`,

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
```

#### 3. 添加 Logto 回调页面

创建 `src/pages/CallbackPage.tsx`:

```typescript
import { useHandleSignInCallback, useLogto } from '@logto/react';
import { useNavigate } from 'react-router-dom';
import { Spin } from 'antd';

const CallbackPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useLogto();

  const { isLoading } = useHandleSignInCallback(() => {
    // 登录成功后跳转到仪表盘
    navigate('/dashboard');
  });

  if (isLoading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh'
      }}>
        <Spin size="large" tip="正在登录..." />
      </div>
    );
  }

  return <div>正在处理登录...</div>;
};

export default CallbackPage;
```

#### 4. 添加路由

在 `src/router/index.tsx` 中添加:

```typescript
import CallbackPage from '@/pages/CallbackPage';

const router = createBrowserRouter([
  // ... 其他路由
  {
    path: '/callback',
    element: <CallbackPage />,
  },
]);
```

#### 5. 更新 package.json

添加 Logto 依赖:

```json
{
  "dependencies": {
    "@logto/react": "^1.0.0"
  }
}
```

然后运行:

```bash
npm install
```

---

## 配置详解

### AuthType 枚举

```typescript
enum AuthType {
  MOCK = 'mock',      // Mock 登录
  LOGTO = 'logto',    // Logto 登录
}
```

### 配置接口

```typescript
interface AuthConfig {
  type: AuthType;          // 认证类型
  mock?: { ... };          // Mock 配置（当 type = 'mock' 时）
  logto?: { ... };         // Logto 配置（当 type = 'logto' 时）
}
```

---

## Logto 配置参数说明

### endpoint
- **类型**: `string`
- **说明**: Logto 服务器地址
- **示例**: `https://your-logto-endpoint.com`

### appId
- **类型**: `string`
- **说明**: 在 Logto 控制台创建的应用 ID
- **获取方式**: Logto 控制台 → 应用 → 详情

### resources
- **类型**: `string[]`
- **说明**: API 资源标识符（可选）
- **用途**: 用于访问受保护的 API 资源

### scopes
- **类型**: `string[]`
- **说明**: 请求的权限范围
- **常用值**:
  - `openid` - OpenID Connect
  - `profile` - 用户基本信息
  - `email` - 邮箱地址
  - `phone` - 电话号码
  - `custom_data` - 自定义数据
  - `organizations` - 组织信息
  - `roles` - 角色信息
  - `organization_roles` - 组织角色

---

## 开发环境配置

### 使用环境变量

创建 `.env.development`:

```env
# 登录方式：mock 或 logto
VITE_AUTH_TYPE=mock

# Logto 配置（仅在使用 Logto 时需要）
VITE_LOGTO_ENDPOINT=https://your-logto-endpoint.com
VITE_LOGTO_APP_ID=your-app-id
VITE_LOGTO_RESOURCES=https://your-api-resource.com
```

更新 `src/config/auth-config.ts`:

```typescript
export const DEFAULT_AUTH_CONFIG: AuthConfig = {
  type: (import.meta.env.VITE_AUTH_TYPE as AuthType) || AuthType.MOCK,

  logto: {
    endpoint: import.meta.env.VITE_LOGTO_ENDPOINT || '',
    appId: import.meta.env.VITE_LOGTO_APP_ID || '',
    resources: import.meta.env.VITE_LOGTO_RESOURCES?.split(',') || [],
    // ...
  },
};
```

---

## 切换步骤

### 从 Mock 切换到 Logto

1. **安装依赖**:
   ```bash
   npm install @logto/react
   ```

2. **修改配置**:
   ```typescript
   // src/config/auth-config.ts
   export const DEFAULT_AUTH_CONFIG: AuthConfig = {
     type: AuthType.LOGTO,  // 改为 LOGTO
     // ...
   };
   ```

3. **配置 Logto**:
   - 在 Logto 控制台创建应用
   - 配置回调 URL: `http://localhost:5173/callback`
   - 获取 `endpoint` 和 `appId`
   - 更新配置文件

4. **添加回调页面**:
   - 创建 `src/pages/CallbackPage.tsx`
   - 在路由中添加 `/callback` 路径

5. **重启应用**:
   ```bash
   npm run dev
   ```

### 从 Logto 切换到 Mock

1. **修改配置**:
   ```typescript
   // src/config/auth-config.ts
   export const DEFAULT_AUTH_CONFIG: AuthConfig = {
     type: AuthType.MOCK,  // 改为 MOCK
     // ...
   };
   ```

2. **重启应用**:
   ```bash
   npm run dev
   ```

---

## 常见问题

### Q: Logto 登录后如何获取用户信息?

A: 使用 Logto 的 `fetchUserInfo` 方法:

```typescript
const { fetchUserInfo } = useLogto();
const user = await fetchUserInfo();
```

### Q: 如何添加新的 Mock 用户?

A: 在配置文件的 `mock.users` 数组中添加:

```typescript
mock: {
  users: [
    // ... 现有用户
    {
      username: 'newuser',
      password: 'password',
      id: '3',
      role: 'user',
      email: 'newuser@example.com',
    },
  ],
}
```

### Q: Logto 回调地址如何配置?

A: 在 Logto 控制台中:
1. 进入应用详情
2. 找到 "回调 URL" 设置
3. 添加: `http://localhost:5173/callback`（开发环境）
4. 添加: `https://your-domain.com/callback`（生产环境）

### Q: 如何调试 Logto 登录?

A: 打开浏览器开发者工具，查看:
- Console 日志
- Network 请求
- LocalStorage 中的认证信息

---

## 生产环境部署

### 使用 Logto 登录

1. **环境变量配置**:
   ```env
   # .env.production
   VITE_AUTH_TYPE=logto
   VITE_LOGTO_ENDPOINT=https://your-logto-endpoint.com
   VITE_LOGTO_APP_ID=your-production-app-id
   ```

2. **Logto 配置**:
   - 在 Logto 控制台添加生产环境回调 URL
   - 使用生产环境的 `appId`

3. **构建应用**:
   ```bash
   npm run build
   ```

4. **部署应用**:
   - 部署到你的服务器
   - 确保域名与 Logto 配置一致

---

## 相关文件

```
src/
├── config/
│   └── auth-config.ts          # 认证配置文件 ⭐
├── services/
│   └── auth-adapters.ts        # 认证适配器
├── contexts/
│   └── AuthContext.tsx         # 认证上下文
├── pages/
│   ├── LoginPage.tsx           # 登录页面
│   └── CallbackPage.tsx        # Logto 回调页面（Logto 登录时需要）
└── router/
    └── index.tsx               # 路由配置
```

---

## 总结

- **开发环境**: 推荐使用 Mock 登录，简单快捷
- **生产环境**: 推荐使用 Logto 登录，安全可靠
- **切换方式**: 修改 `src/config/auth-config.ts` 中的 `type` 值
- **配置位置**: 所有配置都在 `src/config/auth-config.ts` 文件中

选择适合你项目需求的登录方式，享受灵活的认证系统！