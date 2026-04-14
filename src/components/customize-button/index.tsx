import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Save,
  Edit2,
  MoreHorizontal,
} from 'lucide-react';
import { Button, Dropdown, Flex, Slider, Space, Typography, Checkbox } from 'antd';
import { useState } from 'react';
import type { ReactNode } from 'react';

const { Text } = Typography;

interface CustomizeButtonProps {
  onZoomChange: (scale: number) => void;
  onReset: () => void;
  onSave: () => void;
  onEditModeChange: (enabled: boolean) => void;
  onCardVisibilityChange: (cardId: string, visible: boolean) => void;
  cardVisibility: Record<string, boolean>;
  isEditMode: boolean;
}

const cardLabels: Record<string, string> = {
  stats: '任务预测统计',
  resources: '资源使用情况',
  resourceTrend: '资源使用趋势',
  tasks: '当前任务',
  taskTrend: '任务完成趋势',
  performance: '性能数据散点图',
  pieChart: '任务类型分布',
};

export const CustomizeButton = ({
  onZoomChange,
  onReset,
  onSave,
  onEditModeChange,
  onCardVisibilityChange,
  cardVisibility,
  isEditMode,
}: CustomizeButtonProps) => {
  const [zoomLevel, setZoomLevel] = useState(1);

  const handleZoomIn = () => {
    const newZoom = Math.min(zoomLevel + 0.1, 1.5);
    setZoomLevel(newZoom);
    onZoomChange(newZoom);
  };

  const handleZoomOut = () => {
    const newZoom = Math.max(zoomLevel - 0.1, 0.5);
    setZoomLevel(newZoom);
    onZoomChange(newZoom);
  };

  const handleZoomSliderChange = (value: number) => {
    setZoomLevel(value);
    onZoomChange(value);
  };

  const visibilityMenuItems = Object.keys(cardVisibility).map((key) => ({
    key,
    label: (
      <div className="flex items-center justify-between">
        <span>{cardLabels[key]}</span>
        <Checkbox
          checked={cardVisibility[key]}
          onChange={(e) => onCardVisibilityChange(key, e.target.checked)}
        />
      </div>
    ),
  }));

  const moreMenuItems = [
    {
      key: 'visibility',
      label: '卡片可见性',
      children: visibilityMenuItems,
    },
  ];

  return (
    <Flex gap="small" align="center">
      {/* Zoom Controls */}
      <Space size="small">
        <Button
          size="small"
          icon={<ZoomOut size={14} />}
          onClick={handleZoomOut}
          disabled={zoomLevel <= 0.5}
        />
        <div className="flex items-center gap-2 px-2">
          <Text className="text-xs text-gray-500">缩放:</Text>
          <Slider
            min={0.5}
            max={1.5}
            step={0.1}
            value={zoomLevel}
            onChange={handleZoomSliderChange}
            className="w-24"
          />
          <Text className="text-xs w-10">{Math.round(zoomLevel * 100)}%</Text>
        </div>
        <Button
          size="small"
          icon={<ZoomIn size={14} />}
          onClick={handleZoomIn}
          disabled={zoomLevel >= 1.5}
        />
      </Space>

      <div className="w-px h-6 bg-gray-300" />

      {/* Edit Mode Toggle */}
      <Button
        size="small"
        type={isEditMode ? 'primary' : 'default'}
        icon={<Edit2 size={14} />}
        onClick={() => onEditModeChange(!isEditMode)}
      >
        {isEditMode ? '退出编辑' : '编辑模式'}
      </Button>

      {/* Card Visibility */}
      <Dropdown menu={{ items: moreMenuItems }} trigger={['click']}>
        <Button size="small" icon={<MoreHorizontal size={14} />}>
          更多选项
        </Button>
      </Dropdown>

      {/* Reset */}
      <Button size="small" icon={<RotateCcw size={14} />} onClick={onReset}>
        重置
      </Button>

      {/* Save */}
      <Button
        size="small"
        type="primary"
        icon={<Save size={14} />}
        onClick={onSave}
      >
        保存布局
      </Button>
    </Flex>
  );
};

export default CustomizeButton;
