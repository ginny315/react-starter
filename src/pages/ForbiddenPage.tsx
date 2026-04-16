import React from 'react';
import { useNavigate } from 'react-router-dom';
import { loadIcon } from '@/utils/icon-loader';
import '../pages/errorPages.css';

interface ForbiddenPageProps {}

const ForbiddenPage: React.FC<ForbiddenPageProps> = () => {
  const navigate = useNavigate();
  const [LockIcon, setLockIcon] = React.useState<any>(null);

  React.useEffect(() => {
    const loadIcons = async () => {
      const icon = await loadIcon('LockOutlined');
      setLockIcon(() => icon);
    };
    loadIcons();
  }, []);

  const handleBackHome = () => {
    navigate('/dashboard');
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className="errorPage errorPage403">
      <div className="errorContent">
        {LockIcon && (
          <div className="errorIcon">
            <LockIcon />
          </div>
        )}
        <div className="errorCode">403</div>
        <h1 className="errorTitle">访问被拒绝</h1>
        <p className="errorDescription">
          抱歉，您没有权限访问此页面。如果您认为这是一个错误，请联系系统管理员。
        </p>
        <div className="errorActions">
          <button className="errorButton errorButtonPrimary" onClick={handleBackHome}>
            返回首页
          </button>
          <button className="errorButton errorButtonSecondary" onClick={handleGoBack}>
            返回上页
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForbiddenPage;