import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// 导入语言资源
import zhCN from './locales/zh-CN/common.json';
import enUS from './locales/en-US/common.json';

// 支持的语言列表
export const SUPPORTED_LANGUAGES = {
  'zh-CN': { name: '简体中文', flag: '🇨🇳' },
  'en-US': { name: 'English', flag: '🇺🇸' },
} as const;

// 导出类型 - 使用更兼容的方式
export type SupportedLanguage = 'zh-CN' | 'en-US';

// 默认语言
export const DEFAULT_LANGUAGE: SupportedLanguage = 'zh-CN';

// i18n 配置 - 使用同步初始化避免 React 19 兼容性问题
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      'zh-CN': { translation: zhCN },
      'en-US': { translation: enUS },
    },
    lng: DEFAULT_LANGUAGE, // 设置默认语言
    fallbackLng: DEFAULT_LANGUAGE,
    debug: false,

    interpolation: {
      escapeValue: false,
    },

    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'i18nextLng',
    },

    react: {
      useSuspense: false,
    },
  });

export default i18n;