import React from 'react';
import { useNavigate } from 'react-router-dom';
import { loadIcon } from '@/utils/icon-loader';
import './errorPages.css';

interface NotFoundPageProps {}

const NotFoundPage: React.FC<NotFoundPageProps> = () => {
  const navigate = useNavigate();
  const [SearchIcon, setSearchIcon] = React.useState<any>(null);

  React.useEffect(() => {
    const loadIcons = async () => {
      const icon = await loadIcon('SearchOutlined');
      setSearchIcon(() => icon);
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
    <div className="errorPage errorPage404">
      <div className="errorContent">
        {SearchIcon && (
          <div className="errorIcon">
            <SearchIcon />
          </div>
        )}
        <div className="errorCode">404</div>
        <h1 className="errorTitle">页面未找到</h1>
        <p className="errorDescription">
          抱歉，您访问的页面不存在或已被移除。请检查URL是否正确，或返回首页继续浏览。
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

export default NotFoundPage;