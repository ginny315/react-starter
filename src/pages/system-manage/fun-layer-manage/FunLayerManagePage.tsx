import { Button, Card, Table, Space, Modal, Form, Input, Select, message, Switch } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { useState } from 'react';
import '../system-manage.css';

interface FunLayer {
  id: string;
  name: string;
  description: string;
  type: 'preprocessing' | 'model' | 'postprocessing';
  status: 'active' | 'inactive';
  priority: number;
  createdAt: string;
}

const FunLayerManagePage = () => {
  const [funLayers, setFunLayers] = useState<FunLayer[]>([
    {
      id: '1',
      name: '数据预处理层',
      description: '对输入数据进行清洗和标准化',
      type: 'preprocessing',
      status: 'active',
      priority: 1,
      createdAt: '2024-01-01',
    },
    {
      id: '2',
      name: '模型推理层',
      description: '执行模型推理任务',
      type: 'model',
      status: 'active',
      priority: 2,
      createdAt: '2024-01-01',
    },
  ]);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingLayer, setEditingLayer] = useState<FunLayer | null>(null);
  const [form] = Form.useForm();

  const columns = [
    {
      title: '名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => {
        const typeMap: Record<string, string> = {
          preprocessing: '预处理',
          model: '模型',
          postprocessing: '后处理',
        };
        return typeMap[type] || type;
      },
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority: number) => `Level ${priority}`,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string, record: FunLayer) => (
        <Switch
          checked={status === 'active'}
          onChange={(checked) => handleToggleStatus(record.id, checked)}
        />
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: FunLayer) => (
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

  const handleToggleStatus = (id: string, checked: boolean) => {
    setFunLayers(
      funLayers.map((layer) =>
        layer.id === id ? { ...layer, status: checked ? 'active' : 'inactive' } : layer
      )
    );
    message.success(checked ? '已启用' : '已禁用');
  };

  const handleEdit = (layer: FunLayer) => {
    setEditingLayer(layer);
    form.setFieldsValue(layer);
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个功能层吗？',
      onOk: () => {
        setFunLayers(funLayers.filter((l) => l.id !== id));
        message.success('删除成功');
      },
    });
  };

  const handleAdd = () => {
    setEditingLayer(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleModalOk = () => {
    form.validateFields().then((values) => {
      if (editingLayer) {
        setFunLayers(
          funLayers.map((l) =>
            l.id === editingLayer.id ? { ...editingLayer, ...values } : l
          )
        );
        message.success('更新成功');
      } else {
        const newLayer: FunLayer = {
          ...values,
          id: Date.now().toString(),
          status: 'active',
          createdAt: new Date().toISOString().split('T')[0],
        };
        setFunLayers([...funLayers, newLayer]);
        message.success('添加成功');
      }
      setIsModalVisible(false);
    });
  };

  return (
    <div className="system-manage-page">
      <Card
        title="功能层管理"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            添加功能层
          </Button>
        }
      >
        <Table
          dataSource={funLayers}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editingLayer ? '编辑功能层' : '添加功能层'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="名称"
            rules={[{ required: true, message: '请输入名称' }]}
          >
            <Input placeholder="请输入功能层名称" />
          </Form.Item>

          <Form.Item
            name="description"
            label="描述"
            rules={[{ required: true, message: '请输入描述' }]}
          >
            <Input.TextArea rows={4} placeholder="请输入描述" />
          </Form.Item>

          <Form.Item
            name="type"
            label="类型"
            rules={[{ required: true, message: '请选择类型' }]}
          >
            <Select>
              <Select.Option value="preprocessing">预处理</Select.Option>
              <Select.Option value="model">模型</Select.Option>
              <Select.Option value="postprocessing">后处理</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="priority"
            label="优先级"
            rules={[{ required: true, message: '请输入优先级' }]}
            initialValue={1}
          >
            <Input type="number" min={1} max={10} placeholder="1-10" />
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

export default FunLayerManagePage;
