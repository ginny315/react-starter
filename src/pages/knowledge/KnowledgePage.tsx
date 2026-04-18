import { Button, Card, Col, Input, Row, message, Modal, Form, Select, Tag, Empty } from 'antd';
import { PlusOutlined, SearchOutlined, DeleteOutlined, EditOutlined, InboxOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { useFetchKnowledgeList, useDeleteKnowledge, useCreateKnowledge } from '@/hooks/knowledge-hooks';
import { useNavigate } from 'react-router-dom';
import { useTranslate } from '@/hooks/common-hooks';
import { COLORS, SPACING } from '@/utils/theme';
import './KnowledgePage.css';

const KnowledgePage = () => {
  const { t } = useTranslate();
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
      title: t('knowledge.confirmDelete'),
      content: t('knowledge.confirmDeleteContent', { count: ids.length }),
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
          message.success(t('knowledge.createSuccess'));
          setIsModalVisible(false);
          form.resetFields();
          navigate(`/knowledge/${data.id}`);
        },
      });
    });
  };

  const getPermissionTag = (permission: string) => {
    const map: Record<string, { text: string; color: string }> = {
      owner: { text: t('knowledge.owner'), color: COLORS.morandiPink },
      manage: { text: t('knowledge.manage'), color: COLORS.morandiBeige },
      use: { text: t('knowledge.use'), color: COLORS.morandiBlue },
    };
    const { text, color } = map[permission] || { text: permission, color: COLORS.morandiSlate };
    return <Tag color={color}>{text}</Tag>;
  };

  return (
    <div className="knowledge-page">
      {/* 页面头部 */}
      <div className="knowledge-header">
        <div className="knowledge-header-info">
          <h1>{t('knowledge.title')}</h1>
          <p>{t('knowledge.myKnowledge')}</p>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          {t('knowledge.createKnowledge')}
        </Button>
      </div>

      {/* 搜索区域 */}
      <div className="knowledge-search">
        <Input.Search
          placeholder={t('knowledge.searchPlaceholder')}
          allowClear
          enterButton={<SearchOutlined />}
          size="large"
          onSearch={handleSearch}
          onChange={(e) => setSearchKeyword(e.target.value)}
        />
      </div>

      {/* 知识库列表 */}
      {knowledgeList.length > 0 ? (
        <Row gutter={[SPACING.lg, SPACING.lg]} className="knowledge-grid">
          {knowledgeList.map((knowledge) => (
            <Col key={knowledge.id} xs={24} sm={12} md={8} lg={6}>
              <Card
                hoverable
                className="knowledge-card"
                onClick={() => navigate(`/knowledge/${knowledge.id}`)}
              >
                <div className="knowledge-card-body">
                  {/* 卡片头部 */}
                  <div className="knowledge-card-header">
                    <div className="knowledge-card-icon-wrapper">
                      <div className="knowledge-card-icon">
                        {knowledge.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="knowledge-card-title-section">
                        <h3 className="knowledge-card-title">{knowledge.name}</h3>
                        {getPermissionTag(knowledge.permission)}
                      </div>
                    </div>
                  </div>

                  {/* 统计信息 */}
                  <div className="knowledge-card-stats">
                    <div className="knowledge-stat-row">
                      <span className="knowledge-stat-label">文档数量:</span>
                      <span className="knowledge-stat-value">{knowledge.document_count}</span>
                    </div>
                    <div className="knowledge-stat-row">
                      <span className="knowledge-stat-label">分块数量:</span>
                      <span className="knowledge-stat-value">{knowledge.chunk_count}</span>
                    </div>
                    <div className="knowledge-stat-row">
                      <span className="knowledge-stat-label">创建时间:</span>
                      <span className="knowledge-stat-value">
                        {new Date(knowledge.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 操作按钮 */}
                <div className="knowledge-card-actions">
                  <Button
                    className="knowledge-action-btn"
                    icon={<EditOutlined />}
                    onClick={(e) => {
                      e.stopPropagation();
                      // 编辑逻辑
                    }}
                  >
                    编辑
                  </Button>
                  <Button
                    className="knowledge-action-btn delete"
                    icon={<DeleteOutlined />}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete([knowledge.id]);
                    }}
                  >
                    删除
                  </Button>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <div className="knowledge-empty-state">
          <InboxOutlined className="knowledge-empty-icon" />
          <div className="knowledge-empty-text">
            {searchKeyword ? '没有找到匹配的知识库' : '暂无知识库，点击上方按钮创建'}
          </div>
        </div>
      )}

      {/* 创建知识库对话框 */}
      <Modal
        title="创建知识库"
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={600}
        className="create-knowledge-modal"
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
