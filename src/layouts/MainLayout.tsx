import { Layout, Menu } from 'antd';
import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from './Header';
import { loadIcon } from '@/utils/icon-loader';
import styles from './MainLayout.module.css';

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
        loadIcon('MessageOutlined'),
        loadIcon('BarChartOutlined'),
        loadIcon('DatabaseOutlined'),
        loadIcon('CalendarOutlined'),
        loadIcon('FolderOutlined'),
        loadIcon('LaptopOutlined'),
        loadIcon('UserOutlined'),
      ]);

      const [
        DashboardIcon,
        MessageIcon,
        BarChartIcon,
        DatabaseIcon,
        CalendarIcon,
        FolderIcon,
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
          key: '/chat',
          icon: React.createElement(MessageIcon),
          label: 'AI对话',
          path: '/chat',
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
          key: '/task-management',
          icon: React.createElement(CalendarIcon),
          label: '任务管理',
          path: '/task-management',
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
    <Layout className={styles.mainLayout}>
      <Layout>
        <Header
          collapsed={collapsed}
          setCollapsed={setCollapsed}
        />
        <Layout>
          <Sider
            width={240}
            theme="light"
            className={collapsed ? styles.siderCollapsed : styles.sider}
            style={{
              overflow: 'auto',
              height: 'calc(100vh - 64px)',
              transition: 'all 0.3s ease',
            }}
            trigger={null}
            collapsible
            collapsed={collapsed}
          >
            <div style={{ padding: '16px 0' }}>
              <Menu
                mode="inline"
                theme="light"
                selectedKeys={getSelectedKeys()}
                defaultOpenKeys={getOpenKeys()}
                className={styles.menu}
                items={menuItems}
                onClick={handleMenuClick}
                style={{ borderRight: 0 }}
              />
            </div>
          </Sider>
          <Layout className={collapsed ? `${styles.content} ${styles.contentCollapsed}` : styles.content}>
            <Content
              style={{
                padding: '24px',
                minHeight: 400,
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
