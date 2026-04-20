import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy } from 'react';
import AuthGuard from '@/components/AuthGuard';
import MainLayout from '@/layouts/MainLayout';

// 懒加载页面组件
const DashboardPage = lazy(() => import('@/pages/DashboardPage'));
const LogPage = lazy(() => import('@/pages/LogPage'));
const LoginPage = lazy(() => import('@/pages/LoginPage'));
const CallbackPage = lazy(() => import('@/pages/CallbackPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));
const ForbiddenPage = lazy(() => import('@/pages/ForbiddenPage'));

// 聊天/对话页面
const ChatPage = lazy(() => import('@/pages/chat/ChatPage'));

// 数据分析页面
const AnalysisPage = lazy(() => import('@/pages/analysis/AnalysisPage'));
const AnalysisPage2 = lazy(() => import('@/pages/analysis2/AnalysisPage2'));
const DebugTestPage = lazy(() => import('@/pages/analysis/debug-test'));

// 系统管理页面
const ModelSettingPage = lazy(() => import('@/pages/system-manage/model-setting/ModelSettingPage'));
const OrganizationManagePage = lazy(() => import('@/pages/system-manage/organization-manage/OrganizationManagePage'));
const FunLayerManagePage = lazy(() => import('@/pages/system-manage/fun-layer-manage/FunLayerManagePage'));
const ModelVersionsPage = lazy(() => import('@/pages/system-manage/model-versions/ModelVersionsPage'));
const VcTemplatesPage = lazy(() => import('@/pages/system-manage/vc-templates/VcTemplatesPage'));

// 用户设置页面
const UserSettingPage = lazy(() => import('@/pages/user-setting/UserSettingPage'));
const ProfilePage = lazy(() => import('@/pages/user-setting/setting-profile/ProfilePage'));
const LocalePage = lazy(() => import('@/pages/user-setting/setting-locale/LocalePage'));
const PasswordPage = lazy(() => import('@/pages/user-setting/setting-password/PasswordPage'));
const TeamPage = lazy(() => import('@/pages/user-setting/setting-team/TeamPage'));
const SystemPage = lazy(() => import('@/pages/user-setting/setting-system/SystemPage'));
const ApiPage = lazy(() => import('@/pages/user-setting/setting-api/ApiPage'));
const EmailPage = lazy(() => import('@/pages/user-setting/setting-email/EmailPage'));
const PhonePage = lazy(() => import('@/pages/user-setting/setting-phone/PhonePage'));

// 知识库管理页面
const KnowledgePage = lazy(() => import('@/pages/knowledge/KnowledgePage'));
const AddKnowledgePage = lazy(() => import('@/pages/add-knowledge/index'));
const KnowledgeDataset = lazy(() => import('@/pages/add-knowledge/components/knowledge-dataset'));
const KnowledgeSetting = lazy(() => import('@/pages/add-knowledge/components/knowledge-setting'));
const KnowledgeTesting = lazy(() => import('@/pages/add-knowledge/components/knowledge-testing'));

// 文档查看器页面
const DocumentViewerPage = lazy(() => import('@/pages/document-viewer'));

// 以下页面暂时禁用，存在导入问题
// const FileUploadDemoPage = lazy(() => import('@/pages/file-upload'));
// const FileManagerPage = lazy(() => import('@/pages/file-manager'));
// const FlowPage = lazy(() => import('@/pages/flow'));
// const ProDemoPage = lazy(() => import('@/pages/pro-demo'));

// 任务管理页面
const TaskManagementPage = lazy(() => import('@/pages/task-management/TaskManagementPage'));
const TaskDetail = lazy(() => import('@/pages/task-management/components/TaskDetail'));

// 数据管理页面
const DataManagementPage = lazy(() => import('@/pages/data-management/DataManagementPage'));

// 路由配置
const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/callback',
    element: <CallbackPage />,
  },
  {
    path: '/',
    element: (
      <AuthGuard requireAuth>
        <MainLayout />
      </AuthGuard>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <DashboardPage />,
      },
      {
        path: 'chat',
        element: <ChatPage />,
      },
      {
        path: 'chat/:conversationId',
        element: <ChatPage />,
      },
      {
        path: 'analysis',
        element: <AnalysisPage />,
      },
      {
        path: 'analysis2',
        element: <AnalysisPage2 />,
      },
      {
        path: 'analysis-debug',
        element: <DebugTestPage />,
      },
      // 系统管理模块
      {
        path: 'sys-manage/model-setting',
        element: (
          <AuthGuard requireAuth requireOrgAdmin>
            <ModelSettingPage />
          </AuthGuard>
        ),
      },
      {
        path: 'sys-manage/organization-manage',
        element: (
          <AuthGuard requireAuth requireOrgAdmin>
            <OrganizationManagePage />
          </AuthGuard>
        ),
      },
      {
        path: 'sys-manage/fun-layer-manage',
        element: (
          <AuthGuard requireAuth requireOrgAdmin>
            <FunLayerManagePage />
          </AuthGuard>
        ),
      },
      {
        path: 'sys-manage/model-versions',
        element: (
          <AuthGuard requireAuth requireOrgAdmin>
            <ModelVersionsPage />
          </AuthGuard>
        ),
      },
      {
        path: 'sys-manage/vc-templates',
        element: (
          <AuthGuard requireAuth requireOrgAdmin>
            <VcTemplatesPage />
          </AuthGuard>
        ),
      },
      // 用户设置模块
      {
        path: 'user-setting',
        element: <UserSettingPage />,
        children: [
          {
            path: 'profile',
            element: <ProfilePage />,
          },
          {
            path: 'locale',
            element: <LocalePage />,
          },
          {
            path: 'password',
            element: <PasswordPage />,
          },
          {
            path: 'team',
            element: <TeamPage />,
          },
          {
            path: 'system',
            element: <SystemPage />,
          },
          {
            path: 'api',
            element: <ApiPage />,
          },
          {
            path: 'email',
            element: <EmailPage />,
          },
          {
            path: 'phone',
            element: <PhonePage />,
          },
        ],
      },
      // 知识库管理模块
      {
        path: 'knowledge',
        element: <KnowledgePage />,
      },
      {
        path: 'knowledge/:id',
        element: <AddKnowledgePage />,
        children: [
          {
            path: 'dataset',
            element: <KnowledgeDataset />,
          },
          {
            path: 'configuration',
            element: <KnowledgeSetting />,
          },
          {
            path: 'testing',
            element: <KnowledgeTesting />,
          },
        ],
      },
      // 任务管理模块
      {
        path: 'task-management',
        element: <TaskManagementPage />,
      },
      {
        path: 'task-management/ts-detail/:id',
        element: <TaskDetail />,
      },
      // 数据管理模块
      {
        path: 'data-management',
        element: <DataManagementPage />,
      },
      {
        path: 'log',
        element: (
          <AuthGuard
            requireAuth
            requireOrgAdmin
          >
            <LogPage />
          </AuthGuard>
        ),
      },
      // 以下路由暂时禁用
      // {
      //   path: 'file-upload-demo',
      //   element: <FileUploadDemoPage />,
      // },
      // {
      //   path: 'file-manager',
      //   element: <FileManagerPage />,
      // },
      // {
      //   path: 'flow',
      //   element: <FlowPage />,
      // },
      // {
      //   path: 'pro-demo',
      //   element: <ProDemoPage />,
      // },
    ],
  },
  {
    path: '/403',
    element: <ForbiddenPage />,
  },
  {
    path: '/404',
    element: <NotFoundPage />,
  },
  {
    path: '/document/:id',
    element: <DocumentViewerPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);

export default router;