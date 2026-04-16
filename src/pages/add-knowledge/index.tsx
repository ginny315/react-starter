import { useParams, useNavigate, Outlet, NavLink } from 'react-router-dom';
import { Card, Tabs, Button, Space, Descriptions } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useFetchKnowledge } from '@/hooks/knowledge-hooks';
import './index.css';

const AddKnowledgePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: knowledge, isLoading } = useFetchKnowledge(id || '');

  if (isLoading) {
    return <div>加载中...</div>;
  }

  if (!knowledge) {
    return <div>知识库不存在</div>;
  }

  const tabItems = [
    {
      key: 'dataset',
      label: '数据集',
      path: `/knowledge/${id}/dataset`,
    },
    {
      key: 'configuration',
      label: '配置',
      path: `/knowledge/${id}/configuration`,
    },
    {
      key: 'testing',
      label: '测试',
      path: `/knowledge/${id}/testing`,
    },
  ];

  return (
    <div className="add-knowledge-page">
      <div className="add-knowledge-header">
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate('/knowledge')}
          className="add-knowledge-back-btn"
        >
          返回
        </Button>
        <div className="add-knowledge-title-section">
          <div>
            <h1 className="add-knowledge-title">{knowledge.name}</h1>
            <p className="add-knowledge-description">{knowledge.description || '暂无描述'}</p>
          </div>
          <Space>
            <Button>编辑</Button>
            <Button danger>删除</Button>
          </Space>
        </div>
      </div>

      <Card>
        <Descriptions column={4} bordered size="small" className="add-knowledge-meta">
          <Descriptions.Item label="文档数量">{knowledge.document_count}</Descriptions.Item>
          <Descriptions.Item label="分块数量">{knowledge.chunk_count}</Descriptions.Item>
          <Descriptions.Item label="分块方法">{knowledge.chunk_method}</Descriptions.Item>
          <Descriptions.Item label="解析器">{knowledge.parser_id}</Descriptions.Item>
        </Descriptions>

        <Tabs
          activeKey={location.pathname.split('/').pop() || 'dataset'}
          items={tabItems.map((item) => ({
            ...item,
            label: <NavLink to={item.path}>{item.label}</NavLink>,
          }))}
        />
      </Card>

      <Outlet />
    </div>
  );
};

export default AddKnowledgePage;
