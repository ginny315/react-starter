# 验证登录修复

## 问题原因

之前即使退出登录，重新打开应用后仍然显示登录状态。这是因为：

1. **AuthContext** - 已修复，现在只有"记住我"才自动登录
2. **useFetchUserInfo** - **刚修复**，之前总是返回 Mock 数据

## 修复内容

### 修复的文件

#### 1. `src/contexts/AuthContext.tsx` ✅
- 只有选择了"记住我"才自动恢复登录状态
- 不勾选"记住我"时使用 sessionStorage

#### 2. `src/hooks/user-setting-hooks.ts` ✅
- `useFetchUserInfo` 现在会检查实际的登录状态
- 没有 token 时返回错误而不是 Mock 数据

## 如何验证修复

### 测试步骤

#### 测试 1: 不记住登录（应该需要重新登录）

1. 打开应用
2. 登录（**不勾选"记住我"**）
3. 进入仪表盘
4. 点击右上角用户菜单 → 退出登录
5. **关闭浏览器**（或关闭标签页）
6. **重新打开应用**

**预期结果**: ✅ 显示登录页面（不是仪表盘）

---

#### 测试 2: 记住登录（应该自动登录）

1. 打开应用
2. 登录（**勾选"记住我"**）
3. 进入仪表盘
4. **关闭浏览器**
5. **重新打开应用**

**预期结果**: ✅ 自动进入仪表盘（无需重新登录）

---

#### 测试 3: 退出登录（应该清除所有状态）

1. 登录后进入仪表盘
2. 点击右上角用户菜单 → 退出登录
3. **检查存储**：

打开浏览器开发者工具：
- **Application** → **Local Storage** → 应该没有 `auth_token`、`user_info`、`remember_me`
- **Application** → **Session Storage** → 应该没有 `auth_token`、`user_info`

**预期结果**: ✅ 所有存储都被清除

---

## 调试技巧

### 检查存储状态

打开浏览器开发者工具（F12）：

**Application → Local Storage:**
```javascript
// 应该看到：
// remember_me: "true" (如果勾选了"记住我")
// auth_token: "mock_token_xxx" (如果勾选了"记住我")
// user_info: "{...}" (如果勾选了"记住我")
```

**Application → Session Storage:**
```javascript
// 应该看到：
// auth_token: "mock_token_xxx" (如果没勾选"记住我")
// user_info: "{...}" (如果没勾选"记住我")
```

### 手动清除存储

如果测试后仍有问题，手动清除所有存储：

```javascript
// 在浏览器控制台执行：
localStorage.clear();
sessionStorage.clear();
// 然后刷新页面
location.reload();
```

### 查看登录状态

打开浏览器控制台，检查登录状态：

```javascript
// 检查 AuthContext 状态
console.log('User:', document.querySelector('[data-auth-context]'));

// 检查存储状态
console.log('LocalStorage:', {
  token: localStorage.getItem('auth_token'),
  userInfo: localStorage.getItem('user_info'),
  rememberMe: localStorage.getItem('remember_me'),
});
console.log('SessionStorage:', {
  token: sessionStorage.getItem('auth_token'),
  userInfo: sessionStorage.getItem('user_info'),
});
```

## 如果仍有问题

### 检查清单

- [ ] 确认已重新构建项目 (`npm run build`)
- [ ] 确认已重启开发服务器 (`npm run dev`)
- [ ] 清除浏览器缓存
- [ ] 清除所有存储（localStorage 和 sessionStorage）
- [ ] 刷新页面

### 强制刷新

如果页面有缓存，使用强制刷新：
- **Mac**: `Cmd + Shift + R`
- **Windows**: `Ctrl + Shift + R`
- **或者**: `Cmd + Option + R` / `Ctrl + F5`

---

## 修复对比

### 修复前

```typescript
// ❌ useFetchUserInfo 总是返回数据
export const useFetchUserInfo = () => {
  return useQuery<UserInfo>({
    queryKey: ['fetchUserInfo'],
    queryFn: async () => {
      const mockUserInfo: UserInfo = {
        sub: 'user_123',
        username: 'Admin User',
        // ...
      };
      return mockUserInfo; // 总是返回用户
    },
  });
};
```

**问题**: 即使用户未登录，也返回 Mock 数据

---

### 修复后

```typescript
// ✅ useFetchUserInfo 检查实际的登录状态
export const useFetchUserInfo = () => {
  return useQuery<UserInfo>({
    queryKey: ['fetchUserInfo'],
    queryFn: async () => {
      // 检查 token
      const token = storage.getItem('auth_token');

      if (!token) {
        throw new Error('未登录'); // 没有token就报错
      }

      // 返回实际的用户信息
      return JSON.parse(userInfo);
    },
    retry: false, // 失败不重试
  });
};
```

**结果**: 未登录时不会返回用户数据

---

## 预期行为

### 场景 1: 首次使用

1. 打开应用 → **显示登录页面** ✅
2. 输入 `admin` / `123456`
3. 不勾选"记住我"
4. 点击登录
5. 进入仪表盘
6. 关闭浏览器
7. 重新打开 → **显示登录页面** ✅

### 场景 2: 退出后重新打开

1. 登录后进入仪表盘
2. 点击右上角 → 退出登录
3. 关闭浏览器
4. 重新打开 → **显示登录页面** ✅

### 场景 3: 使用"记住我"

1. 登录时**勾选"记住我"**
2. 关闭浏览器
3. 重新打开 → **自动进入仪表盘** ✅

---

## 常见问题

### Q: 为什么还是有缓存？

A: 可能是浏览器缓存了页面。解决方法：
1. 清除浏览器缓存
2. 使用强制刷新（Cmd+Shift+R / Ctrl+Shift+R）
3. 或者在隐私/无痕模式下测试

### Q: React Query 缓存了数据怎么办？

A: React Query 会自动重新获取。如果仍有问题：
1. 打开开发者工具
2. Network → Disable cache
3. 刷新页面

### Q: 如何确认修复生效？

A: 按照上面的"测试步骤"操作，观察是否符合预期结果。

---

## 总结

现在登录逻辑已经修复：
- ✅ 不会自动登录（除非选择了"记住我"）
- ✅ 退出登录后真正清除状态
- ✅ "记住我"功能正常工作
- ✅ 符合正常的用户体验

请按照测试步骤验证修复是否生效！
