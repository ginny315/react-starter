import { Card, Form, Input, Button } from 'antd';

const EmailPage = () => {
  return (
    <Card title="邮箱设置">
      <Form layout="vertical">
        <Form.Item name="email" label="邮箱地址">
          <Input placeholder="请输入邮箱地址" />
        </Form.Item>
        <Form.Item>
          <Button type="primary">验证邮箱</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default EmailPage;
