import { Button, Card, Form, Input, Select, Space, Table, message, Modal } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { useState } from 'react';
import '../system-manage.css';

interface Model {
  id: string;
  name: string;
  type: 'llm' | 'embedding' | 'rerank';
  provider: string;
  apiBase: string;
  apiKey: string;
  maxTokens?: number;
  temperature?: number;
  status: 'active' | 'inactive';
}

const ModelSettingPage = () => {
  const [models, setModels] = useState<Model[]>([
    {
      id: '1',
      name: 'GPT-4',
      type: 'llm',
      provider: 'openai',
      apiBase: 'https://api.openai.com/v1',
      apiKey: 'sk-****',
      maxTokens: 4096,
      temperature: 0.7,
      status: 'active',
    },
    {
      id: '2',
      name: 'text-embedding-ada-002',
      type: 'embedding',
      provider: 'openai',
      apiBase: 'https://api.openai.com/v1',
      apiKey: 'sk-****',
      status: 'active',
    },
  ]);
  const [editingModel, setEditingModel] = useState<Model | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const columns = [
    {
      title: '模型名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => {
        const typeMap: Record<string, string> = {
          llm: '语言模型',
          embedding: '嵌入模型',
          rerank: '重排序模型',
        };
        return typeMap[type] || type;
      },
    },
    {
      title: '提供商',
      dataIndex: 'provider',
      key: 'provider',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <span className={status === 'active' ? 'status-active' : 'status-inactive'}>
          {status === 'active' ? '启用' : '禁用'}
        </span>
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: Model) => (
        <Space size="small">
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

  const handleEdit = (model: Model) => {
    setEditingModel(model);
    form.setFieldsValue(model);
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个模型吗？',
      onOk: () => {
        setModels(models.filter((m) => m.id !== id));
        message.success('删除成功');
      },
    });
  };

  const handleAdd = () => {
    setEditingModel(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleModalOk = () => {
    form.validateFields().then((values) => {
      if (editingModel) {
        setModels(
          models.map((m) =>
            m.id === editingModel.id ? { ...editingModel, ...values } : m
          )
        );
        message.success('更新成功');
      } else {
        const newModel: Model = {
          ...values,
          id: Date.now().toString(),
          status: 'active',
        };
        setModels([...models, newModel]);
        message.success('添加成功');
      }
      setIsModalVisible(false);
    });
  };

  return (
    <div className="system-manage-page">
      <Card
        title="模型设置"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            添加模型
          </Button>
        }
      >
        <Table
          dataSource={models}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editingModel ? '编辑模型' : '添加模型'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="模型名称"
            rules={[{ required: true, message: '请输入模型名称' }]}
          >
            <Input placeholder="例如: GPT-4" />
          </Form.Item>

          <Form.Item
            name="type"
            label="模型类型"
            rules={[{ required: true, message: '请选择模型类型' }]}
          >
            <Select>
              <Select.Option value="llm">语言模型</Select.Option>
              <Select.Option value="embedding">嵌入模型</Select.Option>
              <Select.Option value="rerank">重排序模型</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="provider"
            label="提供商"
            rules={[{ required: true, message: '请输入提供商' }]}
          >
            <Input placeholder="例如: openai" />
          </Form.Item>

          <Form.Item
            name="apiBase"
            label="API地址"
            rules={[{ required: true, message: '请输入API地址' }]}
          >
            <Input placeholder="https://api.openai.com/v1" />
          </Form.Item>

          <Form.Item
            name="apiKey"
            label="API密钥"
            rules={[{ required: true, message: '请输入API密钥' }]}
          >
            <Input.Password placeholder="sk-****" />
          </Form.Item>

          <Form.Item
            name="maxTokens"
            label="最大Token数"
          >
            <Input type="number" placeholder="4096" />
          </Form.Item>

          <Form.Item
            name="temperature"
            label="温度"
          >
            <Input type="number" step="0.1" placeholder="0.7" />
          </Form.Item>

          <Form.Item
            name="status"
            label="状态"
            initialValue="active"
          >
            <Select>
              <Select.Option value="active">启用</Select.Option>
              <Select.Option value="inactive">禁用</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ModelSettingPage;
