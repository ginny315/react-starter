import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import basicSsl from '@vitejs/plugin-basic-ssl'
import { visualizer } from 'rollup-plugin-visualizer'
import AutoImport from 'unplugin-auto-import/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      // 开启 React Fast Refresh (HMR)
      jsxImportSource: undefined, // 使用默认配置
    }),
    basicSsl(), // 自动生成本地 HTTPS 证书
    AutoImport({
      // 自动导入的配置
      imports: [
        'react',
        {
          'react-router-dom': [
            'useNavigate',
            'useLocation',
            'useParams',
            'Outlet',
            'Link',
            'NavLink',
          ],
        },
        {
          'antd': [
            'Button',
            'Input',
            'Form',
            'Modal',
            'Table',
            'Card',
            'Space',
            'Typography',
            'Row',
            'Col',
            'Layout',
            'Menu',
            'Dropdown',
            'Select',
            'DatePicker',
            'TimePicker',
            'message',
            'notification',
          ],
        },
      ],
      // 自动导入的目录
      dirs: [
        'src/hooks',
        'src/utils',
      ],
      // 生成类型声明文件
      dts: 'src/auto-imports.d.ts',
      // 自动导入的文件后缀
      include: [
        /\.[jt]sx?$/,
        /\.mdx$/,
      ],
    }),
    visualizer({
      open: false,
      filename: 'dist/stats.html',
      gzipSize: true,
      brotliSize: true,
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
        modifyVars: {
          '@primary-color': '#273c2c',
          '@success-color': '#d3c1d2',
          '@warning-color': '#939196',
          '@error-color': '#273c2c',
          '@info-color': '#626868',
          '@border-color-base': '#d3c1d2',
          '@font-size-base': '16px',
          '@border-radius-base': '8px',
        },
      },
    },
  },
  server: {
    port: 9222,
    host: true,
    // HTTPS 由 basicSsl 插件自动配置
    strictPort: false, // 如果端口被占用，自动尝试下一个可用端口
    hmr: true, // 开启热模块替换
    watch: {
      // 监听文件变化
      usePolling: false, // 不使用轮询，使用原生文件系统监听
      interval: 100, // 轮询间隔（如果使用轮询）
    },
  },
  // 确保 config.js 被复制到 dist 目录
  publicDir: 'public',
  optimizeDeps: {
    // 依赖预构建配置
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'antd',
      'axios',
      'lodash',
      'dayjs',
    ],
    // 排除预构建的包
    exclude: [],
  },
  build: {
    // 启用源代码映射
    sourcemap: false,
    // 设置 chunk 大小警告阈值
    chunkSizeWarningLimit: 1000,
    // 输出目录
    outDir: 'dist',
    // 静态资源目录
    assetsDir: 'assets',
    // 分包策略
    rollupOptions: {
      output: {
        // 分包配置
        manualChunks: (id: string) => {
          // React 相关
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/') || id.includes('node_modules/react-router-dom/')) {
            return 'react-vendor';
          }
          // UI 组件库
          if (id.includes('node_modules/antd/') || id.includes('node_modules/@radix-ui/')) {
            return 'ui-vendor';
          }
          // 工具库
          if (id.includes('node_modules/axios/') || id.includes('node_modules/lodash/') || id.includes('node_modules/dayjs/')) {
            return 'utils-vendor';
          }
        },
      },
    },
    // 压缩配置
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    } as any,
  },
})
