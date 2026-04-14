/**
 * 统一的输入框组件
 */
import React from 'react';
import { Input as AntInput, type InputProps as AntInputProps } from 'antd';
import { COLORS } from '@/utils/theme';

interface InputProps extends Omit<AntInputProps, 'size'> {
  size?: 'small' | 'medium' | 'large';
}

export const Input: React.FC<InputProps> = ({
  size = 'medium',
  style,
  ...props
}) => {
  const getSizeConfig = () => {
    switch (size) {
      case 'small':
        return { height: 28, fontSize: 14 };
      case 'large':
        return { height: 44, fontSize: 16 };
      default:
        return { height: 38, fontSize: 14 };
    }
  };

  const sizeConfig = getSizeConfig();

  return (
    <AntInput
      style={{
        background: COLORS.bgPrimary,
        borderColor: COLORS.borderMedium,
        color: COLORS.textPrimary,
        borderRadius: '0.375rem',
        height: sizeConfig.height,
        fontSize: sizeConfig.fontSize,
        transition: 'all 0.15s ease',
        ...style,
      }}
      {...props}
    />
  );
};

export const Password: React.FC<InputProps> = ({
  size = 'medium',
  style,
  ...props
}) => {
  const getSizeConfig = () => {
    switch (size) {
      case 'small':
        return { height: 28, fontSize: 14 };
      case 'large':
        return { height: 44, fontSize: 16 };
      default:
        return { height: 38, fontSize: 14 };
    }
  };

  const sizeConfig = getSizeConfig();

  return (
    <AntInput.Password
      style={{
        background: COLORS.bgPrimary,
        borderColor: COLORS.borderMedium,
        color: COLORS.textPrimary,
        borderRadius: '0.375rem',
        height: sizeConfig.height,
        fontSize: sizeConfig.fontSize,
        transition: 'all 0.15s ease',
        ...style,
      }}
      {...props}
    />
  );
};

export default Input;
