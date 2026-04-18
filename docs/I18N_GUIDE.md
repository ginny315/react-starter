# 国际化 (i18n) 使用指南

## 概述

项目已集成 `i18next` 国际化解决方案，支持中英文语言切换。

## 功能特性

- ✅ 支持中英文双语
- ✅ 自动语言检测
- ✅ 语言偏好本地存储
- ✅ 与 Ant Design 语言包同步
- ✅ TypeScript 类型支持
- ✅ 命名空间支持

## 快速开始

### 1. 基础使用

在任何组件中使用翻译：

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

### 2. 带参数的翻译

在语言资源中使用插值：

```json
{
  "validation": {
    "minLength": "长度不能少于 {{min}} 个字符"
  }
}
```

使用时传递参数：

```tsx
const { t } = useTranslate();
const message = t('validation.minLength', { min: 6 });
```

### 3. 命名空间

如果项目有多个翻译文件，可以使用命名空间：

```tsx
// 使用特定命名空间
const { t } = useTranslate('auth');
const title = t('loginTitle'); // 从 auth.json 中获取
```

### 4. 切换语言

#### 在组件中切换

```tsx
import { useTranslate } from '@/hooks/common-hooks';

function LanguageSwitcher() {
  const { changeLanguage, currentLanguage } = useTranslate();

  const handleSwitch = () => {
    changeLanguage('en-US');
  };

  return (
    <button onClick={handleSwitch}>
      当前语言: {currentLanguage}
    </button>
  );
}
```

#### 使用语言切换器组件

```tsx
import LanguageSwitcher from '@/components/language-switcher';

function Header() {
  return (
    <div>
      <LanguageSwitcher size="small" />
    </div>
  );
}
```

## 添加新的翻译

### 1. 添加新的翻译键

在对应的语言文件中添加翻译：

```bash
src/i18n/locales/zh-CN/common.json
src/i18n/locales/en-US/common.json
```

### 2. 支持新的语言

#### 添加语言包

1. 创建新的语言文件：
```bash
src/i18n/locales/ja-JP/common.json
```

2. 在 `src/i18n/config.ts` 中注册：
```typescript
import jaJP from './locales/ja-JP/common.json';

export const SUPPORTED_LANGUAGES = {
  'zh-CN': { name: '简体中文', flag: '🇨🇳' },
  'en-US': { name: 'English', flag: '🇺🇸' },
  'ja-JP': { name: '日本語', flag: '🇯🇵' }, // 新增
} as const;

i18n.init({
  resources: {
    'zh-CN': { translation: zhCN },
    'en-US': { translation: enUS },
    'ja-JP': { translation: jaJP }, // 新增
  },
  // ...
});
```

## 最佳实践

### 1. 翻译键命名规范

- 使用点分隔的命名空间：`namespace.key`
- 使用驼峰命名法：`loginPage.userName`
- 按功能模块组织：`dashboard.statistics`

### 2. 复数形式处理

```json
{
  "items": {
    "zero": "没有项目",
    "one": "1 个项目",
    "other": "{{count}} 个项目"
  }
}
```

### 3. 日期和时间格式化

```tsx
import { useTranslate } from '@/hooks/common-hooks';
import dayjs from 'dayjs';

function MyComponent() {
  const { i18n } = useTranslate();
  
  // 根据当前语言格式化日期
  const formattedDate = dayjs().locale(i18n.language).format('LL');
  
  return <div>{formattedDate}</div>;
}
```

### 4. 数字格式化

```tsx
import { useTranslate } from '@/hooks/common-hooks';

function Price({ amount }: { amount: number }) {
  const { i18n } = useTranslate();
  
  const formatted = new Intl.NumberFormat(i18n.language, {
    style: 'currency',
    currency: 'CNY',
  }).format(amount);
  
  return <div>{formatted}</div>;
}
```

## 常见问题

### Q: 如何获取当前语言？

```tsx
const { currentLanguage } = useTranslate();
console.log(currentLanguage); // 'zh-CN' 或 'en-US'
```

### Q: 翻译不生效？

检查以下几点：
1. 确认翻译键在语言文件中存在
2. 确认语言文件已正确导入
3. 检查是否有拼写错误
4. 查看浏览器控制台的错误信息

### Q: 如何处理默认语言？

i18next 会自动使用 `DEFAULT_LANGUAGE`（默认 `zh-CN`）作为回退语言。

### Q: 性能优化建议？

1. 使用懒加载加载语言包
2. 避免在循环中调用 `t()` 函数
3. 对静态文本进行预翻译

## 相关文档

- [i18next 官方文档](https://www.i18next.com/)
- [react-i18next 文档](https://react.i18next.com/)
- [Ant Design 国际化](https://ant.design/components/locale/)

## 文件结构

```
src/
├── i18n/
│   ├── index.ts                 # 导出入口
│   ├── config.ts               # i18n 配置
│   └── locales/
│       ├── zh-CN/
│       │   └── common.json     # 中文翻译
│       └── en-US/
│           └── common.json     # 英文翻译
├── hooks/
│   └── common-hooks.ts        # useTranslate hook
└── components/
    └── language-switcher/      # 语言切换器组件
        ├── index.tsx
        └── LanguageSwitcher.css
```

## 更新日志

- 2025-04-17: 初始版本，支持中英文双语
- 添加自动语言检测功能
- 集成 Ant Design 语言包同步