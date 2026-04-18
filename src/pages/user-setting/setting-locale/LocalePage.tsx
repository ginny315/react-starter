import { Card, Radio, Space, Typography, message } from 'antd';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '@/i18n/config';
import type { SupportedLanguage } from '@/i18n/config';
import './LocalePage.css';

const { Title, Text } = Typography;

const LocalePage = () => {
  const { t, i18n } = useTranslation();
  const currentLanguage = (i18n.language || 'zh-CN') as SupportedLanguage;

  const handleLocaleChange = async (languageCode: SupportedLanguage) => {
    try {
      await i18n.changeLanguage(languageCode);
      message.success(t('message.operationSuccess'));
    } catch (error) {
      console.error('Failed to change locale:', error);
      message.error(t('message.operationFailed'));
    }
  };

  return (
    <Card title={t('settings.language')} className="locale-page-card">
      <div className="locale-content">
        <div className="locale-header">
          <Title level={4}>{t('settings.selectLanguage')}</Title>
          <Text type="secondary">{t('settings.currentLanguage')}: {SUPPORTED_LANGUAGES[currentLanguage]?.name}</Text>
        </div>

        <Space direction="vertical" className="locale-options">
          {Object.entries(SUPPORTED_LANGUAGES).map(([code, config]) => (
            <Radio
              key={code}
              checked={currentLanguage === code}
              onChange={() => handleLocaleChange(code as SupportedLanguage)}
              className="locale-option"
            >
              <div className="locale-option-wrapper">
                <span className="locale-flag">{config.flag}</span>
                <span className="locale-name">{config.name}</span>
                <span className="locale-code">{code}</span>
              </div>
            </Radio>
          ))}
        </Space>
      </div>
    </Card>
  );
};

export default LocalePage;
