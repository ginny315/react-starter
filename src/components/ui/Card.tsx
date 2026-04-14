/**
 * 统一的卡片组件
 */
import React from 'react';
import { Card as AntCard, type CardProps as AntCardProps } from 'antd';
import { COLORS } from '@/utils/theme';

interface CardProps extends AntCardProps {
  children: React.ReactNode;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  hoverable = false,
  style,
  ...props
}) => {
  return (
    <AntCard
      style={{
        background: COLORS.bgPrimary,
        border: `1px solid ${COLORS.borderLight}`,
        borderRadius: '0.75rem',
        boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        transition: 'all 0.2s ease',
        ...(hoverable && {
          cursor: 'pointer',
        }),
        ...style,
      }}
      hoverable={hoverable}
      {...props}
    >
      {children}
    </AntCard>
  );
};

export default Card;
