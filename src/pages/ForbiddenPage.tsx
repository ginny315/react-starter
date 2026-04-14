import React from 'react';
import { Result, Button } from 'antd';
import { useNavigate } from 'react-router-dom';

const ForbiddenPage: React.FC = () => {
  const navigate = useNavigate();

  const handleBackHome = () => {
    navigate('/dashboard');
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      background: '#ffe2fe'
    }}>
      <Result
        status="403"
        title="403"
        subTitle="抱歉，您没有权限访问此页面。"
        extra={
          <Button
            type="primary"
            onClick={handleBackHome}
            style={{
              backgroundColor: '#273c2c',
              borderColor: '#273c2c'
            }}
          >
            返回首页
          </Button>
        }
      />
    </div>
  );
};

export default ForbiddenPage;