import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Statistic, Typography } from 'antd';
import { COLORS } from '@/utils/theme';
import { loadIcon } from '@/utils/icon-loader';

const { Title } = Typography;

const DashboardPage: React.FC = () => {
  const [UserIcon, setUserIcon] = useState<React.ComponentType<any> | null>(null);
  const [FileTextIcon, setFileTextIcon] = useState<React.ComponentType<any> | null>(null);
  const [DatabaseIcon, setDatabaseIcon] = useState<React.ComponentType<any> | null>(null);
  const [ThunderboltIcon, setThunderboltIcon] = useState<React.ComponentType<any> | null>(null);

  useEffect(() => {
    loadIcon('UserOutlined').then(setUserIcon);
    loadIcon('FileTextOutlined').then(setFileTextIcon);
    loadIcon('DatabaseOutlined').then(setDatabaseIcon);
    loadIcon('ThunderboltOutlined').then(setThunderboltIcon);
  }, []);

  const cardStyle: React.CSSProperties = {
    background: COLORS.bgPrimary,
    border: `1px solid ${COLORS.borderLight}`,
  };

  const statisticValueStyle: React.CSSProperties = {
    color: COLORS.textPrimary,
  };

  const activityListStyle: React.CSSProperties = {
    color: COLORS.textSecondary,
  };

  return (
    <div>
      <Title level={2} style={{ color: COLORS.textPrimary, marginBottom: 24 }}>
        仪表盘
      </Title>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={6}>
          <Card style={cardStyle}>
            <Statistic
              title="总用户数"
              value={1128}
              prefix={UserIcon ? <UserIcon /> : null}
              valueStyle={statisticValueStyle}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card style={cardStyle}>
            <Statistic
              title="文档数量"
              value={93}
              prefix={FileTextIcon ? <FileTextIcon /> : null}
              valueStyle={statisticValueStyle}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card style={cardStyle}>
            <Statistic
              title="知识库"
              value={12}
              prefix={DatabaseIcon ? <DatabaseIcon /> : null}
              valueStyle={statisticValueStyle}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card style={cardStyle}>
            <Statistic
              title="活跃任务"
              value={7}
              prefix={ThunderboltIcon ? <ThunderboltIcon /> : null}
              valueStyle={statisticValueStyle}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} md={12}>
          <Card
            title="最近活动"
            style={cardStyle}
          >
            <div style={activityListStyle}>
              <p>用户张三登录了系统</p>
              <p>李四创建了新的知识库</p>
              <p>王五上传了文档</p>
            </div>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card
            title="系统状态"
            style={cardStyle}
          >
            <div style={activityListStyle}>
              <p>服务器运行正常</p>
              <p>数据库连接正常</p>
              <p>缓存服务正常</p>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardPage;