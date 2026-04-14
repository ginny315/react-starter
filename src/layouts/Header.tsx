import React, { useState, useEffect } from 'react';
import { Layout, Typography, Dropdown, Space, Avatar } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { COLORS } from '@/utils/theme';
import { loadIcon } from '@/utils/icon-loader';

const { Header: AntHeader } = Layout;
const { Title, Text } = Typography;

interface HeaderProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  isMobile?: boolean;
  onMobileMenuClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  collapsed,
  setCollapsed,
  isMobile = false,
  onMobileMenuClick,
}) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [MenuIcon, setMenuIcon] = useState<React.ComponentType<any> | null>(null);
  const [UserIcon, setUserIcon] = useState<React.ComponentType<any> | null>(null);
  const [LogoutIcon, setLogoutIcon] = useState<React.ComponentType<any> | null>(null);
  const [SettingIcon, setSettingIcon] = useState<React.ComponentType<any> | null>(null);

  // 懒加载图标
  useEffect(() => {
    loadIcon('MenuOutlined').then(setMenuIcon);
    loadIcon('UserOutlined').then(setUserIcon);
    loadIcon('LogoutOutlined').then(setLogoutIcon);
    loadIcon('SettingOutlined').then(setSettingIcon);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    {
      key: 'profile',
      icon: UserIcon ? <UserIcon /> : null,
      label: '个人信息',
      onClick: () => navigate('/profile'),
    },
    {
      key: 'settings',
      icon: SettingIcon ? <SettingIcon /> : null,
      label: '设置',
      onClick: () => navigate('/settings'),
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: LogoutIcon ? <LogoutIcon /> : null,
      label: '退出登录',
      onClick: handleLogout,
      danger: true,
    },
  ];

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    background: COLORS.primary,
    height: 64,
    borderBottom: `1px solid ${COLORS.borderLight}`,
    color: '#fff',
  };

  const leftSectionStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
  };

  const menuButtonStyle: React.CSSProperties = {
    fontSize: 20,
    marginRight: 16,
    color: '#fff',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
  };

  const titleStyle: React.CSSProperties = {
    margin: 0,
    color: '#fff',
    fontWeight: 600,
  };

  const dropdownTriggerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    padding: '4px 12px',
    borderRadius: 8,
    transition: 'background-color 0.15s ease',
  };

  const avatarStyle: React.CSSProperties = {
    backgroundColor: COLORS.bgPrimary,
    color: COLORS.primary,
    marginRight: 8,
  };

  return (
    <AntHeader style={headerStyle}>
      <div style={leftSectionStyle}>
        {isMobile ? (
          <div
            onClick={onMobileMenuClick}
            style={menuButtonStyle}
          >
            {MenuIcon && <MenuIcon />}
          </div>
        ) : (
          <div
            onClick={() => setCollapsed(!collapsed)}
            style={menuButtonStyle}
          >
            {MenuIcon && <MenuIcon />}
          </div>
        )}
        <Title level={4} style={titleStyle}>
          系统管理平台
        </Title>
      </div>

      <Space>
        <Dropdown
          menu={{ items: menuItems }}
          placement="bottomRight"
          trigger={['click']}
        >
          <div
            style={dropdownTriggerStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <Avatar
              size="small"
              icon={UserIcon ? <UserIcon /> : null}
              style={avatarStyle}
            />
            <Text style={{ color: '#fff' }}>{user?.username || '用户'}</Text>
          </div>
        </Dropdown>
      </Space>
    </AntHeader>
  );
};

export default Header;