import React, { useState, useEffect, useCallback } from 'react';
import { Form, Input, Button, Card, Typography, Tabs, message, Checkbox, Spin } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslate } from '@/hooks/common-hooks';
import { COLORS } from '@/utils/theme';
import { DEFAULT_AUTH_CONFIG } from '@/config/auth-config';
import { useIconLoader } from '@/hooks/useIconLoader';
import { useRememberMe } from '@/hooks/useRememberMe';
import { PasswordStrengthIndicator } from '@/components/PasswordStrengthIndicator';
import { ForgotPasswordModal } from '@/components/ForgotPasswordModal';
import {
  containerStyle,
  backgroundDecorationStyle,
  cardStyle,
  headerStyle,
  iconContainerStyle,
  titleStyle,
  subtitleStyle,
  formItemExtraStyle,
  linkStyle,
  buttonStyle,
  footerStyle,
  footerTextStyle,
  loadingContainerStyle,
  loadingTextStyle,
} from '@/pages/styles/loginStyles';

const { Title, Text, Paragraph } = Typography;
const { TabPane } = Tabs;

interface LoginFormData {
  username: string;
  password: string;
  remember?: boolean;
}

interface RegisterFormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const LoginPage: React.FC = () => {
  const { t } = useTranslate();
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('login');
  const [registerPassword, setRegisterPassword] = useState('');
  const [shakeAnimation, setShakeAnimation] = useState(false);
  const [forgotPasswordVisible, setForgotPasswordVisible] = useState(false);
  const [form] = Form.useForm();

  // 判断是否使用 Logto 登录
  const isLogtoEnabled = DEFAULT_AUTH_CONFIG.type === 'logto';

  // 使用自定义 Hook 加载图标
  const { icons, loading: iconsLoading } = useIconLoader(
    'UserOutlined',
    'LockOutlined',
    'LoginOutlined',
    'MailOutlined',
    'EyeOutlined',
    'EyeInvisibleOutlined'
  );

  // 使用记住我功能
  const {
    rememberedUsername,
    saveUsername,
    saveCredentials,
    clearCredentials,
  } = useRememberMe();

  const UserIcon = icons['UserOutlined'];
  const LockIcon = icons['LockOutlined'];
  const LoginIcon = icons['LoginOutlined'];
  const MailIcon = icons['MailOutlined'];

  // 设置初始表单值
  useEffect(() => {
    if (rememberedUsername) {
      form.setFieldsValue({ username: rememberedUsername, remember: true });
    }
  }, [rememberedUsername, form]);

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

  // 登录处理函数
  const onLoginFinish = useCallback(async (values: LoginFormData) => {
    try {
      setLoading(true);

      // 处理记住我功能
      if (values.remember) {
        saveCredentials(values.username, values.password);
      } else {
        clearCredentials();
      }

      // 调用登录函数
      await login(values.username, values.password, values.remember);

      message.success(t('auth.loginSuccess') || '登录成功');

      setTimeout(() => {
        navigate(from, { replace: true });
      }, 300);
    } catch (error) {
      // 触发抖动动画
      setShakeAnimation(true);
      setTimeout(() => setShakeAnimation(false), 500);
    } finally {
      setLoading(false);
    }
  }, [login, navigate, from, saveCredentials, clearCredentials, t]);

  // 注册处理函数
  const onRegisterFinish = useCallback(async (values: RegisterFormData) => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      message.success(t('auth.registerSuccess') || '注册成功');
      form.resetFields();
      setActiveTab('login');
    } catch (error) {
      message.error(t('auth.registerFailed') || '注册失败');
    } finally {
      setLoading(false);
    }
  }, [t, form]);

  // 如果是 Logto 模式,显示加载中
  if (isLogtoEnabled) {
    return (
      <div style={loadingContainerStyle}>
        <Spin size="large" />
        <p style={loadingTextStyle}>
          {t('auth.redirectToLogin') || '正在跳转到登录页面...'}
        </p>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <style>
        {`
          @keyframes gradientShift {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.8; }
          }
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
            20%, 40%, 60%, 80% { transform: translateX(4px); }
          }
          .shake-animation {
            animation: shake 0.5s ease-in-out;
          }
          .icon-hover:hover {
            transform: scale(1.1);
            box-shadow: 0 12px 32px ${COLORS.primary}40;
          }
          .login-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 24px 72px ${COLORS.primary}20, 0 12px 32px rgba(0, 0, 0, 0.12);
          }
        `}
      </style>
      <div style={backgroundDecorationStyle} />

      <Card
        style={cardStyle}
        className={`login-card ${shakeAnimation ? 'shake-animation' : ''}`}
      >
        <div style={headerStyle}>
          <div
            style={iconContainerStyle}
            className="icon-hover"
          >
            {LoginIcon && <LoginIcon style={{ fontSize: 36, color: '#fff' }} />}
          </div>
          <Title level={2} style={titleStyle}>
            {t('auth.loginTitle') || '欢迎回来'}
          </Title>
          <Text style={subtitleStyle}>
            {t('auth.loginSubtitle') || '登录到您的账户'}
          </Text>
        </div>

        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          centered
          style={{ marginBottom: '24px' }}
        >
          <TabPane tab={t('auth.login') || '登录'} key="login">
            <Form
              form={form}
              name="login"
              onFinish={onLoginFinish}
              autoComplete="off"
              initialValues={{ remember: true }}
            >
              <Form.Item
                name="username"
                rules={[{ required: true, message: t('auth.enterUsername') || '请输入用户名' }]}
              >
                <Input
                  prefix={UserIcon ? <UserIcon style={{ color: COLORS.textSecondary }} /> : null}
                  placeholder={t('auth.username') || '用户名'}
                  size="large"
                  autoComplete="username"
                />
              </Form.Item>

              <Form.Item
                name="password"
                rules={[{ required: true, message: t('auth.enterPassword') || '请输入密码' }]}
              >
                <Input.Password
                  prefix={LockIcon ? <LockIcon style={{ color: COLORS.textSecondary }} /> : null}
                  placeholder={t('auth.password') || '密码'}
                  size="large"
                  autoComplete="current-password"
                />
              </Form.Item>

              <Form.Item>
                <div style={formItemExtraStyle}>
                  <Form.Item name="remember" valuePropName="checked" noStyle>
                    <Checkbox>
                      {t('auth.rememberMe') || '记住我'}
                    </Checkbox>
                  </Form.Item>
                  <a
                    href="#"
                    style={linkStyle}
                    onClick={(e) => {
                      e.preventDefault();
                      setForgotPasswordVisible(true);
                    }}
                  >
                    {t('auth.forgotPassword') || '忘记密码？'}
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
                  {loading ? (t('auth.loggingIn') || '登录中...') : (t('auth.login') || '登录')}
                </Button>
              </Form.Item>
            </Form>
          </TabPane>

          <TabPane tab={t('auth.registerTab') || '注册'} key="register">
            <Form
              name="register"
              onFinish={onRegisterFinish}
              autoComplete="off"
            >
              <Form.Item
                name="username"
                rules={[{ required: true, message: t('auth.enterUsername') || '请输入用户名' }]}
              >
                <Input
                  prefix={UserIcon ? <UserIcon style={{ color: COLORS.textSecondary }} /> : null}
                  placeholder={t('auth.username') || '用户名'}
                  size="large"
                  autoComplete="username"
                />
              </Form.Item>

              <Form.Item
                name="email"
                rules={[
                  { required: true, message: t('auth.enterEmail') || '请输入邮箱' },
                  { type: 'email', message: t('auth.enterValidEmail') || '请输入有效的邮箱地址' },
                ]}
              >
                <Input
                  prefix={MailIcon ? <MailIcon style={{ color: COLORS.textSecondary }} /> : null}
                  placeholder={t('auth.email') || '邮箱'}
                  size="large"
                  autoComplete="email"
                />
              </Form.Item>

              <Form.Item
                name="password"
                rules={[
                  { required: true, message: t('auth.enterPassword') || '请输入密码' },
                  { min: 6, message: t('auth.passwordMinLength') || '密码至少6位' },
                ]}
              >
                <Input.Password
                  prefix={LockIcon ? <LockIcon style={{ color: COLORS.textSecondary }} /> : null}
                  placeholder={t('auth.password') || '密码'}
                  size="large"
                  autoComplete="new-password"
                  onChange={(e) => setRegisterPassword(e.target.value)}
                />
              </Form.Item>

              {registerPassword && (
                <Form.Item style={{ marginBottom: 16 }}>
                  <PasswordStrengthIndicator password={registerPassword} />
                </Form.Item>
              )}

              <Form.Item
                name="confirmPassword"
                dependencies={['password']}
                rules={[
                  { required: true, message: t('auth.enterConfirmPassword') || '请确认密码' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error(t('auth.passwordMismatch') || '两次输入的密码不一致'));
                    },
                  }),
                ]}
              >
                <Input.Password
                  prefix={LockIcon ? <LockIcon style={{ color: COLORS.textSecondary }} /> : null}
                  placeholder={t('auth.confirmPassword') || '确认密码'}
                  size="large"
                  autoComplete="new-password"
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
                  {loading ? (t('auth.registering') || '注册中...') : (t('auth.registerTab') || '注册')}
                </Button>
              </Form.Item>
            </Form>
          </TabPane>
        </Tabs>

        <div style={footerStyle}>
          <Paragraph style={footerTextStyle}>
            {t('auth.demoAccount') || '演示账户'}: {t('auth.demoAccountInfo') || 'admin / admin123'}
          </Paragraph>
          <Paragraph style={{...footerTextStyle, marginTop: 8}}>
            {t('auth.or') || '或'}: user / 123456
          </Paragraph>
        </div>
      </Card>

      <ForgotPasswordModal
        visible={forgotPasswordVisible}
        onClose={() => setForgotPasswordVisible(false)}
      />
    </div>
  );
};

export default LoginPage;