/**
 * 应用配置文件
 * 复制此文件到 public/config.js 并修改为你的实际配置
 */

window.APP_CONFIG = {
  // 本地开发服务器地址
  localUrl: 'http://localhost:9222',

  // Logto 配置
  logto: {
    // Logto 服务器端点（替换为你的 Logto 服务器地址）
    endpoint: 'https://your-logto-endpoint.logto.app',

    // 应用 ID（在 Logto 控制台创建应用后获取）
    appId: 'your-app-id',

    // API 资源标识符（可选）
    resources: [
      'https://your-api-resource',
    ],
  },
};
