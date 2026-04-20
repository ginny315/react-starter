import React, { useState } from 'react';
import { Modal, Form, Input, Button, message, Alert } from 'antd';
import { useTranslate } from '@/hooks/common-hooks';
import { useIconLoader } from '@/hooks/useIconLoader';
import { COLORS } from '@/utils/theme';

interface ForgotPasswordModalProps {
  visible: boolean;
  onClose: () => void;
}

/**
 * 忘记密码模态对话框组件
 */
export const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({
  visible,
  onClose,
}) => {
  const { t } = useTranslate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { icons } = useIconLoader('MailOutlined', 'UserOutlined');
  const MailIcon = icons['MailOutlined'];
  const UserIcon = icons['UserOutlined'];

  const handleSubmit = async (values: { email: string; username: string }) => {
    try {
      setLoading(true);

      // 模拟 API 调用
      await new Promise(resolve => setTimeout(resolve, 1500));

      // 这里应该调用实际的 API
      // await api.resetPassword({ email: values.email, username: values.username });

      message.success(
        t('auth.resetPasswordSuccess') ||
        '密码重置链接已发送到您的邮箱，请查收'
      );

      setSubmitted(true);
      form.resetFields();

      // 3秒后自动关闭
      setTimeout(() => {
        handleClose();
      }, 3000);
    } catch (error) {
      message.error(
        t('auth.resetPasswordFailed') ||
        '密码重置失败，请稍后重试'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    form.resetFields();
    setSubmitted(false);
    onClose();
  };

  return (
    <Modal
      title={
        <div style={{ fontSize: 18, fontWeight: 600, color: COLORS.textPrimary }}>
          {t('auth.forgotPasswordTitle') || '忘记密码'}
        </div>
      }
      open={visible}
      onCancel={handleClose}
      footer={null}
      width={420}
      centered
      styles={{
        body: { paddingTop: 24 }
      }}
    >
      {!submitted ? (
        <>
          <Alert
            message={
              t('auth.forgotPasswordHint') ||
              '请输入您的注册邮箱和用户名，我们将发送密码重置链接到您的邮箱'
            }
            type="info"
            showIcon
            style={{ marginBottom: 24 }}
          />

          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            autoComplete="off"
          >
            <Form.Item
              name="username"
              label={t('auth.username') || '用户名'}
              rules={[
                { required: true, message: t('auth.enterUsername') || '请输入用户名' }
              ]}
            >
              <Input
                prefix={UserIcon ? <UserIcon style={{ color: COLORS.textSecondary }} /> : null}
                placeholder={t('auth.enterUsername') || '请输入用户名'}
                size="large"
              />
            </Form.Item>

            <Form.Item
              name="email"
              label={t('auth.email') || '邮箱'}
              rules={[
                { required: true, message: t('auth.enterEmail') || '请输入邮箱' },
                { type: 'email', message: t('auth.enterValidEmail') || '请输入有效的邮箱地址' }
              ]}
            >
              <Input
                prefix={MailIcon ? <MailIcon style={{ color: COLORS.textSecondary }} /> : null}
                placeholder={t('auth.enterEmail') || '请输入邮箱'}
                size="large"
              />
            </Form.Item>

            <Form.Item style={{ marginBottom: 0 }}>
              <div style={{ display: 'flex', gap: 12 }}>
                <Button onClick={handleClose} style={{ flex: 1 }} size="large">
                  {t('common.cancel') || '取消'}
                </Button>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  style={{ flex: 1, height: 40 }}
                  size="large"
                >
                  {loading
                    ? (t('auth.sending') || '发送中...')
                    : (t('auth.sendResetLink') || '发送重置链接')
                  }
                </Button>
              </div>
            </Form.Item>
          </Form>
        </>
      ) : (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: `${COLORS.primary}15`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
            }}
          >
            {MailIcon && <MailIcon style={{ fontSize: 40, color: COLORS.primary }} />}
          </div>
          <h3 style={{ fontSize: 18, marginBottom: 12, color: COLORS.textPrimary }}>
            {t('auth.emailSent') || '邮件已发送'}
          </h3>
          <p style={{ color: COLORS.textSecondary, marginBottom: 24 }}>
            {t('auth.resetPasswordEmailSent') ||
            '密码重置链接已发送到您的邮箱，请查收并按照邮件中的提示重置密码。'}
          </p>
          <p style={{ fontSize: 12, color: COLORS.textSecondary }}>
            {t('auth.autoCloseHint') || '窗口将在3秒后自动关闭...'}
          </p>
        </div>
      )}
    </Modal>
  );
};
