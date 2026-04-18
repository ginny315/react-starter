import { Card, Button, Space, Typography, Divider } from 'antd';
import { useTranslate } from '@/hooks/common-hooks';
import LanguageSwitcher from '@/components/language-switcher';

const { Title, Text } = Typography;

/**
 * 国际化使用示例组件
 * 展示如何在组件中使用翻译功能
 */
const I18nExample = () => {
  const { t, currentLanguage, changeLanguage } = useTranslate();

  const handleLanguageSwitch = () => {
    const newLang = currentLanguage === 'zh-CN' ? 'en-US' : 'zh-CN';
    changeLanguage(newLang);
  };

  return (
    <Card title="i18n 示例" style={{ maxWidth: 800, margin: '20px auto' }}>
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* 语言切换器 */}
        <div>
          <Title level={5}>1. 使用语言切换器组件</Title>
          <Space>
            <Text>当前语言:</Text>
            <LanguageSwitcher />
          </Space>
        </div>

        <Divider />

        {/* 基础翻译 */}
        <div>
          <Title level={5}>2. 基础翻译</Title>
          <Space direction="vertical">
            <Text>应用标题: {t('app.title')}</Text>
            <Text>欢迎信息: {t('auth.loginTitle')}</Text>
            <Text>常用操作: {t('common.save')} / {t('common.cancel')} / {t('common.delete')}</Text>
          </Space>
        </div>

        <Divider />

        {/* 带参数的翻译 */}
        <div>
          <Title level={5}>3. 带参数的翻译</Title>
          <Space direction="vertical">
            <Text>{t('validation.minLength', { min: 6 })}</Text>
            <Text>{t('validation.maxLength', { max: 20 })}</Text>
          </Space>
        </div>

        <Divider />

        {/* 编程式切换语言 */}
        <div>
          <Title level={5}>4. 编程式切换语言</Title>
          <Space>
            <Text>当前语言: {currentLanguage}</Text>
            <Button type="primary" onClick={handleLanguageSwitch}>
              切换到 {currentLanguage === 'zh-CN' ? 'English' : '简体中文'}
            </Button>
          </Space>
        </div>

        <Divider />

        {/* 表单相关翻译 */}
        <div>
          <Title level={5}>5. 表单相关翻译</Title>
          <Space direction="vertical">
            <Text>{t('validation.required')}</Text>
            <Text>{t('validation.invalidEmail')}</Text>
            <Text>{t('validation.passwordMismatch')}</Text>
          </Space>
        </div>

        <Divider />

        {/* 消息提示翻译 */}
        <div>
          <Title level={5}>6. 消息提示翻译</Title>
          <Space direction="vertical">
            <Text type="success">{t('message.operationSuccess')}</Text>
            <Text type="success">{t('message.saveSuccess')}</Text>
            <Text>{t('message.copiedToClipboard')}</Text>
          </Space>
        </div>
      </Space>
    </Card>
  );
};

export default I18nExample;