import { Card, Form, Input, Button } from 'antd';

const PhonePage = () => {
  return (
    <Card title="手机设置">
      <Form layout="vertical">
        <Form.Item name="phone" label="手机号码">
          <Input placeholder="请输入手机号码" />
        </Form.Item>
        <Form.Item>
          <Button type="primary">验证手机</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default PhonePage;
