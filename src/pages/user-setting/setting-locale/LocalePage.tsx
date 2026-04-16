import { Card, Radio, Space, Typography } from 'antd';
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
    // TODO: 实现语言切换逻辑
    console.log('Switch locale to:', locale);
    localStorage.setItem('locale', locale);
    // 这里应该触发页面刷新或重新渲染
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
