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
import { useTranslate } from '@/hooks/common-hooks';
import './UserSettingPage.css';

const { Title } = Typography;

const UserSettingPage = () => {
  const { t } = useTranslate();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: '/user-setting/profile',
      icon: <UserOutlined />,
      label: t('userSetting.profile'),
    },
    {
      key: '/user-setting/locale',
      icon: <GlobalOutlined />,
      label: t('userSetting.locale'),
    },
    {
      key: '/user-setting/password',
      icon: <LockOutlined />,
      label: t('userSetting.password'),
    },
    {
      key: '/user-setting/team',
      icon: <TeamOutlined />,
      label: t('userSetting.team'),
    },
    {
      key: '/user-setting/system',
      icon: <SettingOutlined />,
      label: t('userSetting.system'),
    },
    {
      key: '/user-setting/api',
      icon: <ApiOutlined />,
      label: t('userSetting.apiKey'),
    },
    {
      key: '/user-setting/email',
      icon: <MailOutlined />,
      label: t('userSetting.email'),
    },
    {
      key: '/user-setting/phone',
      icon: <PhoneOutlined />,
      label: t('userSetting.phone'),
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
    <div className="user-setting-page">
      <Title level={2} className="user-setting-title">
        {t('userSetting.title')}
      </Title>

      <div className="user-setting-layout">
        {/* 左侧菜单 */}
        <Card className="user-setting-sidebar">
          <Menu
            mode="vertical"
            selectedKeys={[selectedKey]}
            items={menuItems}
            onClick={handleMenuClick}
            className="user-setting-menu"
          />
        </Card>

        {/* 右侧内容 */}
        <div className="user-setting-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default UserSettingPage;
