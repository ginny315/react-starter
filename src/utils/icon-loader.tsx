/**
 * 图标懒加载工具
 * 优化 antd 图标的导入性能
 */

import React from 'react';

// 图标映射类型
type IconName = string;
type IconComponent = React.ComponentType<{ className?: string; style?: React.CSSProperties }>;

// 图标缓存
const iconCache = new Map<IconName, IconComponent>();

/**
 * 动态加载图标
 */
export async function loadIcon(iconName: string): Promise<IconComponent> {
  // 检查缓存
  if (iconCache.has(iconName)) {
    return iconCache.get(iconName)!;
  }

  try {
    // 动态导入图标
    const icons = await import('@ant-design/icons');
    const icon = (icons as any)[iconName];

    if (!icon) {
      console.warn(`Icon "${iconName}" not found`);
      return icons.QuestionCircleOutlined; // 返回默认图标
    }

    // 缓存图标
    iconCache.set(iconName, icon);
    return icon;
  } catch (error) {
    console.error(`Failed to load icon "${iconName}":`, error);
    const { QuestionCircleOutlined } = await import('@ant-design/icons');
    return QuestionCircleOutlined;
  }
}

/**
 * 图标组件 - 支持懒加载
 */
interface LazyIconProps {
  name: string;
  className?: string;
  style?: React.CSSProperties;
}

export const LazyIcon: React.FC<LazyIconProps> = ({ name, className, style }) => {
  const [Icon, setIcon] = React.useState<IconComponent | null>(null);

  React.useEffect(() => {
    loadIcon(name).then(setIcon);
  }, [name]);

  if (!Icon) {
    return <span className={`anticon ${className || ''}`} style={style} />;
  }

  return <Icon className={className} style={style} />;
};

/**
 * 预加载常用图标
 */
export async function preloadIcons(iconNames: string[]): Promise<void> {
  await Promise.all(iconNames.map(name => loadIcon(name)));
}

/**
 * 常用图标名称列表
 */
export const COMMON_ICONS = [
  'UserOutlined',
  'LockOutlined',
  'LoginOutlined',
  'HomeOutlined',
  'DashboardOutlined',
  'SettingOutlined',
  'LogoutOutlined',
  'SearchOutlined',
  'PlusOutlined',
  'EditOutlined',
  'DeleteOutlined',
  'CheckOutlined',
  'CloseOutlined',
  'ArrowLeftOutlined',
  'ArrowRightOutlined',
  'MenuOutlined',
] as const;

/**
 * 图标 Hook
 */
export function useIcon(iconName: string) {
  const [icon, setIcon] = React.useState<IconComponent | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    setLoading(true);
    loadIcon(iconName)
      .then((icon) => {
        setIcon(icon);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [iconName]);

  return { icon, loading };
}

/**
 * 批量获取图标组件
 */
export async function getIcons(...names: string[]): Promise<Record<string, IconComponent>> {
  const icons = await Promise.all(
    names.map(async (name) => {
      const icon = await loadIcon(name);
      return [name, icon];
    })
  );

  return Object.fromEntries(icons);
}
