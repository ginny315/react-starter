import { Card, Form, Input, Select, Button, Space, Switch, Slider } from 'antd';

const KnowledgeSetting = () => {
  const [form] = Form.useForm();

  return (
    <Card title="知识库配置">
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          chunk_method: 'automatic',
          chunk_size: 512,
          chunk_overlap: 50,
          enable_regex: false,
          remove_extra_spaces: true,
          remove_urls_emails: false,
        }}
        onFinish={(values) => console.log('Save config:', values)}
      >
        <Form.Item
          name="chunk_method"
          label="分块方法"
          rules={[{ required: true }]}
        >
          <Select>
            <Select.Option value="automatic">自动分块</Select.Option>
            <Select.Option value="manual">手动分块</Select.Option>
            <Select.Option value="qa">问答分块</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item name="chunk_size" label="分块大小">
          <Slider min={100} max={2000} step={50} marks={{ 100: '100', 512: '512', 1000: '1000', 2000: '2000' }} />
        </Form.Item>

        <Form.Item name="chunk_overlap" label="分块重叠">
          <Slider min={0} max={200} step={10} marks={{ 0: '0', 50: '50', 100: '100', 200: '200' }} />
        </Form.Item>

        <Form.Item name="enable_regex" label="启用正则表达式" valuePropName="checked">
          <Switch />
        </Form.Item>

        <Form.Item name="remove_extra_spaces" label="移除多余空格" valuePropName="checked">
          <Switch />
        </Form.Item>

        <Form.Item name="remove_urls_emails" label="移除URL和邮箱" valuePropName="checked">
          <Switch />
        </Form.Item>

        <Form.Item name="description" label="描述">
          <Input.TextArea rows={4} placeholder="知识库描述" />
        </Form.Item>

        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit">保存配置</Button>
            <Button onClick={() => form.resetFields()}>重置</Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default KnowledgeSetting;
