import { useHandleSignInCallback } from '@logto/react';
import { useNavigate } from 'react-router-dom';
import { Spin } from 'antd';

const CallbackPage = () => {
  const navigate = useNavigate();

  useHandleSignInCallback(() => {
    // 登录成功后跳转到仪表盘
    navigate('/dashboard', { replace: true });
  });

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      flexDirection: 'column',
      gap: '16px'
    }}>
      <Spin size="large" description="正在登录..." />
      <p style={{ color: '#666', marginTop: '16px' }}>正在处理登录回调...</p>
    </div>
  );
};

export default CallbackPage;
