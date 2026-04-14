import { Layout, Menu } from 'antd';
import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from './Header';
import { loadIcon } from '@/utils/icon-loader';

const { Content, Sider } = Layout;

const MainLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [menuItems, setMenuItems] = useState<any[]>([]);

  useEffect(() => {
    // 懒加载所有图标并生成菜单
    const loadMenuIcons = async () => {
      const icons = await Promise.all([
        loadIcon('DashboardOutlined'),
        loadIcon('BarChartOutlined'),
        loadIcon('ExperimentOutlined'),
        loadIcon('CalendarOutlined'),
        loadIcon('FilterOutlined'),
        loadIcon('FolderOutlined'),
        loadIcon('DatabaseOutlined'),
        loadIcon('LaptopOutlined'),
        loadIcon('UserOutlined'),
      ]);

      const [
        DashboardIcon,
        BarChartIcon,
        ExperimentIcon,
        CalendarIcon,
        FilterIcon,
        FolderIcon,
        DatabaseIcon,
        LaptopIcon,
        UserIcon,
      ] = icons;

      setMenuItems([
        {
          key: '/dashboard',
          icon: React.createElement(DashboardIcon),
          label: '仪表盘',
          path: '/dashboard',
        },
        {
          key: '/analysis',
          icon: React.createElement(BarChartIcon),
          label: '数据分析',
          path: '/analysis',
        },
        {
          key: '/knowledge',
          icon: React.createElement(DatabaseIcon),
          label: '知识库管理',
          path: '/knowledge',
        },
        {
          key: '/prediction',
          icon: React.createElement(ExperimentIcon),
          label: 'AI模型开发',
          path: '/prediction',
          children: [
            { key: '/prediction/molecular', label: '分子预测', path: '/prediction/molecular' },
            { key: '/prediction/device', label: '设备性能', path: '/prediction/device' },
          ],
        },
        {
          key: '/task-management',
          icon: React.createElement(CalendarIcon),
          label: '任务管理',
          path: '/task-management',
        },
        {
          key: '/virtual-screening',
          icon: React.createElement(FilterIcon),
          label: '虚拟筛选',
          path: '/virtual-screening',
        },
        {
          key: '/data-management',
          icon: React.createElement(FolderIcon),
          label: '数据管理',
          path: '/data-management',
        },
        {
          key: '/sys-manage',
          icon: React.createElement(LaptopIcon),
          label: '系统管理',
          children: [
            { key: '/sys-manage/model-setting', label: '模型设置', path: '/sys-manage/model-setting' },
            { key: '/sys-manage/organization-manage', label: '组织管理', path: '/sys-manage/organization-manage' },
            { key: '/sys-manage/fun-layer-manage', label: '功能层管理', path: '/sys-manage/fun-layer-manage' },
            { key: '/sys-manage/model-versions', label: '模型版本', path: '/sys-manage/model-versions' },
            { key: '/sys-manage/vc-templates', label: '虚拟筛选模板', path: '/sys-manage/vc-templates' },
            { key: '/sys-manage/log', label: '操作日志', path: '/log' },
          ],
        },
        {
          key: '/user-setting',
          icon: React.createElement(UserIcon),
          label: '用户设置',
          path: '/user-setting',
        },
      ]);
    };

    loadMenuIcons();
  }, []);

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  const getSelectedKeys = (): string[] => {
    const path = location.pathname;
    const exactMatch = menuItems.find((item) => item.path === path);
    if (exactMatch) {
      return [exactMatch.key];
    }
    for (const item of menuItems) {
      if (item.children) {
        const childMatch = item.children.find((child: any) => child.path === path);
        if (childMatch) {
          return [item.key, childMatch.key];
        }
      }
    }
    return [path];
  };

  const getOpenKeys = (): string[] => {
    const path = location.pathname;
    for (const item of menuItems) {
      if (item.children) {
        const childMatch = item.children.find((child: any) => path.startsWith(child.path));
        if (childMatch) {
          return [item.key];
        }
      }
    }
    return [];
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Layout>
        <Header
          collapsed={collapsed}
          setCollapsed={setCollapsed}
        />
        <Layout>
          <Sider
            width={collapsed ? 80 : 200}
            theme="light"
            style={{ overflow: 'auto', height: 'calc(100vh - 64px)' }}
            trigger={null}
            collapsible
            collapsed={collapsed}
          >
            <Menu
              mode="inline"
              theme="light"
              selectedKeys={getSelectedKeys()}
              defaultOpenKeys={getOpenKeys()}
              style={{ height: '100%', borderRight: 0 }}
              items={menuItems}
              onClick={handleMenuClick}
            />
          </Sider>
          <Layout style={{ padding: 20 }}>
            <Content
              style={{
                minHeight: 280,
                borderRadius: 8,
                padding: 24,
                overflow: 'auto',
                background: 'transparent',
              }}
            >
              <Outlet />
            </Content>
          </Layout>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
