import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import enUS from 'antd/locale/en_US'
import { LogtoProvider, UserScope } from '@logto/react'
import './index.css'
// import './styles/theme.css' // 旧主题系统，已废弃，使用莫兰迪主题替代
import './styles/morandi.css'
import './styles/components.css'
import App from './App.tsx'
import { AuthProvider } from './contexts/AuthContext'
import { DEFAULT_AUTH_CONFIG } from './config/auth-config'
import { getLogtoConfig } from './config/logto-config'
import { antdThemeConfig } from './utils/theme'
import './i18n' // 初始化 i18n
import i18n from './i18n/config'

// 创建 React Query 客户端
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5分钟
    },
  },
})

// 内层组件（参考 sunera 项目 app.tsx 的 Root 组件）
function Root({ children }: { children: React.ReactNode }) {
  // 在组件渲染时才读取配置，确保 window.APP_CONFIG 已加载
  const logtoConfig = getLogtoConfig();

  // 简单的语言包选择 - 直接读取 i18n 语言
  const getAntdLocale = () => {
    try {
      return i18n.language === 'en-US' ? enUS : zhCN;
    } catch {
      return zhCN; // 如果出错，默认使用中文
    }
  };

  const config: any = {
    endpoint: logtoConfig.endpoint,
    appId: logtoConfig.appId,
    resources: logtoConfig.resources,
    scopes: [
      'all',
      UserScope.Email,
      UserScope.Phone,
      UserScope.CustomData,
      UserScope.Identities,
      UserScope.Organizations,
      UserScope.Profile,
      UserScope.Roles,
      UserScope.OrganizationRoles,
    ],
  };

  return (
    <ConfigProvider
      locale={getAntdLocale()}
      theme={antdThemeConfig}
    >
      {DEFAULT_AUTH_CONFIG.type === 'logto' ? (
        <LogtoProvider config={config}>
          {children}
        </LogtoProvider>
      ) : (
        <>{children}</>
      )}
    </ConfigProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Root>
        <AuthProvider>
          <App />
        </AuthProvider>
      </Root>
    </QueryClientProvider>
  </StrictMode>,
)
