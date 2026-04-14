// Logto配置 - 导出函数，在组件渲染时才调用（避免模块导入时执行）
export const getLogtoConfig = () => {
  // 检查配置是否已加载
  if (!window.APP_CONFIG) {
    console.error('❌ APP_CONFIG not found! Make sure config.js is loaded.');
    throw new Error('APP_CONFIG not loaded. Please check if config.js exists in public/ folder.');
  }

  if (!window.APP_CONFIG.logto) {
    console.error('❌ APP_CONFIG.logto not found!', window.APP_CONFIG);
    throw new Error('APP_CONFIG.logto is undefined. Please check config.js format.');
  }

  return {
    endpoint: window.APP_CONFIG.logto.endpoint,
    appId: window.APP_CONFIG.logto.appId,
    resources: window.APP_CONFIG.logto.resources,
    baseUrl: window.APP_CONFIG.localUrl,
    callbackUrl: window.APP_CONFIG.localUrl + '/callback',
    logoutRedirectUrl: window.APP_CONFIG.localUrl + '/login',
  };
};

