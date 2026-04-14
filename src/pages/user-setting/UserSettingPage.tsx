import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Card, Menu, Typography } from 'antd';
import {
  UserOutlined,
  GlobalOutlined,
  LockOutlined,
  TeamOutlined,
  SettingOutlined,
  ApiOutlined,
  MailOutlined,
  PhoneOutlined,
} from '@ant-design/icons';
import { useEffect } from 'react';

const { Title } = Typography;

const UserSettingPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: '/user-setting/profile',
      icon: <UserOutlined />,
      label: '个人资料',
    },
    {
      key: '/user-setting/locale',
      icon: <GlobalOutlined />,
      label: '语言设置',
    },
    {
      key: '/user-setting/password',
      icon: <LockOutlined />,
      label: '修改密码',
    },
    {
      key: '/user-setting/team',
      icon: <TeamOutlined />,
      label: '团队管理',
    },
    {
      key: '/user-setting/system',
      icon: <SettingOutlined />,
      label: '系统设置',
    },
    {
      key: '/user-setting/api',
      icon: <ApiOutlined />,
      label: 'API密钥',
    },
    {
      key: '/user-setting/email',
      icon: <MailOutlined />,
      label: '邮箱设置',
    },
    {
      key: '/user-setting/phone',
      icon: <PhoneOutlined />,
      label: '手机设置',
    },
  ];

  useEffect(() => {
    // 如果在 /user-setting 根路径，重定向到 profile
    if (location.pathname === '/user-setting') {
      navigate('/user-setting/profile', { replace: true });
    }
  }, [location.pathname, navigate]);

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  // 获取当前选中的菜单项
  const selectedKey = location.pathname;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <Title level={2} className="mb-6">
        用户设置
      </Title>

      <div className="flex gap-6">
        {/* 左侧菜单 */}
        <Card className="w-64 h-fit">
          <Menu
            mode="vertical"
            selectedKeys={[selectedKey]}
            items={menuItems}
            onClick={handleMenuClick}
          />
        </Card>

        {/* 右侧内容 */}
        <div className="flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default UserSettingPage;
