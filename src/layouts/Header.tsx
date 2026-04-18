import React, { useState, useEffect } from 'react';
import { Layout, Typography, Dropdown, Space, Avatar, Badge, Tooltip } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useTranslate } from '@/hooks/common-hooks';
import { COLORS } from '@/utils/theme';
import { loadIcon } from '@/utils/icon-loader';
import LanguageSwitcher from '@/components/language-switcher';
import './Header.css';

const { Header: AntHeader } = Layout;
const { Text } = Typography;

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
  const { t } = useTranslate();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [icons, setIcons] = useState<any>({});

  useEffect(() => {
    const loadIcons = async () => {
      const [MenuIcon, UserIcon, LogoutIcon, SettingIcon, BellIcon] =
        await Promise.all([
          loadIcon('MenuOutlined'),
          loadIcon('UserOutlined'),
          loadIcon('LogoutOutlined'),
          loadIcon('SettingOutlined'),
          loadIcon('BellOutlined'),
        ]);

      setIcons({
        MenuIcon,
        UserIcon,
        LogoutIcon,
        SettingIcon,
        BellIcon,
      });
    };

    loadIcons();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    {
      key: 'profile',
      icon: icons.UserIcon ? <icons.UserIcon /> : null,
      label: t('header.userInfo'),
      onClick: () => navigate('/user-setting/profile'),
    },
    {
      key: 'settings',
      icon: icons.SettingIcon ? <icons.SettingIcon /> : null,
      label: t('header.setting'),
      onClick: () => navigate('/user-setting/system'),
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: icons.LogoutIcon ? <icons.LogoutIcon /> : null,
      label: t('header.logout'),
      onClick: handleLogout,
    },
  ];

  return (
    <AntHeader className="header">
      {/* 左侧 */}
      <div className="header-left">
        <button
          className="header-menu-btn"
          onClick={
            isMobile
              ? onMobileMenuClick
              : () => setCollapsed(!collapsed)
          }
        >
          {icons.MenuIcon && <icons.MenuIcon />}
        </button>
        <div className="header-title">
          <h1>{t('header.systemManagement')}</h1>
        </div>
      </div>

      {/* 中间 - 留空或可以放其他内容 */}
      <div className="header-center">
        {/* 搜索框已移除 */}
      </div>

      {/* 右侧 */}
      <div className="header-right">
        <Space size="middle">
          {/* 通知 */}
          <Tooltip title={t('dashboard.notification')}>
            <Badge count={5} size="small">
              <button className="header-icon-btn">
                {icons.BellIcon && <icons.BellIcon />}
              </button>
            </Badge>
          </Tooltip>

          {/* 语言切换器 */}
          <LanguageSwitcher size="small" />

          {/* 用户下拉菜单 */}
          <Dropdown
            menu={{ items: menuItems }}
            placement="bottomRight"
            trigger={['click']}
          >
            <button className="header-user-btn">
              <Avatar
                size="small"
                icon={icons.UserIcon ? <icons.UserIcon /> : null}
                className="user-avatar"
              />
              <span className="user-name">
                {user?.username || t('header.user')}
              </span>
            </button>
          </Dropdown>
        </Space>
      </div>
    </AntHeader>
  );
};

export default Header;
