# Logto 登录配置指南

## ✅ 已完成的步骤

1. ✅ 安装 `@logto/react` SDK
2. ✅ 创建 Logto 回调页面 (`src/pages/CallbackPage.tsx`)
3. ✅ 修改 App.tsx 添加 Logto Provider
4. ✅ 修改路由添加 `/callback` 路径
5. ✅ 修改 AuthContext 支持 Logto 认证
6. ✅ 修改 LoginPage 支持 Logto 跳转
7. ✅ 项目构建成功

## 📋 后续配置步骤

### 步骤 1: 在 Logto 创建应用

1. 访问 [Logto Console](https://console.logto.io/)
2. 注册/登录账号
3. 创建新应用
4. 选择 "Single Page App" 类型
5. 配置应用基本信息

### 步骤 2: 配置回调 URL

在 Logto 控制台中,添加以下回调 URL:

**开发环境:**
```
http://localhost:5173/callback
```

**生产环境:**
```
https://your-domain.com/callback
```

### 步骤 3: 获取配置信息

从 Logto 控制台获取以下信息:

1. **App ID** - 应用唯一标识符
2. **Endpoint** - Logto 服务器地址
3. **Resources** (可选) - API 资源标识符

### 步骤 4: 更新项目配置

编辑 `src/config/auth-config.ts` 文件:

```typescript
export const DEFAULT_AUTH_CONFIG: AuthConfig = {
  type: AuthType.LOGTO,  // ✅ 已切换到 LOGTO

  logto: {
    // 替换为你的 Logto 服务器地址
    endpoint: 'https://your-logto-endpoint.logto.app',

    // 替换为你的应用 ID
    appId: 'your-app-id-from-logto-console',

    // 资源标识符(可选)
    resources: [
      'https://your-api-resource.com'
    ],

    // 回调 URL(自动配置)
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

### 步骤 5: 配置 Logto 连接器(可选)

在 Logto 控制台中,配置你需要的登录方式:

- **邮箱/密码** - 传统登录方式
- **手机号/验证码** - 短信验证登录
- **社交登录** - Google, GitHub, Facebook 等
- **企业 SSO** - SAML, LDAP 等

### 步骤 6: 启动应用

```bash
npm run dev
```

### 步骤 7: 测试登录流程

1. 访问 `http://localhost:5173`
2. 会自动跳转到登录页面
3. 再自动跳转到 Logto 登录页面
4. 在 Logto 页面完成登录
5. 登录成功后跳转回 `/callback`
6. 最后跳转到 `/dashboard`

## 🔧 开发环境配置

### 使用环境变量(推荐)

创建 `.env` 文件:

```env
# Logto 配置
VITE_LOGTO_ENDPOINT=https://your-logto-endpoint.logto.app
VITE_LOGTO_APP_ID=your-app-id
VITE_LOGTO_RESOURCES=https://your-api-resource.com
```

更新 `src/config/auth-config.ts`:

```typescript
logto: {
  endpoint: import.meta.env.VITE_LOGTO_ENDPOINT || 'https://your-logto-endpoint.logto.app',
  appId: import.meta.env.VITE_LOGTO_APP_ID || 'your-app-id',
  resources: import.meta.env.VITE_LOGTO_RESOURCES?.split(',') || [],
  // ...
}
```

## 🎯 工作原理

### 登录流程

```
1. 用户访问 /login
   ↓
2. LoginPage 检测到 Logto 模式
   ↓
3. 自动调用 signIn()
   ↓
4. 跳转到 Logto 登录页面
   ↓
5. 用户在 Logto 完成登录
   ↓
6. 重定向到 /callback
   ↓
7. CallbackPage 处理认证信息
   ↓
8. 跳转到 /dashboard
```

### 认证状态管理

- **Logto SDK** - 管理认证流程和 token
- **AuthContext** - 统一认证状态管理
- **LocalStorage** - 持久化用户信息和 token

### 用户信息获取

```typescript
// 从 Logto 获取用户信息
const userInfo = await fetchUserInfo();

// 用户信息包含:
{
  sub: 'user-id',
  username: 'username',
  email: 'user@example.com',
  name: 'Display Name',
  picture: 'https://avatar-url',
  custom_data: { ... },
  // ...其他字段
}
```

## 🐛 常见问题

### Q1: 登录后没有跳转回来?

**A:** 检查以下几点:

1. Logto 控制台是否正确配置了回调 URL
2. 回调 URL 格式是否正确: `http://localhost:5173/callback`
3. 是否有防火墙阻止重定向

### Q2: 提示 "Invalid redirect_uri"?

**A:** 确保:

1. 回调 URL 在 Logto 控制台中已配置
2. URL 协议(http/https)正确
3. 端口号正确(默认 5173)

### Q3: 用户信息获取失败?

**A:** 检查:

1. Logto scopes 配置是否包含需要的权限
2. 用户是否授权了相应权限
3. 查看浏览器控制台的错误信息

### Q4: 如何切换回 Mock 登录?

**A:** 运行命令:

```bash
npm run auth:mock
```

然后重启开发服务器:

```bash
npm run dev
```

## 📚 相关文件

```
src/
├── config/
│   └── auth-config.ts           # 认证配置 ⭐
├── contexts/
│   └── AuthContext.tsx          # 认证上下文
├── hooks/
│   ├── useAuth.ts               # 认证 Hook
│   └── useLogtoAuth.ts          # Logto 认证 Hook
├── pages/
│   ├── LoginPage.tsx            # 登录页面
│   └── CallbackPage.tsx         # Logto 回调页面 ⭐
└── router/
    └── index.tsx                # 路由配置
```

## 🔐 安全建议

1. **不要提交敏感信息到 Git**
   - 使用 `.env` 文件存储配置
   - 将 `.env` 添加到 `.gitignore`

2. **使用环境变量**
   - 不同环境使用不同的 App ID
   - 生产环境使用 HTTPS

3. **定期更新依赖**
   ```bash
   npm update @logto/react
   ```

4. **启用 HTTPS** (生产环境)
   - 配置 SSL 证书
   - 更新 Logto 回调 URL

## 🚀 生产环境部署

1. **更新 Logto 配置**
   - 添加生产环境回调 URL
   - 创建生产环境 App ID

2. **配置环境变量**
   ```env
   # .env.production
   VITE_LOGTO_ENDPOINT=https://your-logto-endpoint.logto.app
   VITE_LOGTO_APP_ID=production-app-id
   ```

3. **构建应用**
   ```bash
   npm run build
   ```

4. **部署到服务器**
   - 部署 `dist` 目录
   - 配置 nginx/Apache
   - 启用 HTTPS

## 📖 参考资源

- [Logto 官方文档](https://docs.logto.io/)
- [@logto/react SDK](https://github.com/logto-io/rust)
- [Logto Console](https://console.logto.io/)

## ✨ 总结

现在你的项目已经完全支持 Logto 登录!只需要:

1. 在 Logto 创建应用
2. 更新配置文件中的 `endpoint` 和 `appId`
3. 启动应用测试

如果遇到问题,可以随时切换回 Mock 登录进行调试:

```bash
npm run auth:mock
```

祝使用愉快! 🎉
