/**
 * 莫兰迪配色主题配置
 * 特点：低饱和度、柔和、优雅
 */

/**
 * 莫兰迪主题颜色常量
 */
export const COLORS = {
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

  // 莫兰迪色板
  morandiBlue: '#7B9FA3',
  morandiGreen: '#8FA39A',
  morandiPink: '#C4A484',
  morandiBeige: '#D4B4A4',
  morandiLavender: '#A69C9D',
  morandiSage: '#A4B494',
  morandiRose: '#B89A9A',
  morandiSlate: '#8B9DAD',
  morandiCream: '#E8DDD4',
  morandiTaupe: '#9C9C9C',
} as const;

/**
 * 间距常量 (8px 基准)
 */
export const SPACING = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px',
} as const;

/**
 * 圆角常量
 */
export const RADIUS = {
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
} as const;

/**
 * 阴影常量
 */
export const SHADOWS = {
  sm: '0 1px 2px 0 rgba(74, 74, 74, 0.05)',
  md: '0 4px 6px -1px rgba(74, 74, 74, 0.08), 0 2px 4px -1px rgba(74, 74, 74, 0.04)',
  lg: '0 10px 15px -3px rgba(74, 74, 74, 0.08), 0 4px 6px -2px rgba(74, 74, 74, 0.04)',
} as const;

/**
 * 获取 CSS 变量值
 */
export function getVar(name: string): string {
  return `var(${name})`;
}

/**
 * 卡片样式
 */
export const cardStyle = {
  background: COLORS.bgPrimary,
  border: `1px solid ${COLORS.borderLight}`,
  borderRadius: RADIUS.lg,
  boxShadow: SHADOWS.sm,
  padding: SPACING.lg,
};

/**
 * Ant Design 莫兰迪主题配置
 */
export const antdThemeConfig = {
  token: {
    // 主色调
    colorPrimary: COLORS.primary,
    colorSuccess: COLORS.success,
    colorWarning: COLORS.warning,
    colorError: COLORS.error,
    colorInfo: COLORS.info,

    // 圆角
    borderRadius: 8,

    // 背景色
    colorBgContainer: COLORS.bgPrimary,
    colorBgElevated: COLORS.bgPrimary,
    colorBgLayout: COLORS.bgLayout,
    colorBgSpotlight: COLORS.primaryBg,

    // 文字颜色
    colorText: COLORS.textPrimary,
    colorTextSecondary: COLORS.textSecondary,
    colorTextTertiary: COLORS.textTertiary,
    colorTextQuaternary: COLORS.textDisabled,

    // 边框颜色
    colorBorder: COLORS.border,
    colorBorderSecondary: COLORS.borderLight,

    // 字体
    fontSize: 14,
    fontFamily: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`,
  },
  components: {
    // 按钮
    Button: {
      borderRadius: 8,
      controlHeight: 38,
      fontWeight: 500,
      colorPrimary: COLORS.primary,
      colorPrimaryHover: COLORS.primaryHover,
      colorPrimaryActive: COLORS.primaryActive,
      defaultShadow: SHADOWS.sm,
      primaryShadow: SHADOWS.md,
    },

    // 输入框
    Input: {
      borderRadius: 8,
      controlHeight: 38,
      colorBorder: COLORS.border,
      colorFocusBorder: COLORS.primary,
      activeBorderColor: COLORS.primary,
      hoverBorderColor: COLORS.primaryHover,
    },

    // 选择器
    Select: {
      borderRadius: 8,
      controlHeight: 38,
      colorBorder: COLORS.border,
      optionActiveBg: COLORS.primaryBg,
    },

    // 卡片
    Card: {
      borderRadius: 12,
      boxShadow: SHADOWS.sm,
    },

    // 表格
    Table: {
      borderRadius: 8,
      headerBg: COLORS.bgSecondary,
      headerColor: COLORS.textPrimary,
      borderColor: COLORS.borderLight,
      rowHoverBg: COLORS.bgSecondary,
    },

    // 标签
    Tag: {
      borderRadius: 4,
    },

    // 分页
    Pagination: {
      borderRadius: 8,
      itemActiveBg: COLORS.primary,
      itemActiveBgDisabled: COLORS.textDisabled,
    },

    // 模态框
    Modal: {
      borderRadius: 12,
    },

    // 菜单
    Menu: {
      itemBorderRadius: 8,
      itemActiveBg: COLORS.primaryBg,
      itemSelectedBg: COLORS.primaryBg,
      itemSelectedColor: COLORS.primary,
    },

    // 标签页
    Tabs: {
      itemActiveColor: COLORS.primary,
      itemSelectedColor: COLORS.primary,
    },

    // 进度条
    Progress: {
      defaultColor: COLORS.primary,
      remainingColor: COLORS.bgSecondary,
    },
  },
};

/**
 * @deprecated 使用 COLORS 代替
 * 旧版主题色配置（向后兼容）
 */
export const themeColors = {
  evergreen: COLORS.primary,
  dimGrey: COLORS.textSecondary,
  rosyGranite: COLORS.textTertiary,
  thistle: COLORS.border,
  lavenderVeil: COLORS.bgSecondary,

  evergreenRgb: 'rgba(123, 159, 163, 1)',
  dimGreyRgb: 'rgba(107, 107, 107, 1)',
  rosyGraniteRgb: 'rgba(139, 139, 139, 1)',
  thistleRgb: 'rgba(217, 217, 217, 1)',
  lavenderVeilRgb: 'rgba(248, 247, 245, 1)',
};

/**
 * @deprecated 使用 antdThemeConfig 代替
 */
export const antdTheme = antdThemeConfig;

export default {
  COLORS,
  SPACING,
  RADIUS,
  SHADOWS,
  antdThemeConfig,
};
