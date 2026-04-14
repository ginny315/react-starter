import { Badge } from 'antd';
import { CheckCircle2, Clock, XCircle, AlertCircle } from 'lucide-react';

type TaskStatus = 'success' | 'processing' | 'error' | 'warning' | 'default';

interface TaskStatusBadgeProps {
  status: TaskStatus | string;
  statusColor?: string;
  text?: string;
}

const statusConfig = {
  success: {
    text: '已完成',
    color: 'success',
    icon: <CheckCircle2 size={14} />,
  },
  processing: {
    text: '进行中',
    color: 'processing',
    icon: <Clock size={14} />,
  },
  error: {
    text: '失败',
    color: 'error',
    icon: <XCircle size={14} />,
  },
  warning: {
    text: '警告',
    color: 'warning',
    icon: <AlertCircle size={14} />,
  },
  default: {
    text: '未知',
    color: 'default',
    icon: null,
  },
};

export const TaskStatusBadge = ({ status, statusColor, text }: TaskStatusBadgeProps) => {
  const config = statusConfig[status as TaskStatus] || statusConfig.default;

  if (statusColor) {
    return (
      <Badge
        color={statusColor}
        text={text || config.text}
        className="flex items-center gap-1"
      />
    );
  }

  return (
    <Badge
      status={config.color as any}
      text={
        <span className="flex items-center gap-1">
          {config.icon}
          {text || config.text}
        </span>
      }
    />
  );
};

export default TaskStatusBadge;
