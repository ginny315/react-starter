/**
 * 莫兰迪配色主题
 * 特点：低饱和度、柔和、优雅
 */

export const morandiColors = {
  // 主色调 - 莫兰迪蓝绿
  primary: '#7B9FA3',
  primaryHover: '#6B8F93',
  primaryActive: '#5B7F83',
  primaryBg: '#E8F0F1',

  // 辅助色 - 莫兰迪粉/米
  secondary: '#C4A484',
  secondaryHover: '#B49474',
  secondaryBg: '#F5EDE6',

  // 成功色 - 莫兰迪绿
  success: '#8FA39A',
  successBg: '#E8EFE9',

  // 警告色 - 莫兰迪橙
  warning: '#D4B99A',
  warningBg: '#F5F0E8',

  // 错误色 - 莫兰迪红
  error: '#B89A9A',
  errorBg: '#F0E8E8',

  // 信息色 - 莫兰迪蓝
  info: '#8B9DAD',
  infoBg: '#EBF0F5',

  // 中性色 - 莫兰迪灰
  textPrimary: '#4A4A4A',
  textSecondary: '#6B6B6B',
  textTertiary: '#8B8B8B',
  textDisabled: '#BBBBBB',

  border: '#D9D9D9',
  borderLight: '#E8E8E8',
  divider: '#E0E0E0',

  // 背景色
  bgPrimary: '#FFFFFF',
  bgSecondary: '#F8F7F5',
  bgTertiary: '#F0EDE8',
  bgLayout: '#F5F3F0',

  // 莫兰迪色板 - 用于标签、图表等
  morandi: {
    blue: '#7B9FA3',
    green: '#8FA39A',
    pink: '#C4A484',
    beige: '#D4B4A4',
    lavender: '#A69C9D',
    sage: '#A4B494',
    dustyRose: '#B89A9A',
    slate: '#8B9DAD',
    cream: '#E8DDD4',
    taupe: '#9C9C9C',
  },

  // 阴影
  shadowSm: '0 1px 2px 0 rgba(74, 74, 74, 0.05)',
  shadowMd: '0 4px 6px -1px rgba(74, 74, 74, 0.08), 0 2px 4px -1px rgba(74, 74, 74, 0.04)',
  shadowLg: '0 10px 15px -3px rgba(74, 74, 74, 0.08), 0 4px 6px -2px rgba(74, 74, 74, 0.04)',
};

// 间距系统 (8px 基准)
export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px',
};

// 圆角
export const borderRadius = {
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
};

// 字体大小
export const fontSize = {
  xs: '12px',
  sm: '14px',
  base: '16px',
  lg: '18px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '30px',
};

export default morandiColors;
