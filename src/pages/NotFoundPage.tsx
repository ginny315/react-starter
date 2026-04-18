import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslate } from '@/hooks/common-hooks';
import { loadIcon } from '@/utils/icon-loader';
import './errorPages.css';

interface NotFoundPageProps {}

const NotFoundPage: React.FC<NotFoundPageProps> = () => {
  const { t } = useTranslate();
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
        <h1 className="errorTitle">{t('error.pageNotFound')}</h1>
        <p className="errorDescription">
          {t('error.pageNotFoundDesc')}
        </p>
        <div className="errorActions">
          <button className="errorButton errorButtonPrimary" onClick={handleBackHome}>
            {t('error.backToHome')}
          </button>
          <button className="errorButton errorButtonSecondary" onClick={handleGoBack}>
            {t('error.backToPrevious')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;