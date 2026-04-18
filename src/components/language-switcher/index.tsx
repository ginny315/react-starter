import { Select } from 'antd';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '@/i18n/config';
import type { SupportedLanguage } from '@/i18n/config';
import './LanguageSwitcher.css';

const { Option } = Select;

interface LanguageSwitcherProps {
  className?: string;
  size?: 'small' | 'middle' | 'large';
}

const LanguageSwitcher = ({ className, size = 'middle' }: LanguageSwitcherProps) => {
  const { i18n } = useTranslation();
  const currentLanguage = (i18n.language || 'zh-CN') as SupportedLanguage;

  const handleLanguageChange = async (languageCode: string) => {
    try {
      await i18n.changeLanguage(languageCode as SupportedLanguage);
    } catch (error) {
      console.error('Failed to change language:', error);
    }
  };

  return (
    <Select
      className={`language-switcher ${className || ''}`}
      value={currentLanguage}
      onChange={handleLanguageChange}
      size={size}
      style={{ minWidth: 120 }}
    >
      {Object.entries(SUPPORTED_LANGUAGES).map(([code, config]) => (
        <Option key={code} value={code}>
          <span className="language-option">
            <span className="language-flag">{config.flag}</span>
            <span className="language-name">{config.name}</span>
          </span>
        </Option>
      ))}
    </Select>
  );
};

export default LanguageSwitcher;