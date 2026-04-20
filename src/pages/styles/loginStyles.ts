import { COLORS } from '@/utils/theme';

/**
 * 登录页面样式配置
 */

// 容器样式
export const containerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '100vh',
  background: `linear-gradient(135deg, ${COLORS.bgSecondary} 0%, ${COLORS.primary}08 100%)`,
  position: 'relative',
  overflow: 'hidden',
};

// 背景装饰样式
export const backgroundDecorationStyle: React.CSSProperties = {
  position: 'absolute' as const,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundImage: `
    radial-gradient(circle at 20% 30%, ${COLORS.primary}12 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, ${COLORS.primary}0f 0%, transparent 50%),
    radial-gradient(circle at 50% 50%, ${COLORS.primary}08 0%, transparent 70%)
  `,
  pointerEvents: 'none' as const,
  animation: 'gradientShift 15s ease infinite',
};

// 卡片样式
export const cardStyle: React.CSSProperties = {
  width: '100%',
  maxWidth: 440,
  boxShadow: `0 20px 60px ${COLORS.primary}15, 0 8px 24px rgba(0, 0, 0, 0.08)`,
  borderRadius: 20,
  position: 'relative' as const,
  zIndex: 1,
  border: `1px solid ${COLORS.borderLight}`,
  backdropFilter: 'blur(10px)',
  transition: 'all 0.3s ease',
};

// 头部样式
export const headerStyle: React.CSSProperties = {
  textAlign: 'center',
  marginBottom: '36px',
};

// 图标容器样式
export const iconContainerStyle: React.CSSProperties = {
  width: 72,
  height: 72,
  borderRadius: '50%',
  background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.primary}cc 100%)`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto 20px',
  boxShadow: `0 8px 24px ${COLORS.primary}30`,
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  cursor: 'default',
};

// 标题样式
export const titleStyle: React.CSSProperties = {
  color: COLORS.textPrimary,
  margin: 0,
  fontWeight: 600,
  fontSize: 28,
};

// 副标题样式
export const subtitleStyle: React.CSSProperties = {
  color: COLORS.textSecondary,
  fontSize: 14,
  marginTop: 8,
};

// 表单项额外样式
export const formItemExtraStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

// 链接样式
export const linkStyle: React.CSSProperties = {
  color: COLORS.primary,
  textDecoration: 'none',
  transition: 'color 0.2s ease',
};

linkStyle[':hover'] = {
  color: `${COLORS.primary}cc`,
};

// 按钮样式
export const buttonStyle: React.CSSProperties = {
  backgroundColor: COLORS.primary,
  borderColor: COLORS.primary,
  height: 48,
  fontSize: 16,
  fontWeight: 500,
  borderRadius: 8,
  boxShadow: `0 4px 12px ${COLORS.primary}20`,
  transition: 'all 0.3s ease',
};

// 底部样式
export const footerStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: '20px 0',
  borderTop: `1px solid ${COLORS.borderLight}`,
  marginTop: '20px',
  background: `${COLORS.bgSecondary}40`,
  borderRadius: '0 0 20px 20px',
};

// 底部文本样式
export const footerTextStyle: React.CSSProperties = {
  color: COLORS.textSecondary,
  margin: 0,
  fontSize: 13,
  lineHeight: 1.6,
};

// 输入框样式
export const getInputStyle = (isFocused: boolean): React.CSSProperties => ({
  transition: 'all 0.2s ease',
  borderRadius: 8,
  ...(isFocused && {
    boxShadow: `0 0 0 2px ${COLORS.primary}20`,
  }),
});

// 密码强度容器样式
export const passwordStrengthStyle: React.CSSProperties = {
  marginTop: 8,
  height: 4,
  borderRadius: 2,
  backgroundColor: COLORS.bgSecondary,
  overflow: 'hidden',
  position: 'relative' as const,
};

// 密码强度条样式
export const getPasswordStrengthBarStyle = (strength: number, color: string): React.CSSProperties => ({
  height: '100%',
  width: `${strength}%`,
  backgroundColor: color,
  transition: 'all 0.3s ease',
  borderRadius: 2,
});

// 密码强度文本样式
export const passwordStrengthTextStyle: React.CSSProperties = {
  fontSize: 12,
  marginTop: 4,
  textAlign: 'right' as const,
};

// 加载容器样式
export const loadingContainerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '100vh',
  background: `linear-gradient(135deg, ${COLORS.bgSecondary} 0%, ${COLORS.primary}08 100%)`,
  flexDirection: 'column',
  gap: '20px',
};

// 加载文本样式
export const loadingTextStyle: React.CSSProperties = {
  color: COLORS.textSecondary,
  marginTop: '20px',
  fontSize: 14,
};
