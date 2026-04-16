# 莫兰迪主题快速使用指南

## 快速开始

### 1. 主题已自动应用

主题配置在 `main.tsx` 中自动加载：

```tsx
import './styles/morandi.css';
import './styles/components.css';
import { antdThemeConfig } from './utils/theme';

<ConfigProvider theme={antdThemeConfig}>
  <App />
</ConfigProvider>
```

### 2. 使用预定义组件

所有Ant Design组件已自动应用莫兰迪主题：

```tsx
import { Button, Input, Card } from 'antd';

// 直接使用，无需额外配置
<Button type="primary">按钮</Button>
<Input placeholder="输入框" />
<Card title="标题">内容</Card>
```

## 常用样式类

### 卡片样式
```tsx
<div className="morandi-card">内容</div>
<div className="morandi-card stat-card stat-card-blue">统计卡片</div>
```

### 按钮样式
```tsx
<button className="morandi-btn morandi-btn-primary">主要按钮</button>
<button className="morandi-btn morandi-btn-secondary">次要按钮</button>
<button className="morandi-btn morandi-btn-outline">轮廓按钮</button>
```

### 标签样式
```tsx
<span className="morandi-tag morandi-tag-blue">标签</span>
<span className="morandi-tag morandi-tag-green">标签</span>
<span className="morandi-tag morandi-tag-pink">标签</span>
```

## CSS变量速查

### 颜色
```css
/* 主色 */
var(--color-primary)              /* #7B9FA3 */
var(--color-primary-hover)        /* #6B8F93 */
var(--color-primary-bg)           /* #E8F0F1 */

/* 文本 */
var(--color-text-primary)         /* #4A4A4A */
var(--color-text-secondary)       /* #6B6B6B */
var(--color-text-tertiary)        /* #8B8B8B */

/* 背景 */
var(--color-bg-primary)           /* #FFFFFF */
var(--color-bg-secondary)         /* #F8F7F5 */
var(--color-bg-layout)            /* #F5F3F0 */

/* 边框 */
var(--color-border)               /* #D9D9D9 */
var(--color-border-light)         /* #E8E8E8 */
```

### 间距
```css
var(--spacing-xs)                 /* 4px */
var(--spacing-sm)                 /* 8px */
var(--spacing-md)                 /* 16px */
var(--spacing-lg)                 /* 24px */
var(--spacing-xl)                 /* 32px */
```

### 圆角
```css
var(--radius-sm)                  /* 4px */
var(--radius-md)                  /* 8px */
var(--radius-lg)                  /* 12px */
var(--radius-xl)                  /* 16px */
```

## TypeScript类型

### 颜色常量
```typescript
import { COLORS, SPACING, RADIUS } from '@/utils/theme';

// 使用颜色
COLORS.primary          // '#7B9FA3'
COLORS.morandiBlue      // '#7B9FA3'
COLORS.morandiGreen     // '#8FA39A'

// 使用间距
SPACING.md              // '16px'
SPACING.lg              // '24px'

// 使用圆角
RADIUS.md               // '8px'
RADIUS.lg               // '12px'
```

## 内联样式示例

```tsx
import { COLORS, SPACING, RADIUS } from '@/utils/theme';

<div style={{
  padding: SPACING.lg,
  borderRadius: RADIUS.lg,
  background: COLORS.morandiBlue,
  color: 'white'
}}>
  内容
</div>
```

## 常见场景

### 1. 创建卡片
```tsx
<Card className="morandi-card">
  <div style={{ padding: SPACING.md }}>
    <h3 style={{ color: COLORS.textPrimary }}>标题</h3>
    <p style={{ color: COLORS.textSecondary }}>内容</p>
  </div>
</Card>
```

### 2. 创建按钮
```tsx
<Button
  type="primary"
  style={{
    background: COLORS.morandiBlue,
    borderColor: COLORS.morandiBlue
  }}
>
  自定义按钮
</Button>
```

### 3. 创建标签
```tsx
<Tag style={{
  background: COLORS.primaryBg,
  color: COLORS.primary
}}>
  标签
</Tag>
```

### 4. 创建进度条
```tsx
<Progress
  percent={75}
  strokeColor={COLORS.morandiBlue}
  showInfo={false}
/>
```

## 组件属性覆盖

### 按钮颜色
```tsx
<Button
  type="primary"
  style={{
    background: COLORS.morandiGreen,
    borderColor: COLORS.morandiGreen
  }}
>
  绿色按钮
</Button>
```

### 输入框样式
```tsx
<Input
  style={{
    borderRadius: RADIUS.lg,
    borderColor: COLORS.morandiBlue
  }}
/>
```

### 卡片样式
```tsx
<Card
  style={{
    borderRadius: RADIUS.lg,
    borderColor: COLORS.borderLight
  }}
>
  内容
</Card>
```

## 自定义组件样式

### 方法1：使用CSS变量
```css
.custom-component {
  background: var(--color-bg-primary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--spacing-md);
}
```

### 方法2：使用TypeScript常量
```tsx
const styles = {
  container: {
    background: COLORS.bgPrimary,
    border: `1px solid ${COLORS.border}`,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
  }
};

<div style={styles.container}>内容</div>
```

## 响应式工具

### CSS媒体查询
```css
@media (max-width: 768px) {
  .component {
    padding: var(--spacing-sm);
  }
}
```

### TypeScript响应式
```tsx
const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

<div style={{
  padding: isMobile ? SPACING.sm : SPACING.lg
}}>
  内容
</div>
```

## 调试技巧

### 1. 查看当前主题变量
```css
/* 在浏览器控制台 */
getComputedStyle(document.documentElement)
  .getPropertyValue('--color-primary')
```

### 2. 测试不同颜色
```tsx
<div style={{
  background: [
    COLORS.morandiBlue,
    COLORS.morandiGreen,
    COLORS.morandiPink,
    COLORS.morandiLavender
  ][index]
}}>
  测试色块
</div>
```

### 3. 验证对比度
```typescript
// 检查文本和背景对比度
const getContrastRatio = (fg: string, bg: string) => {
  // 实现对比度计算
  return ratio;
};
```

## 常见问题

### Q: 如何修改主题色？
A: 修改 `src/utils/theme.ts` 中的 `COLORS.primary`

### Q: 如何自定义组件样式？
A: 使用CSS变量或导入TypeScript常量

### Q: 暗色模式支持吗？
A: 暂不支持，但可以扩展CSS变量

### Q: 如何禁用某个样式？
A: 使用 `!important` 或更高优先级选择器

## 更多资源

- [完整主题文档](./MORANDI_THEME.md)
- [Ant Design主题定制](https://ant.design/docs/react/customize-theme)
- [CSS变量参考](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
