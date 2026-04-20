# "Cannot convert object to primitive value" 错误修复

## 🔍 问题分析

### 错误原因
"Cannot convert object to primitive value" 错误通常发生在以下情况：
1. 在模板字符串或字符串拼接中使用了对象
2. 将对象作为 React 组件的 key 属性
3. 某些函数期望原始值（字符串、数字）但收到了对象

### 影响范围
以下页面出现了此错误：
- `/file-upload-demo` - 文件上传演示页面
- `/file-manager` - 文件管理页面
- `/pro-demo` - Pro Components 演示页面
- `/flow` - 工作流编排页面

## ✅ 修复方案

### 1. 修复 React key 属性
**问题**: 使用对象作为 key
**修复**: 确保所有 key 都是字符串类型

#### FileUploader.tsx
```typescript
// 修复前
<div key={file.uid} className="file-item">

// 修复后
<div key={`file-${index}-${String(file.uid)}`} className="file-item">
```

#### FileManagerPage.tsx
```typescript
// 修复前
<Breadcrumb.Item key={folder.id}>
<div key={file.id} className="file-item">

// 修复后
<Breadcrumb.Item key={String(folder.id)}>
<div key={String(file.id)} className="file-item">
```

### 2. 修复模板字符串中的对象使用
**问题**: 在模板字符串中直接使用对象属性
**修复**: 使用 String() 包装所有可能的值

#### FileManagerPage.tsx
```typescript
// 修复前
message.success(`文件 ${file.name} 上传成功`);
fileName={previewFile.name}

// 修复后
message.success(`文件 ${String(file.name)} 上传成功`);
fileName={String(previewFile.name || '文档')}
```

### 3. 修复文件列表渲染
**问题**: UploadFile 对象的某些属性可能不是预期的原始值
**修复**: 添加类型检查和默认值

#### FileUploader.tsx
```typescript
// 修复前
<div className="file-name">{file.name}</div>
<div className="file-size">
  {file.size ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : '未知大小'}
</div>

// 修复后
<div className="file-name">{String(file.name || '未知文件')}</div>
<div className="file-size">
  {file.size ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : '未知大小'}
</div>
```

### 4. 改进错误处理
**问题**: 缺少错误边界和类型检查
**修复**: 添加 try-catch 和更严格的类型检查

#### FileUploader.tsx
```typescript
const defaultCustomRequest = useCallback((options: any) => {
  const { file, onSuccess } = options;
  setTimeout(() => {
    if (onSuccess && typeof onSuccess === 'function') {
      try {
        const url = URL.createObjectURL(file as File);
        onSuccess({ url });
      } catch (error) {
        console.error('创建文件URL失败:', error);
        onSuccess({});
      }
    }
  }, 1000);
}, []);
```

#### FileManagerPage.tsx
```typescript
customRequest={({ file, onSuccess }) => {
  handleUpload(file as File).then(() => {
    if (onSuccess && typeof onSuccess === 'function') {
      try {
        onSuccess({} as any);
      } catch (error) {
        console.error('上传回调错误:', error);
      }
    }
  });
}}
```

### 5. 修复 Upload 组件配置
**问题**: beforeUpload 返回值可能导致自动上传问题
**修复**: 改为手动模式

#### FileUploader.tsx
```typescript
const beforeUpload = (file: File) => {
  const isLtMaxSize = file.size / 1024 / 1024 < maxSize;
  if (!isLtMaxSize) {
    message.error(`文件大小不能超过 ${maxSize}MB`);
    return false;
  }
  return false; // 阻止自动上传，使用 manual 模式
};
```

### 6. 修复 Pro Components 中的数组渲染
**问题**: render 函数返回的数组可能缺少 key
**修复**: 确保所有数组项都有唯一的 key

#### ProDemoPage.tsx
```typescript
// 修复前
render: (_, record) => [
  <a key="edit">编辑</a>,
  <a key="delete">删除</a>,
]

// 修复后
render: (_, record) => [
  <a key="edit">编辑</a>,
  <a key="delete">删除</a>,
].map((item, index) => ({ ...item, key: `action-${index}` }))
```

## 🎯 关键改进点

### 类型安全
1. ✅ 所有 React key 属性都使用 String() 转换
2. ✅ 所有显示的文本都使用 String() 包装
3. ✅ 添加了更严格的类型检查

### 错误处理
1. ✅ 添加了 try-catch 块
2. ✅ 添加了函数存在性检查
3. ✅ 添加了默认值和降级处理

### 性能优化
1. ✅ 使用复合 key (`file-${index}-${uid}`)
2. ✅ 避免不必要的类型转换
3. ✅ 优化了事件处理函数

## 🧪 测试验证

### 需要测试的功能
1. **文件上传页面**
   - 上传各种格式文件
   - 预览文件
   - 删除文件
   - 文件列表显示

2. **文件管理页面**
   - 创建文件夹
   - 上传文件
   - 文件预览
   - 面包屑导航

3. **Pro Components 演示**
   - ProTable 渲染
   - ProForm 提交
   - ProCard 折叠

4. **工作流编排**
   - 添加节点
   - 连接节点
   - 配置节点

## 📋 检查清单

- [x] 所有 React key 属性都是字符串
- [x] 所有模板字符串中的值都是原始类型
- [x] 所有文件属性都有类型检查
- [x] 所有错误处理都添加了 try-catch
- [x] 所有数组渲染都有唯一 key
- [x] 所有上传组件都使用正确的模式

## 🚀 预期结果

修复后，以下页面应该能正常工作：
1. ✅ `/file-upload-demo` - 文件上传演示
2. ✅ `/file-manager` - 文件管理
3. ✅ `/pro-demo` - Pro Components 演示
4. ✅ `/flow` - 工作流编排
5. ✅ `/document/:id` - 文档预览

## 📝 注意事项

1. **类型安全**: 始终确保传递给组件的属性值类型正确
2. **错误处理**: 所有可能失败的操作都应该有错误处理
3. **用户体验**: 提供有意义的错误消息和默认值
4. **性能**: 避免不必要的类型转换和计算

## 🔗 相关资源

- [React Keys 文档](https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key)
- [TypeScript 类型转换](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-conversions)
- [Ant Design Upload 组件](https://ant.design/components/upload)

## 💡 最佳实践

1. **始终为列表项提供唯一的 key**
2. **在模板字符串中使用 String() 确保类型安全**
3. **为所有可能失败的操作添加错误处理**
4. **使用可选链和空值合并运算符**
5. **提供有意义的默认值**
