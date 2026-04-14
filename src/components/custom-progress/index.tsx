import type { FC } from 'react';

interface CustomProgressProps {
  value: number;
  max?: number;
  className?: string;
  usedColor?: string;
  height?: string | number;
  showLabel?: boolean;
}

export const CustomProgress: FC<CustomProgressProps> = ({
  value,
  max = 100,
  className = '',
  usedColor = '#165DFF',
  height = '100%',
  showLabel = false,
}: CustomProgressProps) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div
        className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden"
        style={{ height }}
      >
        <div
          className="h-full transition-all duration-300 ease-out rounded-full"
          style={{
            width: `${percentage}%`,
            backgroundColor: usedColor,
          }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-gray-600 dark:text-gray-400">
          {percentage.toFixed(1)}%
        </span>
      )}
    </div>
  );
};

export default CustomProgress;
