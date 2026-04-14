# React 项目实现说明

## 项目概述

基于 sunera 项目的参考，在当前 react-starter 项目中实现了类似的布局、前后端交互结构，并实现了系统管理-操作日志功能。

## 技术栈

- **React 19** - 前端框架
- **TypeScript** - 类型系统
- **Vite** - 构建工具
- **Tailwind CSS** - 样式框架
- **Ant Design** - UI 组件库
- **React Router** - 路由管理
- **React Query** - 数据请求管理
- **Axios** - HTTP 客户端
- **Day.js** - 日期处理
- **Zustand** - 状态管理（已有）

## 项目结构

```
src/
├── components/          # 通用组件
├── hooks/              # 自定义 Hooks
│   └── useFetchLogList.ts  # 操作日志 Hook
├── layouts/            # 布局组件
│   ├── Header.tsx      # 头部组件
│   └── MainLayout.tsx  # 主布局（包含侧边栏）
├── pages/              # 页面组件
│   ├── Dashboard.tsx    # 仪表盘页面
│   └── LogPage.tsx     # 操作日志页面
├── services/           # API 服务层
│   └── log-service.ts  # 操作日志服务
├── store/              # 状态管理
├── utils/              # 工具函数
│   ├── api.ts         # API 端点配置
│   ├── date.ts        # 日期处理工具
│   ├── file-util.ts   # 文件导出工具
│   ├── register-server.ts  # 服务注册工具
│   └── request.ts     # HTTP 请求封装
└── App.tsx            # 应用根组件
```

## 核心功能实现

### 1. 布局系统

#### MainLayout（主布局）
- 采用 Ant Design 的 Layout 组件
- 左侧可折叠侧边栏导航
- 顶部 Header 组件
- 响应式设计
- 菜单高亮当前路由

#### 菜单配置
包含以下模块：
- 仪表盘
- AI模型开发（分子预测、设备性能）
- 任务管理
- 虚拟筛选
- 数据管理
- 知识库管理
- 系统管理（操作日志、用户管理、系统设置）

### 2. 路由系统

使用 React Router 实现客户端路由：
- `/dashboard` - 仪表盘
- `/sys-manage/log` - 操作日志
- 其他页面可继续扩展

### 3. API 服务层

#### 架构设计
- **api.ts** - 统一管理 API 端点
- **request.ts** - 封装 Axios 实例，配置拦截器
- **register-server.ts** - 自动化服务注册工具

#### 特点
- 统一的错误处理
- 请求/响应拦截
- 类型安全的 API 调用

### 4. 操作日志功能

#### 功能特性
1. **日志列表展示**
   - 操作人
   - 功能模块
   - 操作类型（带颜色标签）
   - 操作描述（超长文本省略）
   - 系统响应（成功/失败颜色区分）
   - 操作时间

2. **搜索过滤**
   - 操作人搜索
   - 功能模块筛选
   - 操作类型筛选（根据模块动态更新）
   - 时间范围筛选

3. **分页功能**
   - 支持页码切换
   - 支持每页条数调整
   - 显示总记录数

4. **数据导出**
   - 导出为 CSV 文件
   - 支持 UTF-8 编码

5. **自动刷新**
   - 使用 React Query 管理数据
   - 参数变化自动重新请求
   - 防抖搜索优化

#### API 接口

**请求：**
```
GET /v1/operation_log/list
```

**参数：**
- `user_name`: 操作人（可选）
- `module`: 功能模块（可选）
- `operation_type`: 操作类型（可选）
- `start_date`: 开始日期（可选，格式：YYYY-MM-DD）
- `end_date`: 结束日期（可选，格式：YYYY-MM-DD）
- `page`: 页码
- `size`: 每页条数

**响应：**
```json
{
  "data": {
    "data": [
      {
        "id": "uuid-string",
        "user_id": "user-uuid",
        "user_name": "操作人姓名",
        "module": "功能模块",
        "operation_type": "操作类型",
        "operation_desc": "操作描述",
        "system_response": "成功/失败",
        "operation_time": 1704067200
      }
    ],
    "total": 100,
    "page": 1,
    "size": 10,
    "pages": 10
  }
}
```

### 5. 模块配置

#### 支持的功能模块
- 系统登录
- 用户中心
- 仪表盘
- AI模型开发
- 虚拟筛选
- 任务管理
- 数据管理
- 智能问答
- AI智能代理
- 知识库管理
- 组织用户
- 操作日志

#### 操作类型映射
每个模块支持多种操作类型，例如：
- 系统登录：登录、登出、忘记密码
- 数据管理：创建数据集、编辑数据集、权限管理等
- 操作日志：查看操作日志、导出操作日志

## 配置文件

### 路径别名
在 `tsconfig.app.json` 和 `vite.config.ts` 中配置了 `@` 路径别名，指向 `src` 目录。

### API 配置
在 `src/utils/request.ts` 中配置了基础 URL，可根据实际后端地址修改。

## 开发指南

### 启动开发服务器
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 预览生产构建
```bash
npm run preview
```

## 扩展指南

### 添加新页面
1. 在 `src/pages/` 下创建页面组件
2. 在 `App.tsx` 中添加路由配置
3. 在 `MainLayout.tsx` 中添加菜单项

### 添加新的 API 服务
1. 在 `src/utils/api.ts` 中定义 API 端点
2. 在 `src/services/` 下创建对应的服务文件
3. 使用 `registerServer` 工具自动生成服务方法

### 创建自定义 Hook
参考 `src/hooks/useFetchLogList.ts` 的实现模式：
- 使用 React Query 管理数据
- 使用 useState 管理本地状态
- 使用 useCallback 优化性能

## 注意事项

1. **API 基础 URL**：需要在 `src/utils/request.ts` 中根据实际后端地址修改
2. **类型定义**：所有 API 响应应定义明确的 TypeScript 类型
3. **错误处理**：建议在 `request.ts` 中添加统一的错误处理逻辑
4. **国际化**：当前使用简单的中文翻译，可扩展为 i18n 方案

## 后续优化建议

1. 添加用户认证和权限控制
2. 实现响应式移动端布局
3. 添加更多的系统管理功能
4. 实现完整的国际化支持
5. 优化打包体积，使用动态导入
6. 添加单元测试和 E2E 测试
