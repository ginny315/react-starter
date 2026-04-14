# 登录方式对比

## Mock 登录 vs Logto 登录

### 功能对比

| 功能 | Mock 登录 | Logto 登录 |
|------|----------|-----------|
| **设置难度** | ⭐ 极简单 | ⭐⭐⭐ 需要配置 |
| **适用场景** | 开发、测试、演示 | 生产环境 |
| **第三方依赖** | 无 | @logto/react |
| **服务器要求** | 无 | 需要 Logto 服务器 |
| **用户管理** | 硬编码在配置中 | Logto 控制台管理 |
| **安全性** | 低（仅用于开发） | 高（企业级） |
| **功能特性** | 基础登录 | 完整的认证授权 |
| **多因素认证** | 不支持 | 支持 |
| **社交登录** | 不支持 | 支持（Google、GitHub等） |
| **组织管理** | 不支持 | 支持 |
| **Token 管理** | 简单的 Token | JWT + Refresh Token |
| **费用** | 免费 | 免费版有限制 |

---

## 快速决策指南

### 选择 Mock 登录，如果你：

- ✅ 正在开发新项目
- ✅ 需要快速演示功能
- ✅ 不需要复杂的用户管理
- ✅ 团队规模较小
- ✅ 不关心企业级安全

**配置时间**: 1 分钟
**代码修改**: 仅需修改配置文件

---

### 选择 Logto 登录，如果你：

- ✅ 部署到生产环境
- ✅ 需要管理大量用户
- ✅ 需要企业级安全性
- ✅ 需要社交登录功能
- ✅ 需要组织管理
- ✅ 需要多因素认证
- ✅ 需要细粒度的权限控制

**配置时间**: 15-30 分钟
**需要**: Logto 服务器（可以使用 Logto Cloud）

---

## 配置对比示例

### Mock 登录配置

```typescript
// src/config/auth-config.ts
export const DEFAULT_AUTH_CONFIG: AuthConfig = {
  type: AuthType.MOCK,  // ← 修改这里

  mock: {
    users: [
      { username: 'admin', password: '123456', id: '1', role: 'admin' },
      { username: 'user', password: '123456', id: '2', role: 'user' },
    ],
  },
};
```

**优点**:
- 配置简单，一行代码即可
- 无需额外的服务器
- 立即可用

**缺点**:
- 不适合生产环境
- 用户信息硬编码
- 安全性低

---

### Logto 登录配置

```typescript
// src/config/auth-config.ts
export const DEFAULT_AUTH_CONFIG: AuthConfig = {
  type: AuthType.LOGTO,  // ← 修改这里

  logto: {
    endpoint: 'https://your-logto-endpoint.com',  // ← 配置 Logto 服务器
    appId: 'your-app-id',                          // ← 配置应用 ID
    resources: ['https://your-api.com'],
    callbackUrl: `${window.location.origin}/callback`,
    scopes: ['openid', 'profile', 'email', 'organizations', 'roles'],
  },
};
```

**优点**:
- 企业级安全性
- 完整的用户管理
- 支持多种登录方式
- 支持组织和权限管理

**缺点**:
- 需要配置 Logto 服务器
- 需要额外的依赖包
- 配置相对复杂

---

## 切换场景

### 开发阶段 → 生产部署

```
开发: Mock 登录 → 快速开发，无需配置
   ↓
测试: Mock 登录 → 测试功能
   ↓
预发布: Logto 登录 → 测试认证流程
   ↓
生产: Logto 登录 → 正式环境
```

### 项目初期 → 成长期

```
初期: Mock 登录 → 小团队，快速迭代
   ↓
发展: Logto 登录 → 用户增长，需要管理
   ↓
成熟: Logto 登录 → 企业级功能
```

---

## 实际案例

### 案例 1: 小型团队内部工具

**选择**: Mock 登录

**理由**:
- 用户固定（团队成员）
- 内部网络使用
- 快速上线
- 简单维护

---

### 案例 2: SaaS 产品

**选择**: Logto 登录

**理由**:
- 面向外部用户
- 需要用户自助注册
- 需要社交登录（Google、GitHub）
- 需要组织管理功能
- 需要细粒度的权限控制

---

### 案例 3: 企业内部系统

**选择**: Logto 登录

**理由**:
- 企业级安全要求
- 需要和企业目录集成（LDAP、SAML）
- 需要多因素认证
- 需要审计日志
- 需要单点登录（SSO）

---

## 配置检查清单

### Mock 登录检查清单

- [ ] 已配置用户列表
- [ ] 测试登录功能
- [ ] 验证用户角色
- [ ] 测试登出功能

### Logto 登录检查清单

- [ ] 已安装 @logto/react
- [ ] 已创建 Logto 应用
- [ ] 已配置 endpoint 和 appId
- [ ] 已添加回调页面
- [ ] 已在 Logto 控制台配置回调 URL
- [ ] 已测试登录流程
- [ ] 已测试用户信息获取
- [ ] 已测试登出功能

---

## 故障排除

### Mock 登录问题

**问题**: 无法登录
- 检查用户名和密码是否正确
- 检查配置文件中的用户列表

**问题**: 角色权限不对
- 检查用户配置中的 role 字段
- 检查权限检查逻辑

---

### Logto 登录问题

**问题**: 登录后无法回调
- 检查回调 URL 配置
- 检查 Logto 控制台的白名单设置
- 检查路由配置

**问题**: 获取不到用户信息
- 检查 scopes 配置
- 检查网络请求
- 查看 Console 错误信息

**问题**: Token 无效
- 检查 Token 过期时间
- 实现 Token 刷新机制
- 检查 API 资源配置

---

## 相关链接

- [Logto 官方文档](https://docs.logto.io/)
- [Logto React SDK](https://docs.logto.io/sdk/react/)
- [项目配置指南](AUTH_CONFIG_GUIDE.md)
- [登录功能文档](LOGIN_FEATURE.md)

---

## 总结

| 登录方式 | 推荐指数 | 适用阶段 | 配置难度 |
|---------|---------|---------|---------|
| Mock 登录 | ⭐⭐⭐⭐⭐ | 开发、测试 | ⭐ 极简单 |
| Logto 登录 | ⭐⭐⭐⭐⭐ | 生产环境 | ⭐⭐⭐ 需配置 |

**建议**:
- 项目初期使用 Mock 登录快速开发
- 准备上线时切换到 Logto 登录
- 通过简单的配置即可完成切换

选择适合你项目阶段的登录方式，享受灵活的认证系统！