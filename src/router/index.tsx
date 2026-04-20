import { createBrowserRouter, Navigate } from 'react-router-dom';
import AuthGuard from '@/components/AuthGuard';
import MainLayout from '@/layouts/MainLayout';

// 直接导入，不使用 lazy loading
import DashboardPage from '@/pages/DashboardPage';
import LogPage from '@/pages/LogPage';
import LoginPage from '@/pages/LoginPage';
import CallbackPage from '@/pages/CallbackPage';
import NotFoundPage from '@/pages/NotFoundPage';
import ForbiddenPage from '@/pages/ForbiddenPage';
import ChatPage from '@/pages/chat/ChatPage';
import AnalysisPage from '@/pages/analysis/AnalysisPage';
import AnalysisPage2 from '@/pages/analysis2/AnalysisPage2';
import DebugTestPage from '@/pages/analysis/debug-test';
import ModelSettingPage from '@/pages/system-manage/model-setting/ModelSettingPage';
import OrganizationManagePage from '@/pages/system-manage/organization-manage/OrganizationManagePage';
import FunLayerManagePage from '@/pages/system-manage/fun-layer-manage/FunLayerManagePage';
import ModelVersionsPage from '@/pages/system-manage/model-versions/ModelVersionsPage';
import VcTemplatesPage from '@/pages/system-manage/vc-templates/VcTemplatesPage';
import UserSettingPage from '@/pages/user-setting/UserSettingPage';
import ProfilePage from '@/pages/user-setting/setting-profile/ProfilePage';
import LocalePage from '@/pages/user-setting/setting-locale/LocalePage';
import PasswordPage from '@/pages/user-setting/setting-password/PasswordPage';
import TeamPage from '@/pages/user-setting/setting-team/TeamPage';
import SystemPage from '@/pages/user-setting/setting-system/SystemPage';
import ApiPage from '@/pages/user-setting/setting-api/ApiPage';
import EmailPage from '@/pages/user-setting/setting-email/EmailPage';
import PhonePage from '@/pages/user-setting/setting-phone/PhonePage';
import KnowledgePage from '@/pages/knowledge/KnowledgePage';
import AddKnowledgePage from '@/pages/add-knowledge/index';
import KnowledgeDataset from '@/pages/add-knowledge/components/knowledge-dataset';
import KnowledgeSetting from '@/pages/add-knowledge/components/knowledge-setting';
import KnowledgeTesting from '@/pages/add-knowledge/components/knowledge-testing';
// 修复导入方式 - 使用命名导入
import { DocumentViewerPage } from '@/pages/document-viewer';
import { FileUploadDemoPage } from '@/pages/file-upload';
import { FileManagerPage } from '@/pages/file-manager';
import { ProDemoPage } from '@/pages/pro-demo';
import TaskManagementPage from '@/pages/task-management/TaskManagementPage';
import TaskDetail from '@/pages/task-management/components/TaskDetail';
import DataManagementPage from '@/pages/data-management/DataManagementPage';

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
      {
        path: 'file-upload-demo',
        element: <FileUploadDemoPage />,
      },
      {
        path: 'file-manager',
        element: <FileManagerPage />,
      },
      // 工作流编排暂时禁用
      // {
      //   path: 'flow',
      //   element: <FlowPage />,
      // },
      {
        path: 'pro-demo',
        element: <ProDemoPage />,
      },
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