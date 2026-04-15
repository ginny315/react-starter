# Claude Skills 使用指南

## 什么是 Skills？

Skills 是 Claude Code 的自定义功能模块，包含了特定领域的专业知识和解决方案。当遇到相关问题时，Claude 会自动加载对应的 skill 来帮助你。

---

## 可用的 Skills

### 📊 react-chart-fixes
**React 图表开发问题诊断与修复专家**

专精于：
- Recharts、ECharts 等图表库的常见问题
- 图表不显示的诊断与修复
- 拖拽交互的实现与优化
- 边界限制与视觉反馈
- 响应式图表布局

---

## 如何使用 Skills

### 自动触发
当你遇到相关问题时，Claude 会自动加载对应的 skill：

```
用户：我的图表不显示了
Claude：（自动加载 react-chart-fixes skill）
```

### 手动调用
你可以明确要求使用某个 skill：

```
用户：使用 react-chart-fixes skill 帮我诊断这个问题
Claude：（加载并应用 react-chart-fixes）
```

### 技能查询
```
用户：有哪些可用的 skills？
Claude：当前有 react-chart-fixes...
```

---

## react-chart-fixes Skill 详细说明

### 能解决的问题

#### 1. 图表不显示
- 组件导入错误
- 容器高度未设置
- 数据格式不匹配
- 依赖加载失败

#### 2. 拖拽位置偏移
- 拖拽逻辑错误
- 闭包问题
- 边界计算错误
- 状态管理不当

#### 3. 拖拽超出边界
- 缺少边界限制
- 边界计算不准确
- 没有视觉反馈

### 提供的功能

#### 快速诊断清单
- 按顺序检查常见问题
- 提供具体的验证步骤
- 给出修复建议

#### 解决方案模板
- 即用型代码示例
- 最佳实践对比
- 常见错误避免

#### 诊断工具
- 浏览器控制台命令
- 调试函数
- 检查脚本

### 使用示例

#### 示例 1：图表不显示
```
用户：我添加了折线图但是不显示

Claude：（使用 react-chart-fixes）
根据 react-chart-fixes 的诊断清单，让我们依次检查：

1. ✅ 检查组件导入
2. ✅ 检查容器高度
3. ✅ 检查数据格式

发现问题：容器使用了 Tailwind 类但高度未生效。
解决方案：使用内联 style 设置明确高度...
```

#### 示例 2：拖拽问题
```
用户：拖拽时卡片和鼠标有距离

Claude：（使用 react-chart-fixes）
这是典型的拖拽位置偏移问题。根据 react-chart-fixes：

问题原因：使用 offsetX 直接计算位置是错误的
正确方案：使用差值计算

修复代码：
[提供具体的修复代码]
```

#### 示例 3：边界限制
```
用户：卡片可以拖出屏幕找不到了

Claude：（使用 react-chart-fixes）
根据 react-chart-fixes，推荐使用智能边界限制方案：

允许卡片部分超出，但保留 50px 可见区域
[提供实现代码和视觉反馈样式]
```

---

## Skill 内容结构

每个 skill 包含：

### 1. 快速诊断清单
- 按优先级排序的检查项
- 具体的验证步骤
- 是/否 判断

### 2. 问题与解决方案
- 症状描述
- 诊断步骤
- 解决方案代码
- 关键要点

### 3. 最佳实践
- 推荐做法 ✅
- 避免做法 ❌
- 对比示例

### 4. 工具函数
- 调试脚本
- 检查命令
- 测试函数

### 5. 快速修复模板
- 即用型代码
- 配置选项
- 参数说明

---

## Skill 文件位置

```
/Users/guoningyan/Desktop/react-starter/.claude/skills/
└── react-chart-fixes.md
```

你可以：
- 查看现有 skills
- 添加新的 skills
- 修改现有 skills

---

## 创建自定义 Skill

### 文件格式
```markdown
---
name: skill-name
description: 简短描述这个 skill 的功能
---

# Skill 标题

## 快速诊断清单
- [ ] 检查项 1
- [ ] 检查项 2

## 常见问题
### 问题 1
**症状**：xxx
**解决方案**：xxx

## 最佳实践
## 工具函数
## 快速修复模板
```

### 命名规范
- 使用小写字母和连字符
- 描述性名称
- 例如：`react-chart-fixes`、`api-debugging`、`css-layout`

---

## 技巧和建议

### 1. 描述性问题
在提问时详细描述问题，帮助 Claude 选择合适的 skill：

```
❌ 模糊：不工作了
✅ 具体：图表在移动端不显示，控制台有警告
```

### 2. 提供上下文
给出相关代码和错误信息：

```
✅ 好的提问：
我使用了 LineChartComponent，
数据格式是 {xAxis, yAxis}，
但是图表区域是空白的，
控制台显示：TypeError: Cannot read properties of undefined
```

### 3. 明确需求
告诉 Claude 你想要什么：

```
✅ 好的提问：
使用 react-chart-fixes skill
帮我诊断为什么拖拽位置不对
我想让卡片紧贴鼠标移动
```

---

## 更新 Skill

当发现新的问题或解决方案时：

1. **更新现有 skill**
```bash
# 编辑 skill 文件
vim .claude/skills/react-chart-fixes.md

# 添加新的问题、解决方案、最佳实践
```

2. **创建新 skill**
```bash
# 创建新的 skill 文件
touch .claude/skills/new-skill-name.md

# 按照格式编写内容
```

3. **测试 skill**
```
# 在对话中测试
用户：使用 new-skill-name 帮我解决 xxx
Claude：（加载并应用 skill）
```

---

## 常见问题

### Q: Skill 会自动加载吗？
A: 是的，当你的问题匹配 skill 的主题时，Claude 会自动加载。

### Q: 如何查看可用的 skills？
A: 问 Claude："有哪些可用的 skills？"

### Q: Skill 可以包含代码吗？
A: 可以！skill 文件支持 Markdown 格式，可以包含代码块。

### Q: 如何贡献新的 skill？
A: 创建 `.md` 文件在 `.claude/skills/` 目录，按照格式编写即可。

---

## 相关文档

- [Claude Code 官方文档](https://claude.com/claude-code)
- [Skill 编写指南](https://claude.com/skills-guide)
- [React 图表开发最佳实践](./ANALYSIS_PAGE_IMPLEMENTATION.md)

---

**版本**：1.0.0
**最后更新**：2026-04-14
