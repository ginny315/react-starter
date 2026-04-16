# 莫兰迪配色主题完整文档

## 🎨 概述

本项目采用**莫兰迪配色方案**进行全面的UI重新设计，特点为低饱和度、柔和、优雅的视觉风格。

## 🎯 设计原则

### 色彩系统
- **低饱和度**：所有颜色都经过降饱和处理，避免视觉疲劳
- **柔和对比**：使用相近色值创建层次感，而非强烈对比
- **统一性**：全局统一的配色方案，确保视觉一致性

### 间距系统
基于8px网格系统：
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- xxl: 48px

### 圆角规范
- sm: 4px - 小元素（标签、徽章）
- md: 8px - 按钮、输入框
- lg: 12px - 卡片、模态框
- xl: 16px - 大型容器

## 🎨 配色方案

### 主色调
```css
--color-primary: #7B9FA3;        /* 莫兰迪蓝绿 */
--color-primary-hover: #6B8F93;
--color-primary-active: #5B7F83;
--color-primary-bg: #E8F0F1;
```

### 辅助色
```css
--color-secondary: #C4A484;      /* 莫兰迪粉米 */
--color-secondary-hover: #B49474;
--color-secondary-bg: #F5EDE6;
```

### 功能色
```css
--color-success: #8FA39A;        /* 莫兰迪绿 */
--color-success-bg: #E8EFE9;

--color-warning: #D4B99A;        /* 莫兰迪橙 */
--color-warning-bg: #F5F0E8;

--color-error: #B89A9A;          /* 莫兰迪红 */
--color-error-bg: #F0E8E8;

--color-info: #8B9DAD;           /* 莫兰迪蓝 */
--color-info-bg: #EBF0F5;
```

### 中性色
```css
--color-text-primary: #4A4A4A;   /* 主要文本 */
--color-text-secondary: #6B6B6B;  /* 次要文本 */
--color-text-tertiary: #8B8B8B;   /* 三级文本 */
--color-text-disabled: #BBBBBB;   /* 禁用文本 */

--color-border: #D9D9D9;
--color-border-light: #E8E8E8;
--color-divider: #E0E0E0;
```

### 背景色
```css
--color-bg-primary: #FFFFFF;
--color-bg-secondary: #F8F7F5;
--color-bg-tertiary: #F0EDE8;
--color-bg-layout: #F5F3F0;
```

## 📦 文件结构

### 主题配置
```
src/
├── theme/
│   └── morandi-theme.ts          # 莫兰迪主题配置
├── styles/
│   ├── morandi.css               # 全局莫兰迪样式
│   ├── components.css            # 组件样式
│   └── theme.css                 # 主题CSS变量
└── utils/
    └── theme.ts                  # 主题工具函数
```

### 组件样式
```
src/
├── layouts/
│   ├── Header.tsx                # 顶部栏组件
│   ├── Header.css                # 顶部栏样式
│   ├── MainLayout.tsx            # 主布局
│   └── MainLayout.module.css     # 主布局样式
└── pages/
    ├── DashboardPage.tsx         # 仪表盘页面
    ├── DashboardPage.css
    ├── task-management/
    │   └── TaskManagementPage.css
    ├── data-management/
    │   └── DataManagementPage.css
    └── chat/
        └── ChatPage.css
```

## 🎯 组件样式指南

### 按钮
```tsx
<Button type="primary">主要按钮</Button>
<Button>默认按钮</Button>
<Button type="dashed">虚线按钮</Button>
<Button type="link">链接按钮</Button>
```

### 输入框
```tsx
<Input placeholder="请输入内容" />
<TextArea rows={4} />
<Input.Password />
```

### 选择器
```tsx
<Select placeholder="请选择">
  <Option value="1">选项1</Option>
  <Option value="2">选项2</Option>
</Select>
```

### 表单
```tsx
<Form layout="vertical">
  <Form.Item label="用户名" name="username" rules={[{ required: true }]}>
    <Input />
  </Form.Item>
</Form>
```

### 卡片
```tsx
<Card title="卡片标题" className="morandi-card">
  {/* 卡片内容 */}
</Card>
```

### 模态框
```tsx
<Modal title="标题" open={visible} onOk={handleOk} onCancel={handleCancel}>
  {/* 模态框内容 */}
</Modal>
```

## 🎨 使用示例

### 1. 统计卡片
```tsx
<div className="morandi-card stat-card stat-card-blue">
  <div className="stat-content">
    <div className="stat-value">1,128</div>
    <div className="stat-label">总用户数</div>
    <div className="stat-trend up">
      <span>+12%</span>
      <span className="trend-label">较上周</span>
    </div>
  </div>
</div>
```

### 2. 莫兰迪色按钮
```tsx
<Button
  style={{
    background: COLORS.morandiBlue,
    borderColor: COLORS.morandiBlue,
    color: 'white',
  }}
>
  莫兰迪蓝按钮
</Button>
```

### 3. 莫兰迪色标签
```tsx
<Tag color={COLORS.morandiBlue}>莫兰迪蓝</Tag>
<Tag color={COLORS.morandiGreen}>莫兰迪绿</Tag>
<Tag color={COLORS.morandiPink}>莫兰迪粉</Tag>
```

## 🔧 自定义主题

### 方法1：覆盖CSS变量
```css
:root {
  --color-primary: #your-color;
  --spacing-lg: 32px;
  --radius-lg: 16px;
}
```

### 方法2：修改主题配置
```typescript
// src/utils/theme.ts
export const COLORS = {
  primary: '#your-color',
  // ...其他颜色
};
```

### 方法3：Ant Design主题配置
```tsx
<ConfigProvider
  theme={{
    token: {
      colorPrimary: '#your-color',
      borderRadius: 8,
    },
  }}
>
  <App />
</ConfigProvider>
```

## 📱 响应式设计

所有组件都支持响应式：
- 移动端（<768px）
- 平板（768px - 1024px）
- 桌面（>1024px）

```css
@media (max-width: 768px) {
  /* 移动端样式 */
}
```

## 🎭 动画效果

### 过渡动画
```css
transition: all 0.3s ease;
```

### 悬停效果
```css
transform: translateY(-1px);
box-shadow: var(--shadow-md);
```

### 加载动画
```css
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

## 📊 已完成的组件

### 布局组件
- ✅ MainLayout - 主布局
- ✅ Header - 顶部栏

### 页面组件
- ✅ DashboardPage - 仪表盘
- ✅ TaskManagementPage - 任务管理
- ✅ DataManagementPage - 数据管理
- ✅ ChatPage - 聊天页面

### 基础组件
- ✅ Button - 按钮
- ✅ Input - 输入框
- ✅ Select - 选择器
- ✅ Form - 表单
- ✅ Table - 表格
- ✅ Modal - 模态框
- ✅ Card - 卡片
- ✅ Tag - 标签
- ✅ Progress - 进度条
- ✅ Badge - 徽章

### 高级组件
- ✅ DatePicker - 日期选择器
- ✅ Upload - 上传组件
- ✅ Dropdown - 下拉菜单
- ✅ Tooltip - 工具提示
- ✅ Notification - 通知
- ✅ Message - 消息提示

## 🚀 最佳实践

### 1. 使用CSS变量
```tsx
<div style={{ color: 'var(--color-primary)' }}>
  主要内容
</div>
```

### 2. 统一间距
```tsx
<div style={{ padding: 'var(--spacing-lg)' }}>
  内容
</div>
```

### 3. 统一圆角
```tsx
<div style={{ borderRadius: 'var(--radius-md)' }}>
  内容
</div>
```

### 4. 统一阴影
```tsx
<div style={{ boxShadow: 'var(--shadow-md)' }}>
  内容
</div>
```

## 📚 参考资源

- [莫兰迪配色指南](https://colorhunt.co/palette/7b9fa38fa39ac4a484a69c9d)
- [Ant Design主题定制](https://ant.design/docs/react/customize-theme)
- [CSS变量规范](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)

## 🎯 未来规划

- [ ] 暗色模式支持
- [ ] 更多莫兰迪色板选项
- [ ] 主题切换功能
- [ ] 自定义主题生成器
- [ ] 设计系统文档

---

**最后更新**: 2026-04-16
**版本**: 1.0.0
