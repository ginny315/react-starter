# 开发服务器配置 Skill

这个 skill 用于配置和管理 React 项目的 Vite 开发服务器，确保最佳的 HMR（热模块替换）体验。

## 功能特性

- ✅ 自动热更新（HMR）- 修改代码后无需重启服务器
- ✅ 自动端口分配 - 端口被占用时自动尝试下一个可用端口
- ✅ HTTPS 支持 - 本地开发使用 SSL
- ✅ 快速刷新 - React Fast Refresh 支持

## 配置文件位置

**主配置文件**: `vite.config.ts`

## 当前配置

```typescript
export default defineConfig({
  plugins: [
    react({
      // React Fast Refresh 自动启用
    }),
  ],
  server: {
    port: 9222,          // 默认端口
    host: true,          // 监听所有地址
    strictPort: false,   // 端口被占用时自动尝试下一个端口
    hmr: true,          // 开启热模块替换
    watch: {
      usePolling: false, // 使用原生文件系统监听
    },
  },
});
```

## 常用命令

### 启动开发服务器
```bash
npm run dev
```

### 指定端口启动
```bash
npm run dev -- --port 3000
```

### 强制使用特定端口
```bash
npm run dev -- --strict-port --port 9222
```

## 端口管理

### 查看占用端口的进程
```bash
lsof -ti:9222
```

### 关闭指定端口的进程
```bash
# 单个端口
kill -9 $(lsof -ti:9222)

# 多个端口
lsof -ti:9222,9223,9224 | xargs kill -9

# 强制清理端口 9222-9226
lsof -ti:9222,9223,9224,9225,9226 | xargs kill -9 2>/dev/null || true
```

### 查看所有 Vite 进程
```bash
ps aux | grep vite
```

## 热更新 (HMR) 工作原理

### 自动更新场景
- ✅ **组件代码修改** - 立即更新，保持组件状态
- ✅ **样式文件修改** - 无刷新更新样式
- ✅ **JSON 资源修改** - 自动重新加载
- ⚠️ **vite.config.ts 修改** - 需要重启服务器
- ⚠️ **环境变量修改** - 需要重启服务器

### 不需要重启的修改
- 组件、页面、Hook 的代码修改
- 样式文件（CSS、Less、SCSS）
- 静态资源
- JSON 配置文件（如语言资源文件）

### 需要重启的修改
- vite.config.ts 配置
- tsconfig.json TypeScript 配置
- 环境变量文件（.env.*）
- 依赖包安装/删除

## 性能优化配置

### 生产构建优化
```typescript
build: {
  minify: 'terser',
  sourcemap: false,
  chunkSizeWarningLimit: 1000,
}
```

### 依赖预构建
```typescript
optimizeDeps: {
  include: [
    'react',
    'react-dom',
    'react-router-dom',
    'antd',
  ],
}
```

## 常见问题解决

### Q1: 修改代码后页面不更新
**解决方案**：
1. 检查浏览器控制台是否有 HMR 连接错误
2. 确认文件保存成功
3. 检查防火墙是否阻止了 WebSocket 连接
4. 尝试刷新浏览器（Ctrl/Cmd + R）

### Q2: 端口被占用错误
**解决方案**：
```bash
# 方案1: 关闭占用端口的进程
lsof -ti:9222 | xargs kill -9

# 方案2: 使用其他端口
npm run dev -- --port 3000

# 方案3: 让 Vite 自动选择端口
# (vite.config.ts 中设置 strictPort: false)
```

### Q3: HMR 连接失败
**解决方案**：
1. 检查 network 配置中的 host 设置
2. 尝试使用 localhost 而不是 IP 地址
3. 检查代理设置是否影响 WebSocket
4. 重启开发服务器

### Q4: 更新后白屏或错误
**解决方案**：
1. 检查浏览器控制台错误信息
2. 清除浏览器缓存
3. 检查 TypeScript 类型错误
4. 重启开发服务器

## 开发最佳实践

### 1. 保持服务器运行
- 启动一次 `npm run dev` 后保持运行
- 修改代码会自动热更新
- 避免频繁重启服务器

### 2. 利用快速刷新
- 修改组件时会保持组件状态
- 表单输入、滚动位置等会保留
- 大大提高开发效率

### 3. 监听控制台信息
- HMR 成功时会有绿色提示
- 错误时会有清晰的错误信息
- 及时处理 TypeScript 类型错误

### 4. 使用 HTTPS
- 本地开发自动使用 HTTPS
- 避免混合内容警告
- 更接近生产环境

## 调试技巧

### 查看详细日志
```bash
# 启动时添加 debug 参数
DEBUG=vite:* npm run dev
```

### 检查 HMR 状态
在浏览器控制台中输入：
```javascript
// 检查 WebSocket 连接
window.__vite_plugin_react_preamble_installed__

// 查看 HMR 客户端状态
console.log(import.meta.hot)
```

### 强制刷新
```javascript
// 在浏览器控制台
location.reload()
```

## 配置更新日志

- **2025-04-18**: 
  - ✅ 确保 React Fast Refresh 启用
  - ✅ 配置自动端口分配
  - ✅ 优化文件监听配置
  - ✅ 添加端口清理脚本

## 参考文档

- [Vite 服务器选项](https://vitejs.dev/config/server-options.html)
- [Vite HMR API](https://vitejs.dev/guide/api-hmr.html)
- [React Fast Refresh](https://www.npmjs.com/package/react-refresh)

## 维护说明

当遇到服务器相关问题时：
1. 首先检查端口占用情况
2. 查看控制台错误信息
3. 参考 Vite 官方文档
4. 检查最近配置的修改