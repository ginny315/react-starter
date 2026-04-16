/**
 * 莫兰迪主题卡片组件示例
 * 展示不同类型的卡片样式
 */
import React from 'react';
import { Card, Button, Space, Typography, Tag, Progress } from 'antd';
import { COLORS } from '@/utils/theme';
import './CardExample.css';

const { Title, Paragraph, Text } = Typography;

const CardExample = () => {
  return (
    <div className="card-example">
      <div className="card-grid">
        {/* 基础卡片 */}
        <Card title="基础卡片" className="morandi-card">
          <Paragraph>
            这是一个基础的卡片组件，使用莫兰迪配色方案。
          </Paragraph>
          <Button type="primary">按钮</Button>
        </Card>

        {/* 统计卡片 - 蓝色 */}
        <Card className="morandi-card stat-card stat-card-blue">
          <div className="stat-content">
            <div className="stat-value">1,128</div>
            <div className="stat-label">总用户数</div>
            <div className="stat-trend up">
              <span>+12%</span>
              <span className="trend-label">较上周</span>
            </div>
          </div>
        </Card>

        {/* 统计卡片 - 绿色 */}
        <Card className="morandi-card stat-card stat-card-green">
          <div className="stat-content">
            <div className="stat-value">93</div>
            <div className="stat-label">文档数量</div>
            <div className="stat-trend up">
              <span>+8%</span>
              <span className="trend-label">较上周</span>
            </div>
          </div>
        </Card>

        {/* 统计卡片 - 粉色 */}
        <Card className="morandi-card stat-card stat-card-pink">
          <div className="stat-content">
            <div className="stat-value">12</div>
            <div className="stat-label">知识库</div>
            <div className="stat-trend">
              <span>稳定</span>
              <span className="trend-label">运行状态</span>
            </div>
          </div>
        </Card>

        {/* 进度卡片 */}
        <Card title="项目进度" className="morandi-card">
          <Space direction="vertical" style={{ width: '100%' }} size="middle">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <Text>前端开发</Text>
                <Text type="secondary">75%</Text>
              </div>
              <Progress percent={75} strokeColor={COLORS.morandiBlue} />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <Text>后端开发</Text>
                <Text type="secondary">60%</Text>
              </div>
              <Progress percent={60} strokeColor={COLORS.morandiGreen} />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <Text>测试</Text>
                <Text type="secondary">30%</Text>
              </div>
              <Progress percent={30} strokeColor={COLORS.morandiPink} />
            </div>
          </Space>
        </Card>

        {/* 标签卡片 */}
        <Card title="标签云" className="morandi-card">
          <Space wrap>
            <Tag color={COLORS.morandiBlue}>莫兰迪蓝</Tag>
            <Tag color={COLORS.morandiGreen}>莫兰迪绿</Tag>
            <Tag color={COLORS.morandiPink}>莫兰迪粉</Tag>
            <Tag color={COLORS.morandiBeige}>莫兰迪米</Tag>
            <Tag color={COLORS.morandiLavender}>莫兰迪紫</Tag>
            <Tag color={COLORS.morandiSage}>莫兰迪灰绿</Tag>
            <Tag color={COLORS.morandiRose}>莫兰迪玫瑰</Tag>
            <Tag color={COLORS.morandiSlate}>莫兰迪蓝灰</Tag>
          </Space>
        </Card>

        {/* 操作卡片 */}
        <Card title="快速操作" className="morandi-card">
          <Space direction="vertical" style={{ width: '100%' }} size="middle">
            <Button type="primary" block>
              主要操作
            </Button>
            <Button block>默认操作</Button>
            <Button type="primary" danger block>
              危险操作
            </Button>
          </Space>
        </Card>

        {/* 图文卡片 */}
        <Card
          cover={
            <div
              style={{
                height: 200,
                background: `linear-gradient(135deg, ${COLORS.morandiBlue} 0%, ${COLORS.morandiGreen} 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: 48,
              }}
            >
              🎨
            </div>
          }
          className="morandi-card"
        >
          <Title level={4}>莫兰迪配色</Title>
          <Paragraph>
            柔和、优雅、低饱和度的配色方案，为应用带来舒适的视觉体验。
          </Paragraph>
          <Button type="primary">了解更多</Button>
        </Card>
      </div>
    </div>
  );
};

export default CardExample;
