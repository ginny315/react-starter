# 依赖优化和代码重构最佳实践

## 🔴 核心原则

### 1. 功能优先原则
**永远不要在没有充分测试的情况下修改核心功能代码**

- ✅ 在优化依赖前，先确保核心功能（登录、路由、状态管理）正常工作
- ✅ 优先测试关键用户路径：登录 → 主页 → 主要功能
- ❌ 不要一次性修改多个系统（如同时修改认证和存储）

### 2. 渐进式修改原则
**每次修改后立即验证相关功能**

```bash
# 正确的修改流程
1. 修改一个文件
2. 运行相关测试
3. 启动开发服务器验证
4. 确认功能正常后再继续
```

## 🚨 高风险操作警示

### 1. 存储系统修改
**风险级别：🔴 极高**

当你修改 localStorage、sessionStorage 或存储工具时：

```typescript
// ❌ 危险：修改存储 key 或结构
// 旧代码：localStorage.setItem('auth_token', token)
// 新代码：storage.set('token', token) // 不同的 key！

// ✅ 安全：确保向后兼容或一次性全部修改
// 方案1：保持兼容
localStorage.setItem('auth_token', token); // 旧代码
storage.set('auth_token', token);            // 新代码，相同 key

// 方案2：全局替换（确保替换所有相关代码）
// 使用 IDE 的全局搜索替换功能
搜索：localStorage.getItem('auth_token')
替换：storage.get('auth_token')
```

**检查清单**：
- [ ] 搜索所有使用旧存储方式的地方
- [ ] 确保所有读写操作使用一致的 key
- [ ] 特别注意认证相关的存储（token、user_info）
- [ ] 检查是否有直接访问 localStorage 的代码

### 2. React Hooks 修改
**风险级别：🔴 极高**

违反 React Hooks 规则会导致整个组件树崩溃：

```typescript
// ❌ 危险：条件调用 Hooks
const logtoAuth = isLogtoEnabled ? useLogtoAuth() : null;

// ✅ 安全：总是调用，在内部处理条件逻辑
const logtoAuth = useLogtoAuth(); // 在 hook 内部返回默认值

// 或使用条件组件
{isLogtoEnabled ? <LogtoAuthComponent /> : <MockAuthComponent />}
```

**检查清单**：
- [ ] 确保所有 Hooks 在组件顶层调用
- [ ] 不要在条件语句、循环或嵌套函数中调用 Hooks
- [ ] 使用 ESLint 的 `react-hooks/rules-of-hooks` 规则检查

### 3. 认证系统修改
**风险级别：🔴 极高**

认证系统涉及多个组件和状态管理：

```typescript
// 认证数据流向
LoginPage → AuthContext → AuthGuard → useFetchUserInfo → localStorage
```

**修改认证系统时**：
1. 先绘制数据流向图
2. 识别所有相关文件
3. 一次性修改整个链路
4. 测试完整的认证流程

**必须测试的场景**：
- [ ] 登录成功后跳转
- [ ] 刷新页面后保持登录状态
- [ ] 登出功能正常
- [ ] 路由守卫正确工作
- [ ] 权限检查正常

## 🛠️ 安全的重构流程

### 阶段1：准备阶段
```bash
# 1. 创建备份分支
git checkout -b backup-before-optimization

# 2. 运行完整测试
npm run build && npm run dev

# 3. 记录当前功能状态
- 测试登录功能是否正常
- 测试主要页面是否可访问
- 记录已知问题
```

### 阶段2：分析阶段
```bash
# 1. 识别依赖关系
npm ls <package-name>

# 2. 搜索相关代码
grep -r "import.*from.*<package>" src/

# 3. 绘制影响范围图
# 哪些文件使用了这个依赖？
# 修改后会影响哪些功能？
```

### 阶段3：修改阶段
```bash
# 1. 小步修改
- 一次只修改一个文件或功能
- 立即运行测试验证
- 提交可工作的版本

# 2. 渐进式验证
# 修改顺序示例：
1. 工具函数（最安全）
2. 单个组件
3. 页面级组件
4. 路由和布局（最后修改）

# 3. 保存检查点
git commit -m "feat: 优化存储工具 - 功能验证通过"
```

### 阶段4：验证阶段
```bash
# 1. 完整功能测试
npm run dev
# 测试所有主要功能路径

# 2. 构建测试
npm run build
# 确保生产构建成功

# 3. 类型检查
npm run type-check
# 确保 TypeScript 无错误

# 4. 代码质量检查
npm run lint
# 确保没有引入新问题
```

## 🔍 常见陷阱和解决方案

### 陷阱1：存储 Key 不匹配
**症状**：登录成功但立即跳回登录页

**原因**：
```typescript
// AuthContext.tsx
storage.set('auth_token', token);  // 存储：app_auth_token

// useFetchUserInfo.ts
localStorage.getItem('auth_token'); // 读取：auth_token ❌
```

**解决方案**：
```typescript
// 统一使用相同的存储工具和 key
// 选项1：全部使用 storage 工具
storage.set('auth_token', token);
storage.get('auth_token');

// 选项2：确保 key 前缀一致
storage.set('token', token);         // 存储：app_token
localStorage.getItem('app_token');  // 读取：app_token ✅
```

### 陷阱2：React Hooks 条件调用
**症状**：组件崩溃或状态异常

**原因**：违反 Hooks 规则

**解决方案**：
```typescript
// ❌ 错误
if (condition) {
  const data = useData();
}

// ✅ 正确
const data = useData(); // 总是调用
if (condition && data) {
  // 使用 data
}

// ✅ 或使用组件分离
function DataComponent({ condition }) {
  const data = useData();
  if (!condition) return null;
  return <div>{data}</div>;
}
```

### 陷阱3：依赖删除不完整
**症状**：构建失败或运行时错误

**解决方案**：
```bash
# 使用 depcheck 工具
npm install -g depcheck
depcheck

# 手动检查
grep -r "import.*from.*<package>" src/

# 删除前确认：
1. 这个依赖在哪里使用？
2. 删除后会有什么影响？
3. 是否有替代方案？
```

## 📋 优化前的检查清单

在开始任何依赖优化前，请确认：

### 系统状态检查
- [ ] 当前项目可以正常启动
- [ ] 核心功能（登录、主页）正常工作
- [ ] 没有控制台错误或警告
- [ ] TypeScript 编译无错误
- [ ] 构建可以成功完成

### 代码理解检查
- [ ] 了解要修改的依赖在哪里使用
- [ ] 绘制了相关代码的数据流向图
- [ ] 识别了所有可能受影响的文件
- [ ] 准备了回滚方案

### 测试准备检查
- [ ] 准备了测试步骤
- [ ] 知道如何验证修改是否成功
- [ ] 有时间进行充分的测试
- [ ] 不会影响其他团队成员

## 🚨 紧急恢复程序

如果修改后出现问题：

```bash
# 1. 立即停止
git stash
git checkout main

# 2. 验证功能恢复
npm run dev
# 测试核心功能

# 3. 分析问题
git stash pop
# 查看具体修改内容

# 4. 逐步修复
# 一次只修复一个问题
# 每次修复后都测试
```

## 💡 最佳实践建议

1. **使用开发分支**
   - 永远在分支上工作，不要直接修改 main
   - 使用 `git stash` 保存未完成的工作

2. **保持小步提交**
   - 每个小功能修复后立即提交
   - 使用有意义的提交信息
   - 便于快速回滚

3. **自动化测试**
   - 为核心功能添加测试
   - 使用 CI/CD 自动验证
   - 减少手动测试的工作量

4. **代码审查**
   - 重要修改请同事审查
   - 使用 GitHub PR 流程
   - 记录重要决策

5. **文档更新**
   - 修改后立即更新相关文档
   - 记录已知问题和解决方案
   - 分享经验教训

## 📚 参考资源

- React Hooks 规则：https://react.dev/reference/rules
- 依赖管理最佳实践：https://docs.npmjs.com/cli/v9/using-npm/package-spec
- TypeScript 迁移指南：https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html

---

**记住**：优化是为了让项目更好，而不是为了看起来"更现代"。如果优化破坏了功能，那就不是优化，而是破坏。
