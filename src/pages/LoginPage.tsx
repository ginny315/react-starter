import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Card, Typography, Tabs, message, Checkbox, Spin } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { COLORS } from '@/utils/theme';
import { loadIcon } from '@/utils/icon-loader';
import { DEFAULT_AUTH_CONFIG } from '@/config/auth-config';

const { Title, Text, Paragraph } = Typography;
const { TabPane } = Tabs;

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('login');
  const [rememberMe, setRememberMe] = useState(false);

  const [UserIcon, setUserIcon] = useState<React.ComponentType<any> | null>(null);
  const [LockIcon, setLockIcon] = useState<React.ComponentType<any> | null>(null);
  const [LoginIcon, setLoginIcon] = useState<React.ComponentType<any> | null>(null);

  // 判断是否使用 Logto 登录
  const isLogtoEnabled = DEFAULT_AUTH_CONFIG.type === 'logto';

  useEffect(() => {
    loadIcon('UserOutlined').then(setUserIcon);
    loadIcon('LockOutlined').then(setLockIcon);
    loadIcon('LoginOutlined').then(setLoginIcon);
  }, []);

  // 如果是 Logto 模式,自动跳转到 Logto 登录
  useEffect(() => {
    if (isLogtoEnabled) {
      // 延迟一下,确保组件已挂载
      const timer = setTimeout(() => {
        (login as () => void)();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isLogtoEnabled, login]);

  const from = (location.state as any)?.from?.pathname || '/dashboard';

  const onLoginFinish = async (values: any) => {
    try {
      setLoading(true);
      // 传递"记住我"选项到登录函数
      await login(values.username, values.password, values.rememberMe);
      setTimeout(() => {
        navigate(from, { replace: true });
      }, 500);
    } catch (error) {
      // 错误信息已在 login 函数中处理
    } finally {
      setLoading(false);
    }
  };

  const onRegisterFinish = async (_values: any) => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      message.success('注册成功,请登录');
      setActiveTab('login');
    } catch (error) {
      message.error('注册失败');
    } finally {
      setLoading(false);
    }
  };

  // 如果是 Logto 模式,显示加载中
  if (isLogtoEnabled) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: COLORS.bgSecondary,
        flexDirection: 'column',
        gap: '16px'
      }}>
        <Spin size="large" description="正在跳转到登录页面..." />
        <p style={{ color: COLORS.textSecondary, marginTop: '16px' }}>
          正在跳转到 Logto 登录页面...
        </p>
      </div>
    );
  }

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: COLORS.bgSecondary,
    position: 'relative',
    overflow: 'hidden',
  };

  const backgroundDecorationStyle: React.CSSProperties = {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `radial-gradient(circle at 20% 50%, ${COLORS.primary}15 0%, transparent 50%)`,
    pointerEvents: 'none' as const,
  };

  const cardStyle: React.CSSProperties = {
    width: '100%',
    maxWidth: 420,
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
    borderRadius: 16,
    position: 'relative' as const,
    zIndex: 1,
    border: `1px solid ${COLORS.borderLight}`,
  };

  const headerStyle: React.CSSProperties = {
    textAlign: 'center',
    marginBottom: '32px',
  };

  const iconContainerStyle: React.CSSProperties = {
    width: 64,
    height: 64,
    borderRadius: '50%',
    background: COLORS.primary,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 16px',
  };

  const titleStyle: React.CSSProperties = {
    color: COLORS.textPrimary,
    margin: 0,
  };

  const subtitleStyle: React.CSSProperties = {
    color: COLORS.textSecondary,
  };

  const formItemExtraStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const linkStyle: React.CSSProperties = {
    color: COLORS.primary,
    textDecoration: 'none',
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    height: 44,
    fontSize: 16,
  };

  const footerStyle: React.CSSProperties = {
    textAlign: 'center',
    padding: '16px 0',
    borderTop: `1px solid ${COLORS.borderLight}`,
    marginTop: '16px',
  };

  const footerTextStyle: React.CSSProperties = {
    color: COLORS.textSecondary,
    margin: 0,
    fontSize: 12,
  };

  return (
    <div style={containerStyle}>
      <div style={backgroundDecorationStyle} />

      <Card style={cardStyle}>
        <div style={headerStyle}>
          <div style={iconContainerStyle}>
            {LoginIcon && <LoginIcon style={{ fontSize: 32, color: '#fff' }} />}
          </div>
          <Title level={2} style={titleStyle}>
            欢迎回来
          </Title>
          <Text style={subtitleStyle}>登录到您的账户</Text>
        </div>

        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          centered
          style={{ marginBottom: '24px' }}
        >
          <TabPane tab="登录" key="login">
            <Form
              name="login"
              onFinish={onLoginFinish}
              autoComplete="off"
              initialValues={{ remember: true }}
            >
              <Form.Item
                name="username"
                rules={[{ required: true, message: '请输入用户名' }]}
              >
                <Input
                  prefix={UserIcon ? <UserIcon style={{ color: COLORS.textSecondary }} /> : null}
                  placeholder="用户名"
                  size="large"
                />
              </Form.Item>

              <Form.Item
                name="password"
                rules={[{ required: true, message: '请输入密码' }]}
              >
                <Input.Password
                  prefix={LockIcon ? <LockIcon style={{ color: COLORS.textSecondary }} /> : null}
                  placeholder="密码"
                  size="large"
                />
              </Form.Item>

              <Form.Item>
                <div style={formItemExtraStyle}>
                  <Form.Item name="remember" valuePropName="checked" noStyle>
                    <Checkbox
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    >
                      记住我
                    </Checkbox>
                  </Form.Item>
                  <a
                    href="#"
                    style={linkStyle}
                  >
                    忘记密码?
                  </a>
                </div>
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  block
                  size="large"
                  style={buttonStyle}
                >
                  登录
                </Button>
              </Form.Item>
            </Form>
          </TabPane>

          <TabPane tab="注册" key="register">
            <Form
              name="register"
              onFinish={onRegisterFinish}
              autoComplete="off"
            >
              <Form.Item
                name="username"
                rules={[{ required: true, message: '请输入用户名' }]}
              >
                <Input
                  prefix={UserIcon ? <UserIcon style={{ color: COLORS.textSecondary }} /> : null}
                  placeholder="用户名"
                  size="large"
                />
              </Form.Item>

              <Form.Item
                name="email"
                rules={[
                  { required: true, message: '请输入邮箱' },
                  { type: 'email', message: '请输入有效的邮箱地址' },
                ]}
              >
                <Input
                  prefix={UserIcon ? <UserIcon style={{ color: COLORS.textSecondary }} /> : null}
                  placeholder="邮箱"
                  size="large"
                />
              </Form.Item>

              <Form.Item
                name="password"
                rules={[
                  { required: true, message: '请输入密码' },
                  { min: 6, message: '密码至少6位' },
                ]}
              >
                <Input.Password
                  prefix={LockIcon ? <LockIcon style={{ color: COLORS.textSecondary }} /> : null}
                  placeholder="密码"
                  size="large"
                />
              </Form.Item>

              <Form.Item
                name="confirmPassword"
                dependencies={['password']}
                rules={[
                  { required: true, message: '请确认密码' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('两次输入的密码不一致'));
                    },
                  }),
                ]}
              >
                <Input.Password
                  prefix={LockIcon ? <LockIcon style={{ color: COLORS.textSecondary }} /> : null}
                  placeholder="确认密码"
                  size="large"
                />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  block
                  size="large"
                  style={buttonStyle}
                >
                  注册
                </Button>
              </Form.Item>
            </Form>
          </TabPane>
        </Tabs>

        <div style={footerStyle}>
          <Paragraph style={footerTextStyle}>
            演示账户: admin / 123456
          </Paragraph>
          <Paragraph style={{...footerTextStyle, marginTop: 8}}>
            或: user / 123456
          </Paragraph>
        </div>
      </Card>
    </div>
  );
};

export default LoginPage;