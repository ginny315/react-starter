import { Card, Form, Switch, Select, Button, Space } from 'antd';

const SystemPage = () => {
  const [form] = Form.useForm();

  return (
    <Card title="系统设置">
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          notifications: true,
          emailNotifications: false,
          theme: 'light',
          autoSave: true,
        }}
        onFinish={(values) => console.log(values)}
      >
        <Form.Item name="notifications" label="启用通知" valuePropName="checked">
          <Switch />
        </Form.Item>

        <Form.Item name="emailNotifications" label="邮件通知" valuePropName="checked">
          <Switch />
        </Form.Item>

        <Form.Item name="theme" label="主题">
          <Select>
            <Select.Option value="light">浅色</Select.Option>
            <Select.Option value="dark">深色</Select.Option>
            <Select.Option value="auto">跟随系统</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item name="autoSave" label="自动保存" valuePropName="checked">
          <Switch />
        </Form.Item>

        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit">保存设置</Button>
            <Button onClick={() => form.resetFields()}>重置</Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default SystemPage;
