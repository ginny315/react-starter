import { Button, Card, Table, Space, Modal, Form, Input, Select, message } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, CopyOutlined } from '@ant-design/icons';
import { useState } from 'react';
import '../system-manage.css';

interface VcTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  parameters: Record<string, any>;
  createdAt: string;
}

const VcTemplatesPage = () => {
  const [templates, setTemplates] = useState<VcTemplate[]>([
    {
      id: '1',
      name: '分子对接模板',
      description: '用于分子对接筛选的模板',
      category: 'docking',
      parameters: {
        maxMolecules: 1000,
        threshold: 0.5,
      },
      createdAt: '2024-01-01',
    },
    {
      id: '2',
      name: '药效团筛选模板',
      description: '基于药效团的虚拟筛选模板',
      category: 'pharmacophore',
      parameters: {
        maxMolecules: 500,
        features: ['hydrogen', 'aromatic'],
      },
      createdAt: '2024-01-01',
    },
  ]);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<VcTemplate | null>(null);
  const [form] = Form.useForm();

  const columns = [
    {
      title: '模板名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: '类别',
      dataIndex: 'category',
      key: 'category',
      render: (category: string) => {
        const categoryMap: Record<string, string> = {
          docking: '分子对接',
          pharmacophore: '药效团',
          qsar: 'QSAR',
          similarity: '相似性搜索',
        };
        return categoryMap[category] || category;
      },
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: VcTemplate) => (
        <Space size="small">
          <Button
            type="text"
            icon={<CopyOutlined />}
            onClick={() => handleDuplicate(record)}
          >
            复制
          </Button>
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

  const handleEdit = (template: VcTemplate) => {
    setEditingTemplate(template);
    form.setFieldsValue(template);
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个模板吗？',
      onOk: () => {
        setTemplates(templates.filter((t) => t.id !== id));
        message.success('删除成功');
      },
    });
  };

  const handleDuplicate = (template: VcTemplate) => {
    const newTemplate: VcTemplate = {
      ...template,
      id: Date.now().toString(),
      name: `${template.name} (副本)`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setTemplates([...templates, newTemplate]);
    message.success('复制成功');
  };

  const handleAdd = () => {
    setEditingTemplate(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleModalOk = () => {
    form.validateFields().then((values) => {
      if (editingTemplate) {
        setTemplates(
          templates.map((t) =>
            t.id === editingTemplate.id ? { ...editingTemplate, ...values } : t
          )
        );
        message.success('更新成功');
      } else {
        const newTemplate: VcTemplate = {
          ...values,
          id: Date.now().toString(),
          parameters: {},
          createdAt: new Date().toISOString().split('T')[0],
        };
        setTemplates([...templates, newTemplate]);
        message.success('添加成功');
      }
      setIsModalVisible(false);
    });
  };

  return (
    <div className="system-manage-page">
      <Card
        title="虚拟筛选模板"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            创建模板
          </Button>
        }
      >
        <Table
          dataSource={templates}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editingTemplate ? '编辑模板' : '创建模板'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="模板名称"
            rules={[{ required: true, message: '请输入模板名称' }]}
          >
            <Input placeholder="请输入模板名称" />
          </Form.Item>

          <Form.Item
            name="description"
            label="描述"
            rules={[{ required: true, message: '请输入描述' }]}
          >
            <Input.TextArea rows={4} placeholder="请输入模板描述" />
          </Form.Item>

          <Form.Item
            name="category"
            label="类别"
            rules={[{ required: true, message: '请选择类别' }]}
          >
            <Select>
              <Select.Option value="docking">分子对接</Select.Option>
              <Select.Option value="pharmacophore">药效团</Select.Option>
              <Select.Option value="qsar">QSAR</Select.Option>
              <Select.Option value="similarity">相似性搜索</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default VcTemplatesPage;
