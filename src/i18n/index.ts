// 导入配置
import i18nConfig from './config';
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from './config';

// 重新导出所有内容
export default i18nConfig;
export { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE };

// 类型导出 - 使用更明确的方式
export type { SupportedLanguage } from './config';

// 导出 i18n 实例以便直接使用
export const i18n = i18nConfig;