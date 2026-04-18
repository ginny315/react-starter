# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-plugin-react-swc) uses [SWC](https://swc.rs/)

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

---

## 🔐 可配置登录系统

本项目支持两种登录方式，可通过配置文件灵活切换：

### 登录方式

#### 1. Mock 登录（默认）
- **适用场景**: 开发、测试、演示
- **配置难度**: ⭐ 极简单
- **特点**: 开箱即用，无需第三方服务

**演示账户**:
- 管理员: `admin` / `123456`
- 普通用户: `user` / `123456`

#### 2. Logto 登录
- **适用场景**: 生产环境
- **配置难度**: ⭐⭐⭐ 需配置
- **特点**: 企业级安全、用户管理、社交登录

### 快速切换

```bash
# 切换到 Mock 登录
npm run auth:mock

# 切换到 Logto 登录
npm run auth:logto

# 查看当前配置
npm run auth:status
```

### 配置文件

编辑 `src/config/auth-config.ts`:

```typescript
export const DEFAULT_AUTH_CONFIG: AuthConfig = {
  type: AuthType.MOCK,  // ← 修改这里：MOCK 或 LOGTO
  // ...
};
```

### 详细文档

- **[AUTH_CONFIG_GUIDE.md](AUTH_CONFIG_GUIDE.md)** - 详细配置指南
- **[AUTH_COMPARISON.md](AUTH_COMPARISON.md)** - 登录方式对比
- **[QUICKSTART_AUTH.md](QUICKSTART_AUTH.md)** - 快速开始指南

---

## 🌍 国际化 (i18n)

项目内置完整的国际化解决方案，支持中英文双语切换：

### 快速使用

```tsx
import { useTranslate } from '@/hooks/common-hooks';

function MyComponent() {
  const { t } = useTranslate();

  return (
    <div>
      <h1>{t('app.title')}</h1>
      <p>{t('common.loading')}</p>
    </div>
  );
}
```

### 语言切换

#### 使用语言切换器组件

```tsx
import LanguageSwitcher from '@/components/language-switcher';

<LanguageSwitcher />
```

#### 编程式切换

```tsx
const { changeLanguage } = useTranslate();
await changeLanguage('en-US');
```

### 支持的语言

- 🇨🇳 简体中文 (zh-CN)
- 🇺🇸 English (en-US)

### 详细文档

查看完整的国际化使用指南：[I18N_GUIDE.md](I18N_GUIDE.md)

---

## 🎨 主题色系统

项目应用了优雅的主题色配置：

- **Evergreen** (`#273c2c`) - 主色调
- **Dim Grey** (`#626868`) - 文本色
- **Rosy Granite** (`#939196`) - 次要信息
- **Thistle** (`#d3c1d2`) - 边框色
- **Lavender Veil** (`#ffe2fe`) - 背景色

详细配置请查看: [THEME.md](THEME.md)

---

## 📁 项目结构

```
src/
├── components/          # 可复用组件
│   └── AuthGuard.tsx   # 路由守卫组件
├── config/             # 配置文件
│   └── auth-config.ts  # 登录配置 ⭐
├── contexts/           # React Context
│   └── AuthContext.tsx # 认证上下文
├── hooks/              # 自定义 Hooks
│   ├── useAuth.ts      # 认证相关 Hooks
│   └── usePermission.ts # 权限管理
├── layouts/            # 布局组件
│   ├── Header.tsx      # 头部组件
│   └── MainLayout.tsx  # 主布局
├── pages/              # 页面组件
│   ├── DashboardPage.tsx  # 仪表盘
│   ├── LogPage.tsx       # 操作日志
│   ├── LoginPage.tsx     # 登录页
│   ├── ForbiddenPage.tsx # 403页面
│   └── NotFoundPage.tsx  # 404页面
├── router/             # 路由配置
│   └── index.tsx       # 路由定义
├── services/           # API 服务
│   ├── auth-service.ts  # 认证服务
│   └── auth-adapters.ts # 登录适配器
└── utils/              # 工具函数
    ├── api.ts          # API 配置
    └── theme.ts        # 主题配置
```

---

## 🔧 主要功能

- ✅ **可配置登录系统** - 支持 Mock/Logto 两种方式
- ✅ **权限管理系统** - 基于角色的权限控制
- ✅ **国际化支持** - 支持中英文双语切换
- ✅ **操作日志功能** - 完整的日志记录和查询
- ✅ **响应式设计** - 适配各种屏幕尺寸
- ✅ **主题色系统** - 统一的视觉风格
- ✅ **路由守卫** - 自动权限验证

---

## 📖 开发指南

### React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

### Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

---

## 📚 相关文档

### 登录配置
- [AUTH_CONFIG_GUIDE.md](AUTH_CONFIG_GUIDE.md) - 详细配置指南
- [AUTH_COMPARISON.md](AUTH_COMPARISON.md) - 登录方式对比
- [QUICKSTART_AUTH.md](QUICKSTART_AUTH.md) - 快速开始
- [CONFIGURABLE_LOGIN_SUMMARY.md](CONFIGURABLE_LOGIN_SUMMARY.md) - 功能总结

### 项目文档
- [THEME.md](THEME.md) - 主题色配置
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - 项目总结
- [LOGIN_FEATURE.md](LOGIN_FEATURE.md) - 登录功能说明

---

## 🚀 使用示例

### 本地开发

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 访问应用
# 浏览器打开 http://localhost:5173
```

### 切换登录方式

```bash
# 查看当前登录配置
npm run auth:status

# 切换到 Mock 登录（开发测试）
npm run auth:mock

# 切换到 Logto 登录（生产环境）
npm run auth:logto

# 重启应用
npm run dev
```

### 生产部署

```bash
# 1. 切换到 Logto 登录
npm run auth:logto

# 2. 安装 Logto SDK
npm install @logto/react

# 3. 配置 Logto 参数
# 编辑 src/config/auth-config.ts

# 4. 构建项目
npm run build

# 5. 部署 dist 目录
```

---

## 🛠️ 技术栈

- **React 18** - UI 框架
- **TypeScript** - 类型系统
- **Vite** - 构建工具
- **React Router** - 路由管理
- **Ant Design** - UI 组件库
- **TanStack Query** - 数据获取和缓存
- **Axios** - HTTP 客户端

---

## 📝 许可证

MIT

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

## 📧 联系方式

如有问题，请提交 Issue 或联系项目维护者。