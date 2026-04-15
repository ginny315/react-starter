---
name: react-chart-fixes
description: React 图表开发问题诊断与修复专家。专精于 Recharts、ECharts 等图表库的常见问题解决，包括图表不显示、拖拽交互、边界限制、响应式布局等。
---

# React 图表开发问题诊断与修复

## 快速诊断清单

当遇到图表问题时，按以下顺序检查：

### 1. 图表不显示
- [ ] 检查组件导入名称是否正确
- [ ] 检查图表容器是否有明确高度
- [ ] 检查数据格式是否匹配组件期望
- [ ] 检查浏览器控制台是否有错误

### 2. 拖拽位置偏移
- [ ] 检查是否使用差值计算（而非绝对位置）
- [ ] 检查是否使用 useRef 避免闭包问题
- [ ] 检查边界计算是否正确

### 3. 拖拽超出边界
- [ ] 检查是否有边界限制逻辑
- [ ] 检查边界计算是否动态获取尺寸
- [ ] 检查是否有视觉反馈

---

## 常见问题与解决方案

### 问题 1：图表不显示

#### 症状
- 页面加载后图表区域空白
- 控制台无错误或只有警告
- 图表容器高度为 0

#### 诊断步骤
```bash
# 1. 检查组件导入
# 错误示例
import LineChart from '@/components/line-chart';  # ❌ 导入名称不匹配

# 正确示例
import { LineChartComponent } from '@/components/line-chart';  # ✅

# 2. 检查容器高度
# 错误示例
<div className="h-72">  # ❌ 依赖 Tailwind，可能不生效
  <LineChartComponent data={data} />
</div>

# 正确示例
<div style={{ height: '300px', width: '100%' }}>  # ✅ 内联样式确保生效
  <LineChartComponent data={data} />
</div>

# 3. 检查数据格式
# 确保数据结构与组件期望匹配
const data = [
  { xAxis: '1月', yAxis: 120 },  # ✅ 正确
  { name: '1月', value: 120 },    # ✅ 正确（如果组件支持）
];
```

#### 解决方案
```typescript
// 1. 修复组件导入
import { LineChartComponent } from '@/components/line-chart';
import { PieChartComponent } from '@/components/pie-chart';
import { ScatterChartComponent } from '@/components/scatter-chart';

// 2. 使用内联样式设置容器高度
<div style={{ height: '300px', width: '100%' }}>
  <ResponsiveContainer width="100%" height="100%">
    <LineChart data={data}>
      {/* 图表内容 */}
    </LineChart>
  </ResponsiveContainer>
</div>

// 3. 确保数据格式正确
const chartData = [
  { name: '1月', value: 120 },
  { name: '2月', value: 180 },
  { name: '3月', value: 150 },
];
```

---

### 问题 2：拖拽位置偏移

#### 症状
- 拖拽时卡片和鼠标之间有距离
- 卡片不能准确跟随鼠标
- 每次拖拽位置偏移量不一致

#### 根本原因
使用 `offsetX` 直接计算位置是错误的：
```typescript
// ❌ 错误的做法
const offsetX = e.clientX - cardRect.left;
const x = moveEvent.clientX - containerRect.left - offsetX;
```

#### 正确解决方案
使用**差值计算**：

```typescript
import { useRef, useState } from 'react';

const dragStateRef = useRef({
  cardId: '',
  startX: 0,
  startY: 0,
  cardStartX: 0,
  cardStartY: 0,
});

const handleMouseDown = (cardId: string, e: React.MouseEvent) => {
  // 记录起始位置
  dragStateRef.current = {
    cardId,
    startX: e.clientX,           // 鼠标起始 X
    startY: e.clientY,           // 鼠标起始 Y
    cardStartX: currentX,        // 卡片起始 X
    cardStartY: currentY,        // 卡片起始 Y
  };

  const handleMouseMove = (moveEvent: MouseEvent) => {
    const state = dragStateRef.current;

    // ✅ 计算差值
    const deltaX = moveEvent.clientX - state.startX;
    const deltaY = moveEvent.clientY - state.startY;

    // ✅ 新位置 = 起始位置 + 差值
    const newX = state.cardStartX + deltaX;
    const newY = state.cardStartY + deltaY;

    // 更新位置
    setCardPositions(prev => ({
      ...prev,
      [state.cardId]: { x: newX, y: newY },
    }));
  };

  document.addEventListener('mousemove', handleMouseMove);
  document.addEventListener('mouseup', handleMouseUp);
};
```

#### 关键要点
1. **使用 useRef 存储拖拽状态**：避免闭包问题
2. **计算差值而非绝对位置**：更准确、更可靠
3. **记录起始位置**：每次拖拽都有正确的基准点

---

### 问题 3：拖拽超出边界

#### 症状
- 卡片可以完全拖出屏幕
- 拖拽后找不到卡片
- 部分卡片不可见

#### 推荐方案：智能边界限制
允许卡片部分超出，但至少保留 50px 可见区域。

```typescript
const handleMouseMove = (moveEvent: MouseEvent) => {
  const state = dragStateRef.current;
  if (!state.cardId) return;

  // 计算新位置
  const deltaX = moveEvent.clientX - state.startX;
  const deltaY = moveEvent.clientY - state.startY;
  let newX = state.cardStartX + deltaX;
  let newY = state.cardStartY + deltaY;

  // 边界限制
  const container = document.querySelector('.container') as HTMLElement;
  if (container) {
    const containerRect = container.getBoundingClientRect();
    const card = container.querySelector(`[data-card="${state.cardId}"]`) as HTMLElement;

    if (card) {
      const cardRect = card.getBoundingClientRect();

      // ✅ 计算边界（保留 50px 可见）
      const minLeft = -(cardRect.width - 50);
      const maxLeft = containerRect.width - 50;
      const minTop = -(cardRect.height - 50);
      const maxTop = containerRect.height - 50;

      // ✅ 应用边界限制
      newX = Math.max(minLeft, Math.min(maxLeft, newX));
      newY = Math.max(minTop, Math.min(maxTop, newY));

      // ✅ 检测是否到达边界
      const isAtBoundary =
        newX <= minLeft || newX >= maxLeft ||
        newY <= minTop || newY >= maxTop;

      setAtBoundary(isAtBoundary);
    }
  }

  setCardPositions(prev => ({
    ...prev,
    [state.cardId]: { x: newX, y: newY },
  }));
};
```

#### 视觉反馈
```css
/* 正常拖拽 */
.card-section.dragging {
  box-shadow: 0 20px 40px rgba(0,0,0,0.3) !important;
  opacity: 0.9;
  z-index: 1000 !important;
}

/* 到达边界时的提示 */
.card-section.dragging.at-boundary {
  box-shadow: 0 20px 40px rgba(239, 68, 68, 0.4) !important;
  border: 2px solid rgba(239, 68, 68, 0.5) !important;
}

/* 编辑模式容器边界提示 */
.content-area.edit-mode::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 2px dashed rgba(59, 130, 246, 0.2);
  pointer-events: none;
  border-radius: 16px;
}
```

---

## 最佳实践

### 1. 图表容器设置

```typescript
// ✅ 推荐：使用内联样式
<div style={{
  height: '300px',      // 明确高度
  width: '100%',        // 响应式宽度
  position: 'relative'   // 确保定位正确
}}>
  <LineChartComponent data={data} />
</div>

// ❌ 避免：仅依赖 CSS 类
<div className="h-72 w-full">
  <LineChartComponent data={data} />
</div>
```

### 2. 拖拽状态管理

```typescript
// ✅ 推荐：使用 useRef 存储拖拽状态
const dragStateRef = useRef({
  cardId: '',
  startX: 0,
  startY: 0,
  cardStartX: 0,
  cardStartY: 0,
});

// ❌ 避免：使用 state 存储拖拽状态（闭包问题）
const [dragState, setDragState] = useState({
  startX: 0,
  startY: 0,
});
```

### 3. 数据转换

```typescript
// ✅ 推荐：组件内部处理数据转换
const LineChartComponent = ({ data }: Props) => {
  // 转换数据以适配内部结构
  const chartData = data.map(item => ({
    name: item.xAxis || item.name || '',
    value: item.yAxis ?? 0,
    ...item
  }));

  return (
    <ResponsiveContainer>
      <LineChart data={chartData}>
        {/* ... */}
      </LineChart>
    </ResponsiveContainer>
  );
};

// ❌ 避免：要求外部数据必须匹配特定格式
const LineChartComponent = ({ data }: Props) => {
  return (
    <ResponsiveContainer>
      <LineChart data={data}>  {/* 假设数据必须符合格式 */}
        {/* ... */}
      </LineChart>
    </ResponsiveContainer>
  );
};
```

### 4. 调试支持

```typescript
// ✅ 添加调试日志
const handleMouseDown = (cardId: string, e: React.MouseEvent) => {
  console.log('开始拖拽:', cardId);

  const handleMouseMove = (moveEvent: MouseEvent) => {
    // 拖拽逻辑...
    if (isAtBoundary) {
      console.log('到达边界:', {
        卡片ID: cardId,
        原始位置: { x: rawX, y: rawY },
        限制后: { x: newX, y: newY },
      });
    }
  };

  const handleMouseUp = () => {
    console.log('结束拖拽:', cardId, '位置:', finalPosition);
  };
};
```

---

## 诊断工具函数

### 检查图表容器高度
```javascript
// 在浏览器控制台运行
function checkChartHeights() {
  document.querySelectorAll('[class*="chart"]').forEach(card => {
    const rect = card.getBoundingClientRect();
    console.log('Chart:', card.className, 'Height:', rect.height);
  });
}
checkChartHeights();
```

### 检查组件导入
```bash
# 搜索组件文件
grep -r "export.*LineChart" src/components/

# 检查导入语句
grep -r "import.*LineChart" src/pages/
```

### 测试拖拽功能
```javascript
// 在浏览器控制台运行
function testDragState() {
  const card = document.querySelector('.card-section');
  console.log('Card position:', {
    left: card.style.left,
    top: card.style.top,
    transform: card.style.transform,
  });
}
testDragState();
```

---

## 快速修复模板

### 图表不显示修复
```typescript
// 1. 修复导入
import { LineChartComponent } from '@/components/line-chart';

// 2. 修复容器
<div style={{ height: '300px', width: '100%' }}>
  <LineChartComponent data={data} />
</div>

// 3. 修复数据
const data = [
  { name: '项目', value: 100 },
];
```

### 拖拽位置偏移修复
```typescript
// 1. 使用 useRef
const dragStateRef = useRef({
  startX: 0,
  cardStartX: 0,
});

// 2. 计算差值
const deltaX = currentX - dragStateRef.current.startX;
const newX = dragStateRef.current.cardStartX + deltaX;

// 3. 应用位置
setPosition(newX);
```

### 边界限制修复
```typescript
// 1. 获取边界
const minLeft = -(cardWidth - 50);
const maxLeft = containerWidth - 50;

// 2. 限制位置
newX = Math.max(minLeft, Math.min(maxLeft, newX));

// 3. 添加视觉反馈
setAtBoundary(newX !== rawX);
```

---

## 相关技术栈

- **React 19**：Hooks、useRef、useState
- **Recharts**：图表库、ResponsiveContainer
- **TypeScript**：类型安全、接口定义
- **CSS-in-JS**：内联样式、动态样式
- **浏览器 API**：getBoundingClientRect、MouseEvent

---

## 常见错误与警告

### TypeError: Cannot read properties of undefined
**原因**：数据格式不匹配
**解决**：检查数据结构，确保字段名正确

### Warning: Each child should have a unique key
**原因**：缺少 key 属性
**解决**：为列表项添加唯一的 key

### Error: Cannot find module 'recharts'
**原因**：依赖未安装
**解决**：`npm install recharts`

---

## 性能优化建议

1. **使用 React.memo**：避免不必要的重渲染
2. **使用 useMemo**：缓存计算结果
3. **使用 useCallback**：缓存事件处理器
4. **虚拟滚动**：大数据量时使用
5. **懒加载**：图表组件按需加载

---

## 参考资源

- [Recharts 官方文档](https://recharts.org/)
- [React Drag and Drop](https://react-dnd.github.io/react-dnd/)
- [MouseEvent API](https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent)
