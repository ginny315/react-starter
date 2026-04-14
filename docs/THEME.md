# 主题色文档

## 主题色配置

本项目应用了优雅的主题色方案，采用自然、柔和的色彩搭配：

### 主要颜色

| 颜色名称 | HEX | RGB | HSL | 用途 |
|---------|-----|-----|-----|------|
| evergreen | `#273c2c` | `rgba(39, 60, 44, 1)` | `hsla(134, 21%, 19%, 1)` | 主色调、按钮、链接 |
| dim-grey | `#626868` | `rgba(98, 104, 104, 1)` | `hsla(180, 3%, 40%, 1)` | 文本、次要信息 |
| rosy-granite | `#939196` | `rgba(147, 145, 150, 1)` | `hsla(264, 2%, 58%, 1)` | 警告、次要文本 |
| thistle | `#d3c1d2` | `rgba(211, 193, 210, 1)` | `hsla(303, 17%, 79%, 1)` | 边框、分隔线 |
| lavender-veil | `#ffe2fe` | `rgba(255, 226, 254, 1)` | `hsla(302, 100%, 94%, 1)` | 背景色、卡片 |

### 渐变样式

```css
/* 主要渐变示例 */
.background-gradient {
  background: linear-gradient(135deg, #273c2c, #626868, #939196, #d3c1d2, #ffe2fe);
}

/* 径向渐变 */
.radial-gradient {
  background: radial-gradient(#273c2c, #626868, #939196, #d3c1d2, #ffe2fe);
}
```

### 应用效果

#### 1. 布局组件
- **Header**: 使用 `evergreen` 作为背景色，白色文字
- **侧边栏**: 使用 `lavender-veil` 作为背景色
- **内容区域**: 使用 `lavender-veil` 作为背景色

#### 2. 交互组件
- **按钮**: 主要按钮使用 `evergreen`，悬停时加深
- **输入框**: 使用 `lavender-veil` 背景，`thistle` 边框
- **选择器**: 与输入框保持一致
- **日期选择器**: 与输入框保持一致

#### 3. 表格组件
- **表头**: `lavender-veil` 背景，`evergreen` 文字
- **表格行悬停**: `evergreen` 背景透明度 5%
- **边框**: `thistle`

#### 4. 分页组件
- **页码**: `thistle` 边框，`evergreen` 悬停
- **当前页**: `evergreen` 背景，白色文字
- **禁用状态**: 灰色文字

#### 5. 标签颜色
已为不同模块配置了对应的标签颜色：
- 系统登录: green
- 用户中心: blue
- 仪表盘: purple
- AI模型开发: cyan
- 虚拟筛选: orange
- 任务管理: red
- 数据管理: geekblue
- 智能问答: lime
- AI智能代理: magenta
- 知识库管理: gold
- 组织用户: volcano
- 操作日志: indigo

### 自定义样式

#### CSS 变量
```css
:root {
  --evergreen: #273c2c;
  --dim-grey: #626868;
  --rosy-granite: #939196;
  --thistle: #d3c1d2;
  --lavender-veil: #ffe2fe;
}
```

#### 使用示例
```css
/* 自定义按钮样式 */
.custom-button {
  background-color: var(--evergreen);
  color: white;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  transition: all 0.2s ease;
}

.custom-button:hover {
  background-color: #1e2a24;
  transform: translateY(-1px);
}
```

### Less 文件配置

在 `vite.config.ts` 中配置了 Less 的修改变量：

```javascript
modifyVars: {
  '@primary-color': '#273c2c',
  '@success-color': '#d3c1d2',
  '@warning-color': '#939196',
  '@error-color': '#273c2c',
  '@info-color': '#626868',
  '@border-color-base': '#d3c1d2',
  '@font-size-base': '16px',
  '@border-radius-base': '8px',
}
```

### 响应式设计

主题色在不同设备上保持一致，但在移动端会调整字体大小和边距。

### 动画效果

添加了微交互效果：
- 按钮悬停：向上移动 1px
- 输入框悬停：向上移动 1px
- 过渡效果：0.2s ease

### 维护指南

1. **修改主题色**：修改 `src/utils/theme.ts` 文件
2. **添加新颜色**：在 CSS 变量中定义，并在主题配置文件中添加
3. **扩展样式**：在 `src/pages/LogPage.less` 中添加自定义样式
4. **更新主题**：修改 `vite.config.ts` 中的 Less 变量

### 注意事项

1. 所有颜色值都使用了 `!important` 确保覆盖 Ant Design 默认样式
2. 禁用了深色模式，只支持浅色主题
3. 渐变效果主要用于装饰，不要过多使用
4. 保持颜色对比度，确保可访问性

### 相关文件

- `src/utils/theme.ts` - 主题色配置
- `src/index.css` - 全局样式
- `src/pages/LogPage.less` - 操作日志页面样式
- `vite.config.ts` - Less 配置