/**
 * 主题配置工具 - 优化版本
 * 提供统一的主题变量访问，更好的颜色对比度
 */

/**
 * 主题颜色常量
 */
export const COLORS = {
  primary: '#1a4d2e',
  primaryHover: '#143d24',
  primaryLight: '#e8f3ec',

  textPrimary: '#1f2937',
  textSecondary: '#6b7280',
  textTertiary: '#9ca3af',

  bgPrimary: '#ffffff',
  bgSecondary: '#f9fafb',
  bgTertiary: '#f3f4f6',

  borderLight: '#e5e7eb',
  borderMedium: '#d1d5db',

  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
} as const;

/**
 * 间距常量
 */
export const SPACING = {
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '1rem',      // 16px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  '2xl': '3rem',   // 48px
} as const;

/**
 * 圆角常量
 */
export const RADIUS = {
  sm: '0.25rem',   // 4px
  md: '0.375rem',  // 6px
  lg: '0.5rem',    // 8px
  xl: '0.75rem',   // 12px
  '2xl': '1rem',   // 16px
} as const;

/**
 * 阴影常量
 */
export const SHADOWS = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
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
  borderRadius: RADIUS.xl,
  boxShadow: SHADOWS.sm,
};

/**
 * Ant Design 主题配置
 */
export const antdThemeConfig = {
  token: {
    colorPrimary: COLORS.primary,
    colorSuccess: COLORS.success,
    colorWarning: COLORS.warning,
    colorError: COLORS.error,
    colorInfo: COLORS.info,
    borderRadius: 6,
    colorBgContainer: COLORS.bgPrimary,
    colorBorder: COLORS.borderLight,
    colorText: COLORS.textPrimary,
    colorTextSecondary: COLORS.textSecondary,
    colorBgElevated: COLORS.bgPrimary,
    colorBgLayout: COLORS.bgSecondary,
  },
  components: {
    Button: {
      borderRadius: 6,
      controlHeight: 38,
      fontWeight: 500,
    },
    Input: {
      borderRadius: 6,
      controlHeight: 38,
    },
    Card: {
      borderRadius: 12,
    },
    Table: {
      borderRadius: 8,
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
  thistle: COLORS.borderMedium,
  lavenderVeil: COLORS.bgSecondary,

  evergreenRgb: 'rgba(26, 77, 46, 1)',
  dimGreyRgb: 'rgba(107, 114, 128, 1)',
  rosyGraniteRgb: 'rgba(156, 163, 175, 1)',
  thistleRgb: 'rgba(209, 213, 219, 1)',
  lavenderVeilRgb: 'rgba(249, 250, 251, 1)',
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