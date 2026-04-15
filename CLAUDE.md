# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

这是一个基于 React + TypeScript + Vite 的企业级前端项目，具有可配置的认证系统和模块化架构。项目支持在 Mock 登录和 Logto 登录之间灵活切换，适用于从开发到生产的完整流程。

## 核心架构

### 认证系统架构

项目的认证系统采用适配器模式，支持两种认证方式的统一接口：

- **统一认证接口**: `src/contexts/AuthContext.tsx` 提供统一的认证 API（`login`、`logout`、`user`、`isAuthenticated`）
- **认证适配器**: `src/hooks/useLogtoAuth.ts` (Logto) 和 `src/contexts/AuthContext.tsx` (Mock) 实现具体的认证逻辑
- **配置驱动**: `src/config/auth-config.ts` 中的 `type` 字段控制认证方式
- **快速切换**: 使用 `npm run auth:mock` 或 `npm run auth:logto` 切换认证方式

**关键设计**:
- 认证逻辑与业务代码完全分离，切换认证方式不影响业务代码
- Logto 模式需要 `@logto/react` 依赖，Mock 模式无需外部依赖
- 所有认证状态通过 React Context 统一管理

### 权限系统架构

权限系统基于 RBAC (Role-Based Access Control) 模型：

- **路由守卫**: `src/components/AuthGuard.tsx` 在路由层面进行权限检查
- **权限 Hook**: `src/hooks/usePermission.ts` 提供权限检查逻辑
- **权限级别**: 
  - `requireAuth`: 基础认证检查
  - `requireAdmin`: 管理员权限
  - `requireOrgAdmin`: 组织管理员权限
  - `requiredPermissions`: 细粒度权限控制

**使用示例**:
```typescript
<AuthGuard requireAuth requireOrgAdmin>
  <ModelSettingPage />
</AuthGuard>
```

### API 请求架构

项目使用 Axios 封装的统一请求层：

- **请求实例**: `src/utils/request.ts` 导出的 `request` 实例
- **拦截器**: 自动添加 token、处理错误、统一响应格式
- **API 配置**: `src/config/api-config.ts` 管理基础 URL 和超时设置
- **服务层**: `src/services/` 目录下的文件封装具体 API 调用

**关键特性**:
- 自动从 localStorage 读取 token 并添加到请求头
- 统一的错误处理和用户提示
- GET 请求自动添加时间戳防止缓存

### 路由架构

项目使用 React Router v7 的路由配置：

- **路由配置**: `src/router/index.tsx` 集中管理所有路由
- **懒加载**: 所有页面组件使用 `lazy()` 动态导入
- **嵌套路由**: 使用 `MainLayout` 作为父路由，子路由继承布局
- **特殊路由**:
  - `/callback`: Logto 认证回调路由
  - `/403`: 权限不足页面
  - `/404`: 页面不存在页面

## 常用开发命令

### 基础开发
```bash
# 启动开发服务器 (端口 9222)
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 类型检查
npm run type-check
```

### 代码质量
```bash
# 代码检查
npm run lint

# 自动修复代码问题
npm run lint:fix

# 代码格式化
npm run format

# 检查代码格式
npm run format:check
```

### 认证系统切换
```bash
# 切换到 Mock 登录
npm run auth:mock

# 切换到 Logto 登录
npm run auth:logto

# 查看当前认证配置
npm run auth:status
```

## 重要配置文件

### 认证配置
- `src/config/auth-config.ts`: 控制认证类型和参数
- `src/config/logto-config.ts`: Logto 专用配置（从 `window.APP_CONFIG` 读取）

### API 配置
- `src/config/api-config.ts`: API 基础 URL 和超时设置

### 构建配置
- `vite.config.ts`: Vite 构建配置，包括：
  - 路径别名 (`@` 指向 `src`)
  - 开发服务器端口 (9222)
  - 代码分割策略
  - Less 变量覆盖

### 主题配置
- `src/utils/theme.ts`: Ant Design 主题配置
- 项目使用自定义主题色系统（主色 `#273c2c`）

## 项目结构说明

### 核心目录
- `src/contexts/`: React Context 定义，主要是 `AuthContext`
- `src/hooks/`: 自定义 Hooks，包括认证和权限相关 Hooks
- `src/components/`: 可复用组件，包括 `AuthGuard` 和 UI 组件
- `src/layouts/`: 布局组件 (`MainLayout`, `Header`)
- `src/pages/`: 页面组件，按功能模块组织
- `src/services/`: API 服务层
- `src/utils/`: 工具函数和配置
- `src/router/`: 路由配置

### 页面模块
- `dashboard/`: 仪表盘
- `analysis/`: 数据分析（包含图表导出功能）
- `system-manage/`: 系统管理（需要组织管理员权限）
- `user-setting/`: 用户设置
- `knowledge/`: 知识库管理

## 特殊注意事项

### Logto 集成注意事项
1. **配置文件**: Logto 配置必须从 `window.APP_CONFIG.logto` 读取
2. **回调路由**: 必须配置 `/callback` 路由用于认证回调
3. **Provider**: 需要在应用根部包裹 `LogtoProvider`
4. **环境变量**: 使用 `.env` 文件配置 Logto 参数

### 权限检查注意事项
1. **路由守卫**: 使用 `AuthGuard` 组件包裹需要权限的路由
2. **权限 Hook**: `usePermission` 提供运行时权限检查
3. **权限粒度**: 支持角色级别和功能级别的权限控制

### API 请求注意事项
1. **Token 管理**: Token 存储在 `localStorage.getItem('token')`
2. **错误处理**: 响应拦截器会统一处理 HTTP 错误状态码
3. **请求方法**: 优先使用封装的 `get`、`post`、`put`、`del` 方法

### 开发环境注意事项
1. **HTTPS**: 开发环境使用 `@vitejs/plugin-basic-ssl` 自动配置 HTTPS
2. **端口**: 开发服务器默认使用 9222 端口
3. **热更新**: Vite 提供 HMR 支持

### 构建和部署
1. **环境变量**: 生产环境使用 `.env.production` 配置
2. **代码分割**: Vite 配置了 vendor 分包策略
3. **资源优化**: 构建时会自动压缩代码并移除 console

## 故障排除

### 认证相关问题
- **登录后跳转失败**: 检查 Logto 控制台的回调 URL 配置
- **用户信息获取失败**: 确认 scopes 配置包含所需权限
- **Token 无效**: 检查 token 存储和刷新机制

### 开发环境问题
- **端口被占用**: 修改 `vite.config.ts` 中的 `server.port`
- **热更新失败**: 重启开发服务器
- **类型错误**: 运行 `npm run type-check` 检查类型

### 构建问题
- **构建失败**: 检查 TypeScript 类型和 ESLint 错误
- **资源加载失败**: 确认 `public/` 目录下的资源文件

## 相关文档

项目包含详细的认证系统文档：
- `docs/AUTH_CONFIG_GUIDE.md`: 详细配置指南
- `docs/AUTH_COMPARISON.md`: 认证方式对比
- `docs/QUICKSTART_AUTH.md`: 快速开始指南
- `docs/LOGTO_SETUP_GUIDE.md`: Logto 配置步骤
- `.claude/skills/logto-integration.md`: Logto 集成 skill（踩坑记录）