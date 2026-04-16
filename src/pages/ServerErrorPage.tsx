import React from 'react';
import { useNavigate } from 'react-router-dom';
import { loadIcon } from '@/utils/icon-loader';
import './errorPages.css';

interface ServerErrorPageProps {
  title?: string;
  description?: string;
}

const ServerErrorPage: React.FC<ServerErrorPageProps> = ({
  title = '服务器错误',
  description = '抱歉，服务器遇到了一些问题。请稍后再试，或联系系统管理员。'
}) => {
  const navigate = useNavigate();
  const [WarningIcon, setWarningIcon] = React.useState<any>(null);

  React.useEffect(() => {
    const loadIcons = async () => {
      const icon = await loadIcon('WarningOutlined');
      setWarningIcon(() => icon);
    };
    loadIcons();
  }, []);

  const handleBackHome = () => {
    navigate('/dashboard');
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="errorPage errorPage500">
      <div className="errorContent">
        {WarningIcon && (
          <div className="errorIcon">
            <WarningIcon />
          </div>
        )}
        <div className="errorCode">500</div>
        <h1 className="errorTitle">{title}</h1>
        <p className="errorDescription">{description}</p>
        <div className="errorActions">
          <button className="errorButton errorButtonPrimary" onClick={handleRefresh}>
            刷新页面
          </button>
          <button className="errorButton errorButtonSecondary" onClick={handleBackHome}>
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

export default ServerErrorPage;
