import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import basicSsl from '@vitejs/plugin-basic-ssl'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    basicSsl() // 自动生成本地 HTTPS 证书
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
  },
  // 确保 config.js 被复制到 dist 目录
  publicDir: 'public',
})
