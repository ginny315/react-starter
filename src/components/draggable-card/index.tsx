import { X } from 'lucide-react';
import { CSS } from '@dnd-kit/utilities';
import { useSortable } from '@dnd-kit/sortable';
import { Button, Card, Flex, Tooltip } from 'antd';
import type { ReactNode } from 'react';

interface DraggableCardProps {
  id: string;
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  isDraggable: boolean;
  isVisible: boolean;
  isEditMode: boolean;
  onPositionChange: (id: string, x: number, y: number) => void;
  onSizeChange: (id: string, width: number, height: number) => void;
  onVisibilityChange: (id: string, visible: boolean) => void;
  onReset: () => void;
  style?: React.CSSProperties;
  className?: string;
}

export const DraggableCard = ({
  id,
  title,
  icon,
  children,
  isDraggable,
  isVisible,
  isEditMode,
  onPositionChange,
  onSizeChange,
  onVisibilityChange,
  onReset,
  style,
  className,
}: DraggableCardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id,
    disabled: !isDraggable,
  });

  if (!isVisible) {
    return null;
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!isDraggable || !isEditMode) return;

    const card = e.currentTarget.closest('[data-card-container]') as HTMLElement;
    if (!card) return;

    const startX = e.clientX - card.offsetLeft;
    const startY = e.clientY - card.offsetTop;

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX - startX;
      const y = e.clientY - startY;
      onPositionChange(id, x, y);
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleResize = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isEditMode) return;

    const card = e.currentTarget.closest('[data-card-container]') as HTMLElement;
    if (!card) return;

    const startX = e.clientX;
    const startY = e.clientY;
    const startWidth = card.offsetWidth;
    const startHeight = card.offsetHeight;

    const handleMouseMove = (e: MouseEvent) => {
      const width = startWidth + (e.clientX - startX);
      const height = startHeight + (e.clientY - startY);
      onSizeChange(id, Math.max(200, width), Math.max(150, height));
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const cardStyle: React.CSSProperties = {
    ...style,
    position: 'absolute' as const,
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    cursor: isDraggable && isEditMode ? 'move' : 'default',
  };

  return (
    <div
      ref={setNodeRef}
      data-card-container
      style={cardStyle}
      className={className}
      {...attributes}
      {...listeners}
    >
      <Card
        title={
          <Flex align="center" gap="small">
            {icon}
            <span onMouseDown={handleMouseDown}>{title}</span>
          </Flex>
        }
        extra={
          isEditMode && (
            <Flex gap="small">
              <Tooltip title="重置位置和大小">
                <Button
                  type="text"
                  size="small"
                  icon={<span className="text-xs">↺</span>}
                  onClick={onReset}
                />
              </Tooltip>
              <Tooltip title="隐藏卡片">
                <Button
                  type="text"
                  size="small"
                  icon={<X size={14} />}
                  onClick={() => onVisibilityChange(id, false)}
                />
              </Tooltip>
            </Flex>
          )
        }
        bordered
        className="shadow-lg hover:shadow-xl transition-shadow"
        bodyStyle={{ height: 'calc(100% - 57px)', overflow: 'auto' }}
      >
        {children}
        {isEditMode && (
          <div
            className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize hover:bg-blue-500 rounded-bl"
            onMouseDown={handleResize}
          />
        )}
      </Card>
    </div>
  );
};

export default DraggableCard;
