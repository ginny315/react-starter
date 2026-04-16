import { Card, Table, Button, Space, Modal, Form, Input, Tag } from 'antd';
import { PlusOutlined, DeleteOutlined, CopyOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { COLORS } from '@/utils/theme';
import './ApiPage.css';

interface ApiKey {
  id: string;
  name: string;
  key: string;
  createdAt: string;
  lastUsed?: string;
}

const ApiPage = () => {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([
    {
      id: '1',
      name: 'Production API',
      key: 'sk-xxxx-xxxx-xxxx-xxxx',
      createdAt: '2024-01-01',
      lastUsed: '2024-01-15',
    },
  ]);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newKey, setNewKey] = useState<string>('');
  const [form] = Form.useForm();

  const columns = [
    { title: '名称', dataIndex: 'name', key: 'name' },
    {
      title: 'API密钥',
      dataIndex: 'key',
      key: 'key',
      render: (key: string) => <Tag color={COLORS.morandiBlue}>••••{key.slice(-4)}</Tag>,
    },
    { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt' },
    { title: '最后使用', dataIndex: 'lastUsed', key: 'lastUsed' },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space>
          <Button type="link" size="small">复制</Button>
          <Button type="link" danger size="small" icon={<DeleteOutlined />}>删除</Button>
        </Space>
      ),
    },
  ];

  const handleCreate = () => {
    setIsModalVisible(true);
  };

  const handleModalOk = () => {
    form.validateFields().then((values) => {
      const key = `sk-${Math.random().toString(36).slice(2, 6)}-${Math.random().toString(36).slice(2, 6)}-${Math.random().toString(36).slice(2, 6)}-${Math.random().toString(36).slice(2, 6)}`;
      const newApiKey: ApiKey = {
        id: Date.now().toString(),
        name: values.name,
        key,
        createdAt: new Date().toISOString().split('T')[0],
      };
      setApiKeys([...apiKeys, newApiKey]);
      setNewKey(key);
      setIsModalVisible(false);
      form.resetFields();
    });
  };

  return (
    <Card
      title="API密钥"
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={handleCreate} className="api-create-btn">创建密钥</Button>}
      className="api-page-card"
    >
      <Table dataSource={apiKeys} columns={columns} rowKey="id" pagination={false} className="api-table" />

      {newKey && (
        <Modal
          title="API密钥已创建"
          open={!!newKey}
          onOk={() => setNewKey('')}
          onCancel={() => setNewKey('')}
        >
          <div className="api-warning-box">
            <p>请立即复制并保存此密钥，它不会再显示。</p>
          </div>
          <div className="api-key-display">
            <code>{newKey}</code>
          </div>
        </Modal>
      )}

      <Modal
        title="创建API密钥"
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
      >
        <Form form={form} layout="vertical" className="api-create-form">
          <Form.Item
            name="name"
            label="密钥名称"
            rules={[{ required: true, message: '请输入密钥名称' }]}
          >
            <Input placeholder="例如：Production API" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default ApiPage;
