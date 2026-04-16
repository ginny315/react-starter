# React项目优化和TODO清理完整指南

## 何时使用

当需要完成React项目的剩余功能、优化代码质量、修复系统性问题或进行依赖管理时使用此skill。

## 适用场景

- 项目中有大量TODO注释需要替换为真实实现
- 需要系统性优化React项目结构和代码质量
- 认证系统或核心功能存在bug需要修复
- 依赖包需要更新和清理
- 需要统一API调用和存储管理

## 执行步骤

### 1. 项目评估阶段

首先全面评估项目状态：

```bash
# 检查TODO注释分布
grep -r "TODO" src/ --include="*.tsx" --include="*.ts"

# 检查依赖状态
npm outdated

# 类型检查
npm run type-check

# 代码质量检查
npm run lint
```

**评估要点**：
- 统计TODO数量和分布位置
- 识别关键功能缺失（如认证、API调用）
- 检查依赖包健康度
- 确认TypeScript类型错误数量

### 2. 优先级分类

将TODO按重要性分类：

**关键级别**（立即处理）：
- 认证系统相关TODO
- API服务对接
- 核心业务逻辑缺失

**重要级别**（优先处理）：
- 数据管理功能
- 用户交互功能
- 错误处理逻辑

**一般级别**（后续处理）：
- UI优化
- 文档注释
- 性能优化

### 3. 核心功能修复流程

#### 3.1 认证系统修复（最高优先级）

**常见问题**：
```typescript
// ❌ 错误：违反React Hooks规则
const logtoAuth = isLogtoEnabled ? useLogtoAuth() : null;

// ✅ 正确：总是调用Hook
const logtoAuth = useLogtoAuth();
// 在Hook内部处理条件逻辑
```

**localStorage统一管理**：
```typescript
// ❌ 错误：key不统一
localStorage.getItem('auth_token')
localStorage.getItem('app_auth_token')
localStorage.getItem('token')

// ✅ 正确：使用统一工具
import { storage } from '@/utils/storage';
storage.getToken();
storage.setToken(value);
```

#### 3.2 API服务层对接

**标准模式**：
```typescript
// 1. 确保服务已定义
// src/services/chat-service.ts
export const chatService = {
  listConversations: (dialogId: string) => 
    request.get(`/api/v1/chat/dialogs/${dialogId}/conversations`),
  
  sendMessage: (data: { conversation_id: string; message: string }) =>
    request.post('/api/v1/chat/messages', data),
};

// 2. 在页面中替换TODO
const loadConversations = async () => {
  // TODO: 调用真实API  → 删除
  const { data } = await chatService.listConversations(currentDialog.id);
  setConversations(data);
};
```

**错误处理模式**：
```typescript
try {
  const { data } = await someService.getData();
  setData(data);
} catch (error: any) {
  console.error('Failed to load data:', error);
  message.error(error.message || '加载数据失败');
  // 降级处理
  setData([]);
}
```

### 4. 页面功能完成标准

每个页面需要完成的检查点：

#### 基础功能
- [ ] 所有TODO已删除
- [ ] API调用已连接真实服务
- [ ] 错误处理已完善
- [ ] 加载状态显示正常

#### 数据管理页面（如DataManagementPage）
- [ ] 列表加载功能
- [ ] 创建/编辑/删除功能
- [ ] 搜索和筛选功能
- [ ] 文件上传功能（如需要）
- [ ] 批量操作功能

#### 任务管理页面（如TaskManagementPage）
- [ ] 任务列表展示
- [ ] 任务状态更新
- [ ] 编辑任务功能
- [ ] 删除确认对话框
- [ ] 进度条显示

#### 聊天页面（如ChatPage）
- [ ] 对话列表加载
- [ ] 消息发送功能
- [ ] 实时消息更新
- [ ] 自动滚动到底部
- [ ] 输入状态管理

### 5. 依赖管理优化

#### 更新过时依赖
```bash
# 检查过时依赖
npm outdated

# 批量更新主要依赖
npm install package@latest --save

# 更新开发依赖
npm install package@latest --save-dev
```

**重要依赖更新清单**：
```json
{
  "dependencies": {
    "react": "^19.2.4",
    "react-dom": "^19.2.4", 
    "react-router-dom": "^7.13.2",
    "antd": "^6.3.4",
    "@tanstack/react-query": "^5.95.2"
  }
}
```

#### 删除未使用依赖
```bash
# 分析依赖使用情况
npx depcheck

# 手动删除确认未使用的包
npm uninstall package-name
```

**常见可删除依赖**：
- 已集成到其他包的功能
- 项目中未引用的组件库
- 重复的功能包

#### 安装缺失依赖
```bash
# 根据报错信息安装缺失包
npm install missing-package

# 特定场景依赖（Markdown渲染）
npm install react-markdown remark-gfm rehype-katex remark-math rehype-raw
npm install react-syntax-highlighter @types/react-syntax-highlighter
```

### 6. TypeScript类型处理

#### 类型安全改进
```typescript
// ❌ 宽泛类型
const handleData = (data: any) => { ... }

// ✅ 明确类型
interface ApiResponse {
  data: DataType[];
  total: number;
}

const handleData = (response: ApiResponse) => { ... }
```

#### 类型错误处理优先级
1. **高优先级**：影响运行时的类型错误
2. **中优先级**：组件props类型错误
3. **低优先级**：工具函数类型注解

### 7. 代码质量保证

#### ESLint规则遵守
```bash
# 自动修复
npm run lint:fix

# 常见问题修复
# - 未使用变量
# - 未使用import
# - React Hooks规则违反
```

#### 代码格式化
```bash
# 格式化所有文件
npm run format

# 检查格式
npm run format:check
```

### 8. 测试验证清单

#### 功能测试
- [ ] 登录/登出流程正常
- [ ] 页面路由跳转正常
- [ ] API数据加载正常
- [ ] 表单提交功能正常
- [ ] 错误提示显示正常

#### 构建测试
```bash
# 开发环境测试
npm run dev

# 生产构建测试
npm run build
npm run preview

# 类型检查
npm run type-check
```

## 常见问题和解决方案

### Q1: 认证后页面不跳转或状态丢失
**原因**：React Hooks规则违反或localStorage key不匹配
**解决**：
```typescript
// 确保Hook调用在组件顶层
const logtoAuth = useLogtoAuth(); // 不在条件语句中

// 统一使用storage工具
import { storage } from '@/utils/storage';
storage.getToken(); // 而不是直接调用localStorage
```

### Q2: API调用失败但没有错误提示
**原因**：缺少错误处理或axios拦截器配置问题
**解决**：
```typescript
try {
  const response = await apiCall();
} catch (error: any) {
  message.error(error.message || '操作失败');
}
```

### Q3: 依赖冲突导致构建失败
**原因**：peer dependency版本不匹配
**解决**：
```bash
# 使用--legacy-peer-deps标志
npm install --legacy-peer-deps

# 或使用--force标志
npm install --force
```

### Q4: TypeScript类型错误过多
**策略**：
1. 优先修复影响运行的类型错误
2. 使用`// @ts-ignore`临时绕过非关键错误
3. 逐步完善类型定义
4. 考虑使用`any`作为临时方案

### Q5: TODO清理后功能不工作
**预防措施**：
1. 每完成一个模块立即测试
2. 保持Git提交小步快跑
3. 遇到问题可以快速回滚
4. 使用feature分支开发

## 执行时间估算

- **小型项目**（< 10 TODO）：2-4小时
- **中型项目**（10-30 TODO）：1-2天
- **大型项目**（30+ TODO）：2-3天

## 输出成果

完成此skill后，你应该得到：

1. **无TODO的代码库**：所有功能已实现
2. **优化的依赖树**：更新+清理
3. **完善的类型系统**：最少类型错误
4. **统一的代码风格**：通过lint和format检查
5. **功能验证通过**：所有核心功能正常工作
6. **Git提交记录**：清晰的开发历史

## 相关资源

- React Hooks规则：https://react.dev/reference/react
- TypeScript最佳实践：https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html
- 依赖管理：https://docs.npmjs.com/cli/v6/commands/npm-outdated

## 注意事项

⚠️ **关键提醒**：
1. 认证系统修复优先级最高，影响整个应用
2. 每次修复后立即测试，避免累积问题
3. 保持频繁的Git提交，便于回滚
4. 生产环境部署前必须通过完整测试
5. 依赖更新要谨慎，注意破坏性变更