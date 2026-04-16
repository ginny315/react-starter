import { Card, Form, Input, Button, message } from 'antd';
import { LockOutlined } from '@ant-design/icons';
import { useChangePassword } from '@/hooks/user-setting-hooks';
import './PasswordPage.css';

const PasswordPage = () => {
  const changePassword = useChangePassword();
  const [form] = Form.useForm();

  const handleFinish = (values: any) => {
    changePassword.mutate({
      oldPassword: values.oldPassword,
      newPassword: values.newPassword,
    });
  };

  return (
    <Card title="修改密码" className="password-page-card">
      <div className="password-content">
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFinish}
          className="password-form"
        >
          <Form.Item
            name="oldPassword"
            label="当前密码"
            rules={[{ required: true, message: '请输入当前密码' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="请输入当前密码"
            />
          </Form.Item>

          <Form.Item
            name="newPassword"
            label="新密码"
            rules={[
              { required: true, message: '请输入新密码' },
              { min: 8, message: '密码长度至少为8位' },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="请输入新密码"
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="确认新密码"
            dependencies={['newPassword']}
            rules={[
              { required: true, message: '请确认新密码' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('newPassword') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('两次输入的密码不一致'));
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="请再次输入新密码"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={changePassword.isPending}
              className="password-submit-btn"
            >
              修改密码
            </Button>
          </Form.Item>
        </Form>

        <div className="password-security-tips">
          <h4>密码安全建议：</h4>
          <ul>
            <li>密码长度至少8位</li>
            <li>包含大小写字母、数字和特殊字符</li>
            <li>不要使用与其他网站相同的密码</li>
            <li>定期更换密码以提高安全性</li>
          </ul>
        </div>
      </div>
    </Card>
  );
};

export default PasswordPage;
