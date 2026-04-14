# 登录系统快速切换指南

## 一键切换登录方式

### 方式一：使用脚本切换（推荐）

```bash
# 切换到 Mock 登录
node scripts/switch-auth.js mock

# 切换到 Logto 登录
node scripts/switch-auth.js logto

# 查看当前配置
node scripts/switch-auth.js status
```

### 方式二：手动切换

1. 打开 `src/config/auth-config.ts`
2. 找到 `type: AuthType.xxx` 这一行
3. 修改为：
   - `type: AuthType.MOCK` - 使用 Mock 登录
   - `type: AuthType.LOGTO` - 使用 Logto 登录
4. 重启开发服务器

---

## 快速对比

### Mock 登录

```typescript
// src/config/auth-config.ts
export const DEFAULT_AUTH_CONFIG: AuthConfig = {
  type: AuthType.MOCK,  // ← 一行配置完成
  // ...
};
```

- ⚡ **1 分钟配置**
- 🎯 **开箱即用**
- 🔒 **适用开发/测试**

**演示账户**:
- 管理员: `admin` / `123456`
- 普通用户: `user` / `123456`

---

### Logto 登录

```typescript
// src/config/auth-config.ts
export const DEFAULT_AUTH_CONFIG: AuthConfig = {
  type: AuthType.LOGTO,  // ← 一行切换
  logto: {
    endpoint: 'https://your-logto-endpoint.com',
    appId: 'your-app-id',
    // ...
  },
};
```

- 🔐 **企业级安全**
- 👥 **用户管理**
- 🌐 **社交登录**

**配置步骤**:
1. 安装依赖: `npm install @logto/react`
2. 配置 Logto 参数
3. 添加回调页面

---

## 常见使用场景

### 场景 1: 快速开始

```bash
# 当前配置: Mock 登录（默认）
npm run dev

# 访问登录页面
open http://localhost:5173/login

# 使用演示账户登录
用户名: admin
密码: 123456
```

### 场景 2: 切换到 Logto

```bash
# 1. 切换配置
node scripts/switch-auth.js logto

# 2. 安装 Logto SDK
npm install @logto/react

# 3. 配置 Logto（编辑 src/config/auth-config.ts）
#    - endpoint: 你的 Logto 服务器地址
#    - appId: 你的应用 ID

# 4. 重启开发服务器
npm run dev
```

### 场景 3: 项目演示

```bash
# 使用 Mock 登录，无需配置
node scripts/switch-auth.js mock

# 准备演示数据
# 编辑 src/config/auth-config.ts 中的 users 数组

# 启动应用
npm run dev
```

---

## 配置检查清单

### Mock 登录 ✅

- [x] 配置文件已设置 `type: AuthType.MOCK`
- [x] 演示账户可用
- [x] 登录功能正常
- [x] 权限检查正常

### Logto 登录 🔄

- [ ] 安装 `@logto/react`
- [ ] 配置 Logto 服务器地址
- [ ] 配置应用 ID
- [ ] 添加回调页面
- [ ] 在 Logto 控制台配置回调 URL
- [ ] 测试登录流程

---

## 故障排除

### 切换后无法登录

**问题**: 修改配置后仍然无法登录

**解决**:
```bash
# 1. 检查当前配置
node scripts/switch-auth.js status

# 2. 确认配置文件已更新
cat src/config/auth-config.ts | grep "type: AuthType"

# 3. 重启开发服务器
npm run dev

# 4. 清除浏览器缓存
# 打开浏览器开发者工具 → Application → Clear Storage
```

### Logto 登录回调失败

**问题**: 登录后无法回调到应用

**解决**:
1. 检查回调 URL 配置
2. 确认 Logto 控制台已添加回调 URL 到白名单
3. 检查路由配置中是否有 `/callback` 路径

---

## 相关文档

- [📖 详细配置指南](AUTH_CONFIG_GUIDE.md) - 完整的配置说明
- [🔍 登录方式对比](AUTH_COMPARISON.md) - 详细的对比分析
- [✨ 登录功能文档](LOGIN_FEATURE.md) - 功能特性说明

---

## 帮助命令

```bash
# 查看所有可用命令
node scripts/switch-auth.js help

# 查看当前配置状态
node scripts/switch-auth.js status
```

---

## 快速链接

- [Logto 官网](https://logto.io/)
- [Logto 文档](https://docs.logto.io/)
- [Logto React SDK](https://docs.logto.io/sdk/react/)
- [项目 GitHub](https://github.com/your-project)

---

## 总结

| 任务 | 命令 |
|------|------|
| 切换到 Mock | `node scripts/switch-auth.js mock` |
| 切换到 Logto | `node scripts/switch-auth.js logto` |
| 查看配置 | `node scripts/switch-auth.js status` |
| 查看帮助 | `node scripts/switch-auth.js help` |

**选择建议**:
- 🎯 **快速开发**: 使用 Mock 登录
- 🔐 **生产环境**: 使用 Logto 登录
- 🔄 **灵活切换**: 通过配置文件一键切换

享受灵活的登录系统！🎉
