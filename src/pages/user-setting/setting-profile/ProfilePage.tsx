import { Card, Form, Input, Button, Avatar, Upload, message } from 'antd';
import { UserOutlined, UploadOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { useFetchUserInfo, useUpdateUserInfo, useUpdateAvatar } from '@/hooks/user-setting-hooks';
import { useTranslate } from '@/hooks/common-hooks';
import type { UploadChangeParam } from 'antd/es/upload';
import './ProfilePage.css';

const ProfilePage = () => {
  const { t } = useTranslate();
  const { data: userInfo, isLoading } = useFetchUserInfo();
  const updateUserInfo = useUpdateUserInfo();
  const updateAvatar = useUpdateAvatar();
  const [form] = Form.useForm();
  const [avatarUrl, setAvatarUrl] = useState<string>('');

  const handleFinish = (values: any) => {
    updateUserInfo.mutate(values);
  };

  const handleAvatarChange = (info: UploadChangeParam) => {
    if (info.file.status === 'done') {
      // 这里应该上传文件到服务器
      setAvatarUrl(URL.createObjectURL(info.file.originFileObj as File));
      updateAvatar.mutate(info.file.originFileObj as File);
    }
  };

  if (isLoading) {
    return <div>{t('profile.loading')}</div>;
  }

  return (
    <Card title={t('profile.title')} className="profile-page-card">
      <div className="profile-content">
        {/* 头像区域 */}
        <div className="profile-avatar-section">
          <Avatar size={80} icon={<UserOutlined />} src={avatarUrl || userInfo?.avatar} className="profile-avatar" />
          <div className="profile-avatar-info">
            <Upload
              showUploadList={false}
              beforeUpload={() => false} // 阻止自动上传
              onChange={handleAvatarChange}
            >
              <Button icon={<UploadOutlined />} className="profile-upload-btn">{t('profile.changeAvatar')}</Button>
            </Upload>
            <div className="profile-avatar-hint">
              {t('profile.avatarHint')}
            </div>
          </div>
        </div>

        {/* 表单区域 */}
        <Form
          form={form}
          layout="vertical"
          initialValues={userInfo}
          onFinish={handleFinish}
          className="profile-form"
        >
          <Form.Item
            name="username"
            label={t('profile.username')}
            rules={[{ required: true, message: t('auth.enterUsername') }]}
          >
            <Input placeholder={t('profile.username')} />
          </Form.Item>

          <Form.Item name="email" label={t('profile.email')}>
            <Input disabled placeholder={t('profile.email')} />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={updateUserInfo.isPending}
              className="profile-submit-btn"
            >
              {t('common.save')}
            </Button>
          </Form.Item>
        </Form>
      </div>
    </Card>
  );
};

export default ProfilePage;
