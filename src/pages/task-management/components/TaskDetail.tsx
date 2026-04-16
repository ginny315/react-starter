import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Card,
  Descriptions,
  Button,
  Tag,
  Progress,
  Timeline,
  Modal,
  message,
  Space,
  Tabs,
  Empty,
} from 'antd';
import {
  ArrowLeft,
  Edit,
  Trash2,
  RefreshCw,
  Play,
  Pause,
  Square,
} from 'lucide-react';
import { taskService } from '@/services/task-service';
import './TaskDetail.css';

interface Task {
  id: string;
  name: string;
  description?: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
  type: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  progress?: number;
  created_by: string;
  created_at: string;
  updated_at: string;
  completed_at?: string;
  error?: string;
  config?: Record<string, any>;
  result?: Record<string, any>;
  logs?: TaskLog[];
}

interface TaskLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error' | 'debug';
  message: string;
}

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [task, setTask] = useState<Task | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(false);

  useEffect(() => {
    loadTaskDetail();
  }, [id]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (autoRefresh && task?.status === 'running') {
      interval = setInterval(() => {
        loadTaskDetail();
      }, 3000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoRefresh, task?.status]);

  const loadTaskDetail = async () => {
    if (!id) return;

    setLoading(true);
    try {
      const data = await taskService.get(id);
      setTask(data);
    } catch (error: any) {
      console.error('Failed to load task detail:', error);
      message.error(error.message || '加载任务详情失败');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!task) return;

    Modal.confirm({
      title: '确定要删除这个任务吗？',
      content: '删除后将无法恢复',
      okText: '确定',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await taskService.delete([task.id]);
          message.success('删除成功');
          navigate('/task-management');
        } catch (error: any) {
          console.error('Failed to delete task:', error);
          message.error(error.message || '删除失败');
        }
      },
    });
  };

  const handleControl = async (action: 'start' | 'pause' | 'stop') => {
    if (!task) return;

    try {
      switch (action) {
        case 'start':
          await taskService.start(task.id);
          break;
        case 'stop':
          await taskService.stop(task.id);
          break;
        case 'pause':
          // 暂停功能可能需要单独的API，暂时使用stop
          await taskService.stop(task.id);
          break;
      }

      message.success(`${action === 'start' ? '启动' : action === 'pause' ? '暂停' : '停止'}成功`);
      loadTaskDetail();
    } catch (error: any) {
      console.error('Failed to control task:', error);
      message.error(error.message || '操作失败');
    }
  };

  const getStatusColor = (status: Task['status']) => {
    const colors = {
      pending: 'default',
      running: 'processing',
      completed: 'success',
      failed: 'error',
      cancelled: 'warning',
    };
    return colors[status];
  };

  const getStatusText = (status: Task['status']) => {
    const texts = {
      pending: '等待中',
      running: '运行中',
      completed: '已完成',
      failed: '失败',
      cancelled: '已取消',
    };
    return texts[status];
  };

  const getPriorityColor = (priority: Task['priority']) => {
    const colors = {
      low: 'default',
      medium: 'blue',
      high: 'orange',
      urgent: 'red',
    };
    return colors[priority];
  };

  const getPriorityText = (priority: Task['priority']) => {
    const texts = {
      low: '低',
      medium: '中',
      high: '高',
      urgent: '紧急',
    };
    return texts[priority];
  };

  const getLogColor = (level: TaskLog['level']) => {
    const colors = {
      info: '#1890ff',
      warning: '#faad14',
      error: '#f5222d',
      debug: '#8c8c8c',
    };
    return colors[level];
  };

  if (!task) {
    return (
      <div className="task-detail-page">
        <Card loading={true} />
      </div>
    );
  }

  return (
    <div className="task-detail-page">
      <Card>
        {/* 头部 */}
        <div className="task-detail-header">
          <Space size="middle">
            <Button
              icon={<ArrowLeft size={16} />}
              onClick={() => navigate('/task-management')}
            >
              返回列表
            </Button>
            <div className="task-title">
              <h2>{task.name}</h2>
              <Space size="small">
                <Tag color={getStatusColor(task.status)}>{getStatusText(task.status)}</Tag>
                <Tag color={getPriorityColor(task.priority)}>{getPriorityText(task.priority)}</Tag>
                <Tag>{task.type}</Tag>
              </Space>
            </div>
          </Space>
          <Space>
            {task.status === 'running' && (
              <Button
                type="primary"
                icon={<Pause size={16} />}
                onClick={() => handleControl('pause')}
              >
                暂停
              </Button>
            )}
            {task.status === 'pending' && (
              <Button
                type="primary"
                icon={<Play size={16} />}
                onClick={() => handleControl('start')}
              >
                启动
              </Button>
            )}
            {(task.status === 'running' || task.status === 'pending') && (
              <Button
                danger
                icon={<Square size={16} />}
                onClick={() => handleControl('stop')}
              >
                停止
              </Button>
            )}
            <Button
              icon={<RefreshCw size={16} />}
              onClick={() => {
                setAutoRefresh(!autoRefresh);
                loadTaskDetail();
              }}
              type={autoRefresh ? 'primary' : 'default'}
            >
              {autoRefresh ? '自动刷新中' : '刷新'}
            </Button>
            <Button icon={<Edit size={16} />}>
              编辑
            </Button>
            <Button danger icon={<Trash2 size={16} />} onClick={handleDelete}>
              删除
            </Button>
          </Space>
        </div>

        {/* 进度条 */}
        {task.status === 'running' && (
          <div className="task-progress-section">
            <Progress
              percent={task.progress}
              status="active"
              strokeColor={{
                '0%': '#108ee9',
                '100%': '#87d068',
              }}
            />
          </div>
        )}

        {/* 标签页 */}
        <Tabs
          defaultActiveKey="basic"
          items={[
            {
              key: 'basic',
              label: '基本信息',
              children: (
                <Descriptions bordered column={2}>
                  <Descriptions.Item label="任务ID" span={2}>
                    {task.id}
                  </Descriptions.Item>
                  <Descriptions.Item label="任务名称" span={2}>
                    {task.name}
                  </Descriptions.Item>
                  <Descriptions.Item label="任务描述" span={2}>
                    {task.description || '-'}
                  </Descriptions.Item>
                  <Descriptions.Item label="任务类型">
                    {task.type}
                  </Descriptions.Item>
                  <Descriptions.Item label="优先级">
                    <Tag color={getPriorityColor(task.priority)}>
                      {getPriorityText(task.priority)}
                    </Tag>
                  </Descriptions.Item>
                  <Descriptions.Item label="当前状态">
                    <Tag color={getStatusColor(task.status)}>
                      {getStatusText(task.status)}
                    </Tag>
                  </Descriptions.Item>
                  <Descriptions.Item label="进度">
                    {task.progress ?? 0}%
                  </Descriptions.Item>
                  <Descriptions.Item label="创建者">
                    {task.created_by}
                  </Descriptions.Item>
                  <Descriptions.Item label="创建时间">
                    {new Date(task.created_at).toLocaleString('zh-CN')}
                  </Descriptions.Item>
                  <Descriptions.Item label="更新时间">
                    {new Date(task.updated_at).toLocaleString('zh-CN')}
                  </Descriptions.Item>
                  <Descriptions.Item label="完成时间">
                    {task.completed_at
                      ? new Date(task.completed_at).toLocaleString('zh-CN')
                      : '-'}
                  </Descriptions.Item>
                  {task.error && (
                    <Descriptions.Item label="错误信息" span={2}>
                      <span style={{ color: '#f5222d' }}>{task.error}</span>
                    </Descriptions.Item>
                  )}
                </Descriptions>
              ),
            },
            {
              key: 'config',
              label: '配置参数',
              children: task.config ? (
                <pre className="config-json">
                  {JSON.stringify(task.config, null, 2)}
                </pre>
              ) : (
                <Empty description="暂无配置信息" />
              ),
            },
            {
              key: 'logs',
              label: '执行日志',
              children: task.logs && task.logs.length > 0 ? (
                <Timeline
                  items={task.logs.map((log) => ({
                    color: getLogColor(log.level),
                    children: (
                      <div className="log-item">
                        <div className="log-time">
                          {new Date(log.timestamp).toLocaleString('zh-CN')}
                        </div>
                        <div className="log-level">
                          <Tag color={getLogColor(log.level)}>{log.level.toUpperCase()}</Tag>
                        </div>
                        <div className="log-message">{log.message}</div>
                      </div>
                    ),
                  }))}
                />
              ) : (
                <Empty description="暂无日志" />
              ),
            },
            {
              key: 'result',
              label: '执行结果',
              children: task.result ? (
                <pre className="result-json">
                  {JSON.stringify(task.result, null, 2)}
                </pre>
              ) : task.status === 'completed' ? (
                <Empty description="任务已完成，但暂无结果数据" />
              ) : (
                <Empty description={task.status === 'running' ? '任务运行中...' : '暂无结果'} />
              ),
            },
          ]}
        />
      </Card>
    </div>
  );
}
