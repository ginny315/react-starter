import React, { useState, useEffect } from 'react';
import { Layout, Typography, Dropdown, Space, Avatar, Badge, Tooltip } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { COLORS } from '@/utils/theme';
import { loadIcon } from '@/utils/icon-loader';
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
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [icons, setIcons] = useState<any>({});

  useEffect(() => {
    const loadIcons = async () => {
      const [MenuIcon, UserIcon, LogoutIcon, SettingIcon, BellIcon, SearchIcon] =
        await Promise.all([
          loadIcon('MenuOutlined'),
          loadIcon('UserOutlined'),
          loadIcon('LogoutOutlined'),
          loadIcon('SettingOutlined'),
          loadIcon('BellOutlined'),
          loadIcon('SearchOutlined'),
        ]);

      setIcons({
        MenuIcon,
        UserIcon,
        LogoutIcon,
        SettingIcon,
        BellIcon,
        SearchIcon,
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
      label: '个人信息',
      onClick: () => navigate('/user-setting/profile'),
    },
    {
      key: 'settings',
      icon: icons.SettingIcon ? <icons.SettingIcon /> : null,
      label: '设置',
      onClick: () => navigate('/user-setting/system'),
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: icons.LogoutIcon ? <icons.LogoutIcon /> : null,
      label: '退出登录',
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
          <h1>系统管理平台</h1>
        </div>
      </div>

      {/* 中间 - 搜索栏 */}
      <div className="header-center">
        <div className="header-search">
          {icons.SearchIcon && <icons.SearchIcon className="search-icon" />}
          <input
            type="text"
            placeholder="搜索..."
            className="search-input"
          />
        </div>
      </div>

      {/* 右侧 */}
      <div className="header-right">
        <Space size="middle">
          {/* 通知 */}
          <Tooltip title="通知">
            <Badge count={5} size="small">
              <button className="header-icon-btn">
                {icons.BellIcon && <icons.BellIcon />}
              </button>
            </Badge>
          </Tooltip>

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
                {user?.username || '用户'}
              </span>
            </button>
          </Dropdown>
        </Space>
      </div>
    </AntHeader>
  );
};

export default Header;
