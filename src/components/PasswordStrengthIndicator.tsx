import React from 'react';
import { COLORS } from '@/utils/theme';
import {
  passwordStrengthStyle,
  getPasswordStrengthBarStyle,
  passwordStrengthTextStyle,
} from '@/pages/styles/loginStyles';
import { useTranslate } from '@/hooks/common-hooks';

export interface PasswordStrengthIndicatorProps {
  password: string;
}

/**
 * 密码强度指示器组件
 * 根据密码强度显示不同的颜色和进度条
 */
export const PasswordStrengthIndicator: React.FC<PasswordStrengthIndicatorProps> = ({
  password,
}) => {
  const { t } = useTranslate();

  // 计算密码强度
  const getPasswordStrength = () => {
    let strength = 0;

    if (password.length >= 8) strength += 25;
    if (password.length >= 12) strength += 15;
    if (/[a-z]/.test(password)) strength += 15;
    if (/[A-Z]/.test(password)) strength += 15;
    if (/[0-9]/.test(password)) strength += 15;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 15;

    return Math.min(strength, 100);
  };

  // 获取强度对应的颜色和文本
  const getStrengthInfo = () => {
    const strength = getPasswordStrength();

    if (strength < 30) {
      return {
        color: '#ff4d4f',
        text: t('auth.passwordWeak') || '弱',
      };
    } else if (strength < 60) {
      return {
        color: '#faad14',
        text: t('auth.passwordMedium') || '中',
      };
    } else if (strength < 80) {
      return {
        color: '#52c41a',
        text: t('auth.passwordStrong') || '强',
      };
    } else {
      return {
        color: '#1890ff',
        text: t('auth.passwordVeryStrong') || '很强',
      };
    }
  };

  const strength = getPasswordStrength();
  const { color, text } = getStrengthInfo();

  if (!password) {
    return null;
  }

  return (
    <div>
      <div style={passwordStrengthStyle}>
        <div style={getPasswordStrengthBarStyle(strength, color)} />
      </div>
      <div style={passwordStrengthTextStyle}>
        <span style={{ color }}>{text}</span>
      </div>
    </div>
  );
};
