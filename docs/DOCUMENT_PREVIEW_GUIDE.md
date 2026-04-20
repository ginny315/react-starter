# 文档预览系统使用指南

## 📖 概述

文档预览系统是一个完整的文件查看解决方案，支持多种文件格式的在线预览和文件上传功能。

## ✨ 功能特性

### 1. 多格式文档预览
- **PDF 文档**：支持多页浏览、翻页控制
- **Excel 表格**：支持 .xls、.xlsx 格式
- **Word 文档**：支持 .doc、.docx 格式
- **图片文件**：支持 jpg、jpeg、png、gif、bmp、webp、svg

### 2. 文件上传功能
- 拖拽上传
- 点击选择上传
- 多文件同时上传
- 文件大小限制
- 文件类型限制
- 实时预览

## 🚀 快速开始

### 安装依赖

```bash
npm install @js-preview/excel react-pdf mammoth
```

### 基础使用

#### 1. 文档预览组件

```tsx
import { DocumentViewer } from '@/components/document-viewer';

function App() {
  return (
    <DocumentViewer
      fileUrl="/path/to/document.pdf"
      fileName="示例文档.pdf"
      width="100%"
      height="600px"
    />
  );
}
```

#### 2. 文件上传组件

```tsx
import { FileUploader } from '@/components/document-viewer';

function App() {
  return (
    <FileUploader
      accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.gif"
      maxSize={10} // MB
      maxCount={10}
      multiple={true}
      onFileChange={(files) => {
        console.log('当前文件列表:', files);
      }}
    />
  );
}
```

#### 3. 文档查看器页面

```tsx
// 路由配置
{
  path: '/document/:id',
  element: <DocumentViewerPage />,
}

// 使用
<Link to="/document/123">查看文档</Link>
```

## 📱 路由配置

### 新增路由

1. **文档查看器页面**: `/document/:id`
2. **文件上传演示页面**: `/file-upload-demo`

### 访问示例

- 文档预览：http://localhost:9222/document/sample-123
- 文件上传：http://localhost:9222/file-upload-demo

## 🧪 测试指南

### 1. 文件上传测试

1. 访问 `/file-upload-demo` 页面
2. 准备测试文件：
   - PDF 文档（sample.pdf）
   - Excel 表格（sample.xlsx）
   - Word 文档（sample.docx）
   - 图片文件（sample.jpg）

3. 测试步骤：
   - 点击上传区域选择文件
   - 拖拽文件到上传区域
   - 测试多文件上传
   - 测试文件大小限制（超过 10MB）
   - 测试文件类型限制（不支持的格式）
   - 点击预览按钮查看文件
   - 测试删除文件功能

### 2. 文档预览测试

1. 准备测试文件（放在 `public/test-files/` 目录）：
   ```
   public/test-files/
   ├── sample.pdf
   ├── sample.xlsx
   ├── sample.docx
   └── sample.jpg
   ```

2. 测试各种格式：
   ```tsx
   // PDF 测试
   <DocumentViewer fileUrl="/test-files/sample.pdf" fileName="sample.pdf" />

   // Excel 测试
   <DocumentViewer fileUrl="/test-files/sample.xlsx" fileName="sample.xlsx" />

   // Word 测试
   <DocumentViewer fileUrl="/test-files/sample.docx" fileName="sample.docx" />

   // 图片测试
   <DocumentViewer fileUrl="/test-files/sample.jpg" fileName="sample.jpg" />
   ```

### 3. 错误处理测试

- 测试不存在的文件 URL
- 测试损坏的文件
- 测试网络错误
- 测试权限错误

## 🔧 配置选项

### DocumentViewer Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| fileUrl | string | - | 文件 URL（必填） |
| fileName | string | - | 文件名 |
| fileType | DocumentType | 自动检测 | 文件类型 |
| width | number \| string | '100%' | 容器宽度 |
| height | number \| string | '600px' | 容器高度 |

### FileUploader Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| accept | string | 详见默认值 | 接受的文件类型 |
| maxSize | number | 10 | 最大文件大小（MB） |
| maxCount | number | 10 | 最大文件数量 |
| multiple | boolean | true | 是否支持多文件上传 |
| onFileChange | function | - | 文件列表变化回调 |
| customRequest | function | - | 自定义上传函数 |

## 🎨 样式定制

所有组件都有对应的 CSS 文件，可以根据需要进行样式定制：

- `DocumentViewer.css`: 主预览器样式
- `PdfViewer.css`: PDF 预览器样式
- `ExcelViewer.css`: Excel 预览器样式
- `WordViewer.css`: Word 预览器样式
- `ImageViewer.css`: 图片预览器样式
- `FileUploader.css`: 文件上传组件样式

## 📝 注意事项

### PDF 预览
- 使用了 CDN 加载 PDF.js worker
- 需要网络连接才能正常使用
- 可以配置本地 worker 路径

### Excel 预览
- 依赖 `@js-preview/excel` 库
- 支持复杂的 Excel 格式
- 大文件加载可能较慢

### Word 预览
- 使用 `mammoth` 库转换 Word 为 HTML
- 支持基本的 Word 格式
- 复杂格式可能有差异

### 图片预览
- 使用 Ant Design 的 Image 组件
- 支持缩放、旋转等操作
- 支持图片懒加载

## 🚨 常见问题

### 1. PDF 无法显示
**问题**: PDF 文件无法预览
**解决**: 检查 PDF.js worker 是否正确加载，检查控制台错误信息

### 2. Excel 显示异常
**问题**: Excel 格式显示不正确
**解决**: 确认文件格式是否支持，检查文件是否损坏

### 3. Word 转换失败
**问题**: Word 文档无法预览
**解决**: 确认文件格式是否正确，检查文件大小限制

### 4. 图片加载失败
**问题**: 图片无法显示
**解决**: 检查图片 URL 是否正确，检查网络连接

## 🔗 相关链接

- [react-pdf 文档](https://github.com/wojtekmaj/react-pdf)
- [@js-preview/excel 文档](https://github.com/js-preview/js-preview)
- [mammoth 文档](https://github.com/mwilliamson/mammoth.js)
- [Ant Design Upload](https://ant.design/components/upload)

## 📞 支持

如有问题或建议，请联系开发团队或提交 Issue。
