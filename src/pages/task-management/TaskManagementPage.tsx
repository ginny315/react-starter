import { useState, useEffect } from 'react';
import {
  Table,
  Button,
  Input,
  Select,
  Tag,
  Space,
  Card,
  Modal,
  Form,
  message,
  Popconfirm,
  Tooltip,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
  RefreshCw,
  Filter,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { taskService } from '@/services/task-service';
import './TaskManagementPage.css';

const { Search: SearchInput } = Input;
const { Option } = Select;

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
}

interface TaskFilter {
  status?: string;
  type?: string;
  priority?: string;
  keyword?: string;
}

export default function TaskManagementPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [filters, setFilters] = useState<TaskFilter>({});
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editModalVisible, setEditModalVisible] = useState(false);

  useEffect(() => {
    loadTasks();
  }, [currentPage, pageSize, filters]);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const { data, total } = await taskService.list({
        page: currentPage,
        page_size: pageSize,
        ...filters,
      });
      setTasks(data);
      setTotal(total);
    } catch (error: any) {
      console.error('Failed to load tasks:', error);
      message.error(error.message || '加载任务列表失败');
      setTasks([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await taskService.delete([id]);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      message.success('删除成功');
    } catch (error: any) {
      console.error('Failed to delete task:', error);
      message.error(error.message || '删除失败');
    }
  };

  const handleBatchDelete = async () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请选择要删除的任务');
      return;
    }

    try {
      await taskService.delete(selectedRowKeys as string[]);
      setTasks((prev) => prev.filter((t) => !selectedRowKeys.includes(t.id)));
      setSelectedRowKeys([]);
      message.success('批量删除成功');
    } catch (error: any) {
      console.error('Failed to batch delete tasks:', error);
      message.error(error.message || '批量删除失败');
    }
  };

  const handleView = (id: string) => {
    navigate(`/task-management/ts-detail/${id}`);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setEditModalVisible(true);
  };

  const handleEditSubmit = async (values: any) => {
    if (!editingTask) return;

    try {
      const updated = await taskService.update({
        id: editingTask.id,
        ...values,
      });

      setTasks((prev) =>
        prev.map((t) => (t.id === updated.id ? updated : t))
      );
      message.success('更新成功');
      setEditModalVisible(false);
      setEditingTask(null);
    } catch (error: any) {
      console.error('Failed to update task:', error);
      message.error(error.message || '更新失败');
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

  const columns: ColumnsType<Task> = [
    {
      title: '任务名称',
      dataIndex: 'name',
      key: 'name',
      width: 250,
      ellipsis: true,
      render: (text, record) => (
        <Space direction="vertical" size={0}>
          <div className="task-name">{text}</div>
          {record.description && (
            <div className="task-description">{record.description}</div>
          )}
        </Space>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: Task['status']) => (
        <Tag color={getStatusColor(status)}>{getStatusText(status)}</Tag>
      ),
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      width: 120,
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      width: 100,
      render: (priority: Task['priority']) => (
        <Tag color={getPriorityColor(priority)}>{getPriorityText(priority)}</Tag>
      ),
    },
    {
      title: '进度',
      dataIndex: 'progress',
      key: 'progress',
      width: 150,
      render: (progress = 0) => (
        <div className="task-progress">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="progress-text">{progress}%</span>
        </div>
      ),
    },
    {
      title: '创建者',
      dataIndex: 'created_by',
      key: 'created_by',
      width: 100,
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
      key: 'created_at',
      width: 180,
      render: (date: string) => new Date(date).toLocaleString('zh-CN'),
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      fixed: 'right' as const,
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="查看详情">
            <Button
              type="text"
              icon={<Eye size={16} />}
              onClick={() => handleView(record.id)}
            />
          </Tooltip>
          <Tooltip title="编辑">
            <Button
              type="text"
              icon={<Edit size={16} />}
              onClick={() => handleEdit(record)}
            />
          </Tooltip>
          <Popconfirm
            title="确定要删除这个任务吗？"
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Tooltip title="删除">
              <Button type="text" danger icon={<Trash2 size={16} />} />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="task-management-page">
      <Card>
        {/* 筛选栏 */}
        <div className="filter-bar">
          <Space size="middle" wrap>
            <SearchInput
              placeholder="搜索任务名称"
              prefix={<Search size={16} />}
              allowClear
              style={{ width: 240 }}
              onSearch={(value) => setFilters({ ...filters, keyword: value })}
            />
            <Select
              placeholder="状态"
              allowClear
              style={{ width: 120 }}
              onChange={(value) => setFilters({ ...filters, status: value })}
            >
              <Option value="pending">等待中</Option>
              <Option value="running">运行中</Option>
              <Option value="completed">已完成</Option>
              <Option value="failed">失败</Option>
              <Option value="cancelled">已取消</Option>
            </Select>
            <Select
              placeholder="优先级"
              allowClear
              style={{ width: 120 }}
              onChange={(value) => setFilters({ ...filters, priority: value })}
            >
              <Option value="low">低</Option>
              <Option value="medium">中</Option>
              <Option value="high">高</Option>
              <Option value="urgent">紧急</Option>
            </Select>
            <Select
              placeholder="类型"
              allowClear
              style={{ width: 140 }}
              onChange={(value) => setFilters({ ...filters, type: value })}
            >
              <Option value="prediction">预测</Option>
              <Option value="knowledge">知识库</Option>
              <Option value="training">训练</Option>
              <Option value="data">数据处理</Option>
            </Select>
          </Space>
          <Space>
            {selectedRowKeys.length > 0 && (
              <Popconfirm
                title={`确定要删除选中的 ${selectedRowKeys.length} 个任务吗？`}
                onConfirm={handleBatchDelete}
                okText="确定"
                cancelText="取消"
              >
                <Button danger icon={<Trash2 size={16} />}>
                  批量删除
                </Button>
              </Popconfirm>
            )}
            <Button icon={<RefreshCw size={16} />} onClick={loadTasks}>
              刷新
            </Button>
            <Button type="primary" icon={<Plus size={16} />}>
              创建任务
            </Button>
          </Space>
        </div>

        {/* 任务列表 */}
        <Table
          columns={columns}
          dataSource={tasks}
          rowKey="id"
          loading={loading}
          scroll={{ x: 1400 }}
          pagination={{
            current: currentPage,
            pageSize,
            total,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条`,
            onChange: (page, size) => {
              setCurrentPage(page);
              setPageSize(size);
            },
          }}
          rowSelection={{
            selectedRowKeys,
            onChange: setSelectedRowKeys,
          }}
        />
      </Card>

      {/* 编辑任务对话框 */}
      <Modal
        title="编辑任务"
        open={editModalVisible}
        onCancel={() => {
          setEditModalVisible(false);
          setEditingTask(null);
        }}
        footer={null}
      >
        {editingTask && (
          <Form
            layout="vertical"
            onFinish={handleEditSubmit}
            initialValues={{
              name: editingTask.name,
              description: editingTask.description,
              priority: editingTask.priority,
            }}
          >
            <Form.Item label="任务名称" name="name" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item label="任务描述" name="description">
              <Input.TextArea rows={4} />
            </Form.Item>
            <Form.Item label="优先级" name="priority" rules={[{ required: true }]}>
              <Select>
                <Option value="low">低</Option>
                <Option value="medium">中</Option>
                <Option value="high">高</Option>
                <Option value="urgent">紧急</Option>
              </Select>
            </Form.Item>
            <Form.Item>
              <Space>
                <Button type="primary" htmlType="submit">
                  保存
                </Button>
                <Button
                  onClick={() => {
                    setEditModalVisible(false);
                    setEditingTask(null);
                  }}
                >
                  取消
                </Button>
              </Space>
            </Form.Item>
          </Form>
        )}
      </Modal>
    </div>
  );
}
