import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslate } from '@/hooks/common-hooks';
import { loadIcon } from '@/utils/icon-loader';
import '../pages/errorPages.css';

interface ForbiddenPageProps {}

const ForbiddenPage: React.FC<ForbiddenPageProps> = () => {
  const { t } = useTranslate();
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
        <h1 className="errorTitle">{t('error.accessDenied')}</h1>
        <p className="errorDescription">
          {t('error.accessDeniedDesc')}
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

export default ForbiddenPage;