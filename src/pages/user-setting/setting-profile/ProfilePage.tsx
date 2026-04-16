import { Card, Form, Input, Button, Avatar, Upload, message } from 'antd';
import { UserOutlined, UploadOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { useFetchUserInfo, useUpdateUserInfo, useUpdateAvatar } from '@/hooks/user-setting-hooks';
import type { UploadChangeParam } from 'antd/es/upload';
import './ProfilePage.css';

const ProfilePage = () => {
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
    return <div>加载中...</div>;
  }

  return (
    <Card title="个人资料" className="profile-page-card">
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
              <Button icon={<UploadOutlined />} className="profile-upload-btn">更换头像</Button>
            </Upload>
            <div className="profile-avatar-hint">
              支持 JPG、PNG 格式，大小不超过 2MB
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
            label="用户名"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input placeholder="请输入用户名" />
          </Form.Item>

          <Form.Item name="email" label="邮箱">
            <Input disabled placeholder="邮箱" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={updateUserInfo.isPending}
              className="profile-submit-btn"
            >
              保存更改
            </Button>
          </Form.Item>
        </Form>
      </div>
    </Card>
  );
};

export default ProfilePage;
