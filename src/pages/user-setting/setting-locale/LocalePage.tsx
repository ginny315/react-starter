import { Card, Radio, Space, Typography } from 'antd';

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
    <Card title="语言设置">
      <Space direction="vertical" size="large" className="w-full max-w-2xl">
        <div>
          <Title level={4}>选择界面语言</Title>
          <Text type="secondary">选择您希望使用的界面语言</Text>
        </div>

        <Radio.Group
          value={currentLocale}
          onChange={handleLocaleChange}
          className="w-full"
        >
          <Space direction="vertical" className="w-full">
            {locales.map((locale) => (
              <Radio
                key={locale.code}
                value={locale.code}
                className="w-full p-4 border rounded-lg hover:bg-gray-50"
              >
                <Space size="large">
                  <span className="text-2xl">{locale.flag}</span>
                  <span className="font-medium">{locale.name}</span>
                  <span className="text-gray-500">{locale.code}</span>
                </Space>
              </Radio>
            ))}
          </Space>
        </Radio.Group>
      </Space>
    </Card>
  );
};

export default LocalePage;
