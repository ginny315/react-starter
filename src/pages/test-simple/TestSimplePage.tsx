import { Card, Typography } from 'antd';

const { Title, Paragraph } = Typography;

export const TestSimplePage = () => {
  return (
    <div style={{ padding: 24 }}>
      <Card>
        <Title level={2}>简单测试页面</Title>
        <Paragraph>如果你能看到这个页面，说明基础路由正常工作。</Paragraph>
        <Paragraph>测试内容：1, 2, 3</Paragraph>
      </Card>
    </div>
  );
};
