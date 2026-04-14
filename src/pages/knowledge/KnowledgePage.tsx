import { Button, Card, Col, Input, Row, message, Modal, Form, Select, Tag } from 'antd';
import { PlusOutlined, SearchOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { useFetchKnowledgeList, useDeleteKnowledge, useCreateKnowledge } from '@/hooks/knowledge-hooks';
import { useNavigate } from 'react-router-dom';

const KnowledgePage = () => {
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  const { data } = useFetchKnowledgeList({
    page: 1,
    page_size: 100,
    keyword: searchKeyword,
  });
  const deleteKnowledge = useDeleteKnowledge();
  const createKnowledge = useCreateKnowledge();

  const knowledgeList = data?.data || [];

  const handleSearch = (value: string) => {
    setSearchKeyword(value);
  };

  const handleDelete = (ids: string[]) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除这 ${ids.length} 个知识库吗？`,
      onOk: () => {
        deleteKnowledge.mutate(ids);
      },
    });
  };

  const handleCreate = () => {
    setIsModalVisible(true);
  };

  const handleModalOk = () => {
    form.validateFields().then((values) => {
      createKnowledge.mutate(values, {
        onSuccess: (data) => {
          message.success('创建成功');
          setIsModalVisible(false);
          form.resetFields();
          navigate(`/knowledge/${data.id}`);
        },
      });
    });
  };

  const getPermissionTag = (permission: string) => {
    const map: Record<string, { text: string; color: string }> = {
      owner: { text: '所有者', color: 'red' },
      manage: { text: '管理', color: 'orange' },
      use: { text: '使用', color: 'blue' },
    };
    const { text, color } = map[permission] || { text: permission, color: 'default' };
    return <Tag color={color}>{text}</Tag>;
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">知识库</h1>
          <p className="text-gray-500">管理和配置您的知识库</p>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          创建知识库
        </Button>
      </div>

      <div className="mb-6">
        <Input.Search
          placeholder="搜索知识库..."
          allowClear
          enterButton={<SearchOutlined />}
          size="large"
          onSearch={handleSearch}
          onChange={(e) => setSearchKeyword(e.target.value)}
        />
      </div>

      <Row gutter={[16, 16]}>
        {knowledgeList.map((knowledge) => (
          <Col key={knowledge.id} xs={24} sm={12} md={8} lg={6}>
            <Card
              hoverable
              className="h-full"
              onClick={() => navigate(`/knowledge/${knowledge.id}`)}
              actions={[
                <Button
                  key="edit"
                  type="text"
                  icon={<EditOutlined />}
                  onClick={(e) => {
                    e.stopPropagation();
                    // 编辑逻辑
                  }}
                >
                  编辑
                </Button>,
                <Button
                  key="delete"
                  type="text"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete([knowledge.id]);
                  }}
                >
                  删除
                </Button>,
              ]}
            >
              <div className="mb-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                    {knowledge.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{knowledge.name}</h3>
                    {getPermissionTag(knowledge.permission)}
                  </div>
                </div>
              </div>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>文档数量:</span>
                  <span className="font-medium">{knowledge.document_count}</span>
                </div>
                <div className="flex justify-between">
                  <span>分块数量:</span>
                  <span className="font-medium">{knowledge.chunk_count}</span>
                </div>
                <div className="flex justify-between">
                  <span>创建时间:</span>
                  <span className="font-medium">{new Date(knowledge.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal
        title="创建知识库"
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="知识库名称"
            rules={[{ required: true, message: '请输入知识库名称' }]}
          >
            <Input placeholder="请输入知识库名称" />
          </Form.Item>

          <Form.Item name="description" label="描述">
            <Input.TextArea rows={4} placeholder="请输入知识库描述" />
          </Form.Item>

          <Form.Item
            name="chunk_method"
            label="分块方法"
            rules={[{ required: true, message: '请选择分块方法' }]}
            initialValue="automatic"
          >
            <Select>
              <Select.Option value="automatic">自动分块</Select.Option>
              <Select.Option value="manual">手动分块</Select.Option>
              <Select.Option value="qa">问答分块</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="parser_id"
            label="解析器"
            rules={[{ required: true, message: '请选择解析器' }]}
            initialValue="naive"
          >
            <Select>
              <Select.Option value="naive">Naive</Select.Option>
              <Select.Option value="resume">Resume</Select.Option>
              <Select.Option value="laws">Laws</Select.Option>
              <Select.Option value="paper">Paper</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default KnowledgePage;
