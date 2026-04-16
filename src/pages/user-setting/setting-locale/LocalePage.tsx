import { Card, Radio, Space, Typography, message } from 'antd';
import './LocalePage.css';

const { Title, Text } = Typography;

const LocalePage = () => {
  const locales = [
    { code: 'zh-CN', name: '简体中文', flag: '🇨🇳' },
    { code: 'en-US', name: 'English', flag: '🇺🇸' },
    { code: 'ja-JP', name: '日本語', flag: '🇯🇵' },
    { code: 'ko-KR', name: '한국어', flag: '🇰🇷' },
  ];

  const handleLocaleChange = (e: any) => {
    const locale = e.target.value;

    try {
      // 保存语言设置到 localStorage
      localStorage.setItem('locale', locale);

      // 显示成功消息
      message.success('语言设置已更新，页面将重新加载');

      // 延迟刷新页面以显示消息
      setTimeout(() => {
        window.location.reload();
      }, 500);
    } catch (error) {
      console.error('Failed to change locale:', error);
      message.error('语言切换失败');
    }
  };

  const currentLocale = localStorage.getItem('locale') || 'zh-CN';

  return (
    <Card title="语言设置" className="locale-page-card">
      <div className="locale-content">
        <div className="locale-header">
          <Title level={4}>选择界面语言</Title>
          <Text type="secondary">选择您希望使用的界面语言</Text>
        </div>

        <Radio.Group
          value={currentLocale}
          onChange={handleLocaleChange}
          className="locale-options"
        >
          {locales.map((locale) => (
            <Radio
              key={locale.code}
              value={locale.code}
              className="locale-option"
            >
              <div className="locale-option-wrapper">
                <span className="locale-flag">{locale.flag}</span>
                <span className="locale-name">{locale.name}</span>
                <span className="locale-code">{locale.code}</span>
              </div>
            </Radio>
          ))}
        </Radio.Group>
      </div>
    </Card>
  );
};

export default LocalePage;
