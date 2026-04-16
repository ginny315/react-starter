import { Button, Card, Table, Tag, Space, Modal, Form, Input, Select, message, Progress } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, RocketOutlined } from '@ant-design/icons';
import { useState } from 'react';
import '../system-manage.css';

interface ModelVersion {
  id: string;
  modelName: string;
  version: string;
  status: 'training' | 'deployed' | 'archived';
  accuracy: number;
  description: string;
  createdAt: string;
}

const ModelVersionsPage = () => {
  const [versions, setVersions] = useState<ModelVersion[]>([
    {
      id: '1',
      modelName: '预测模型',
      version: 'v1.0.0',
      status: 'deployed',
      accuracy: 95.5,
      description: '第一版生产模型',
      createdAt: '2024-01-01',
    },
    {
      id: '2',
      modelName: '预测模型',
      version: 'v1.1.0',
      status: 'training',
      accuracy: 0,
      description: '改进版本，正在训练中',
      createdAt: '2024-01-15',
    },
  ]);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingVersion, setEditingVersion] = useState<ModelVersion | null>(null);
  const [form] = Form.useForm();

  const columns = [
    {
      title: '模型名称',
      dataIndex: 'modelName',
      key: 'modelName',
    },
    {
      title: '版本',
      dataIndex: 'version',
      key: 'version',
      render: (version: string) => (
        <Tag color="blue">{version}</Tag>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusMap: Record<string, { text: string; color: string }> = {
          training: { text: '训练中', color: 'processing' },
          deployed: { text: '已部署', color: 'success' },
          archived: { text: '已归档', color: 'default' },
        };
        const { text, color } = statusMap[status] || { text: status, color: 'default' };
        return <Tag color={color}>{text}</Tag>;
      },
    },
    {
      title: '准确率',
      dataIndex: 'accuracy',
      key: 'accuracy',
      render: (accuracy: number, record: ModelVersion) => {
        if (record.status === 'training') {
          return <Progress percent={65} status="active" size="small" />;
        }
        return <span>{accuracy.toFixed(2)}%</span>;
      },
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: ModelVersion) => (
        <Space size="small">
          {record.status === 'deployed' && (
            <Button
              type="text"
              icon={<RocketOutlined />}
              onClick={() => handleDeploy(record)}
            >
              部署
            </Button>
          )}
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ];

  const handleDeploy = (version: ModelVersion) => {
    Modal.confirm({
      title: '确认部署',
      content: `确定要部署版本 ${version.version} 吗？`,
      onOk: () => {
        message.success('部署成功');
      },
    });
  };

  const handleEdit = (version: ModelVersion) => {
    setEditingVersion(version);
    form.setFieldsValue(version);
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个版本吗？',
      onOk: () => {
        setVersions(versions.filter((v) => v.id !== id));
        message.success('删除成功');
      },
    });
  };

  const handleAdd = () => {
    setEditingVersion(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleModalOk = () => {
    form.validateFields().then((values) => {
      if (editingVersion) {
        setVersions(
          versions.map((v) =>
            v.id === editingVersion.id ? { ...editingVersion, ...values } : v
          )
        );
        message.success('更新成功');
      } else {
        const newVersion: ModelVersion = {
          ...values,
          id: Date.now().toString(),
          status: 'training',
          accuracy: 0,
          createdAt: new Date().toISOString().split('T')[0],
        };
        setVersions([...versions, newVersion]);
        message.success('添加成功');
      }
      setIsModalVisible(false);
    });
  };

  return (
    <div className="system-manage-page">
      <Card
        title="模型版本管理"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            新建版本
          </Button>
        }
      >
        <Table
          dataSource={versions}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editingVersion ? '编辑版本' : '新建版本'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="modelName"
            label="模型名称"
            rules={[{ required: true, message: '请输入模型名称' }]}
          >
            <Input placeholder="例如: 预测模型" />
          </Form.Item>

          <Form.Item
            name="version"
            label="版本号"
            rules={[{ required: true, message: '请输入版本号' }]}
          >
            <Input placeholder="例如: v1.0.0" />
          </Form.Item>

          <Form.Item
            name="description"
            label="描述"
            rules={[{ required: true, message: '请输入描述' }]}
          >
            <Input.TextArea rows={4} placeholder="请输入版本描述" />
          </Form.Item>

          <Form.Item
            name="status"
            label="状态"
            initialValue="training"
          >
            <Select>
              <Select.Option value="training">训练中</Select.Option>
              <Select.Option value="deployed">已部署</Select.Option>
              <Select.Option value="archived">已归档</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ModelVersionsPage;
