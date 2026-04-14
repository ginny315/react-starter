/**
 * 统一的按钮组件
 */
import React from 'react';
import { Button as AntButton, type ButtonProps as AntButtonProps } from 'antd';
import { COLORS } from '@/utils/theme';

interface ButtonProps extends Omit<AntButtonProps, 'size' | 'variant'> {
  variant?: 'primary' | 'default' | 'text' | 'link';
  size?: 'small' | 'medium' | 'large';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  style,
  ...props
}) => {
  const getSizeConfig = () => {
    switch (size) {
      case 'small':
        return { height: 28, fontSize: 14, padding: '0 12px' };
      case 'large':
        return { height: 44, fontSize: 16, padding: '0 24px' };
      default:
        return { height: 38, fontSize: 14, padding: '0 16px' };
    }
  };

  const getButtonType = (): AntButtonProps['type'] => {
    switch (variant) {
      case 'primary':
        return 'primary';
      case 'text':
        return 'text';
      case 'link':
        return 'link';
      default:
        return 'default';
    }
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: COLORS.primary,
          borderColor: COLORS.primary,
          color: '#fff',
          fontWeight: 500,
        };
      case 'default':
        return {
          borderColor: COLORS.borderMedium,
          color: COLORS.textPrimary,
          fontWeight: 500,
        };
      default:
        return {};
    }
  };

  const sizeConfig = getSizeConfig();
  const variantStyles = getVariantStyles();

  return (
    <AntButton
      style={{
        borderRadius: '0.375rem',
        height: sizeConfig.height,
        fontSize: sizeConfig.fontSize,
        paddingLeft: typeof sizeConfig.padding === 'string'
          ? sizeConfig.padding.split(' ')[1]
          : sizeConfig.padding,
        paddingRight: typeof sizeConfig.padding === 'string'
          ? sizeConfig.padding.split(' ')[1]
          : sizeConfig.padding,
        transition: 'all 0.15s ease',
        ...variantStyles,
        ...style,
      }}
      type={getButtonType()}
      {...props}
    />
  );
};

export default Button;
