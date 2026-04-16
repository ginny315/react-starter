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
      // TODO: 调用真实API
      // const { data } = await taskService.getDetail(id);
      // setTask(data);

      // 临时使用模拟数据
      const mockTask: Task = {
        id: id || '1',
        name: '分子性质预测任务',
        description: '预测1000个分子的ADMET性质，包括溶解度、渗透性、代谢稳定性等指标',
        status: 'running',
        type: 'prediction',
        priority: 'high',
        progress: 65,
        created_by: 'user1',
        created_at: '2026-04-16T08:00:00Z',
        updated_at: '2026-04-16T10:30:00Z',
        config: {
          model: 'ADMET_Predictor_v2',
          batch_size: 100,
          properties: ['solubility', 'permeability', 'metabolic_stability'],
        },
        logs: [
          {
            id: '1',
            timestamp: '2026-04-16T08:00:00Z',
            level: 'info',
            message: '任务开始执行',
          },
          {
            id: '2',
            timestamp: '2026-04-16T08:05:00Z',
            level: 'info',
            message: '加载模型完成',
          },
          {
            id: '3',
            timestamp: '2026-04-16T08:10:00Z',
            level: 'info',
            message: '开始处理第1批数据（100/1000）',
          },
          {
            id: '4',
            timestamp: '2026-04-16T09:30:00Z',
            level: 'warning',
            message: '部分分子预测耗时较长，请耐心等待',
          },
          {
            id: '5',
            timestamp: '2026-04-16T10:30:00Z',
            level: 'info',
            message: '已处理650/1000个分子（65%）',
          },
        ],
      };
      setTask(mockTask);
    } catch (error: any) {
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
          // TODO: 调用真实API
          // await taskService.delete([task.id]);

          message.success('删除成功');
          navigate('/task-management');
        } catch (error: any) {
          message.error(error.message || '删除失败');
        }
      },
    });
  };

  const handleControl = async (action: 'start' | 'pause' | 'stop') => {
    try {
      // TODO: 调用真实API
      // await taskService.control(task.id, action);

      message.success(`${action === 'start' ? '启动' : action === 'pause' ? '暂停' : '停止'}成功`);
      loadTaskDetail();
    } catch (error: any) {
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
