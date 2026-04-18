import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Statistic, Typography, Timeline, Progress, List, Tag } from 'antd';
import { COLORS } from '@/utils/theme';
import { loadIcon } from '@/utils/icon-loader';
import { useTranslate } from '@/hooks/common-hooks';
import './DashboardPage.css';

const { Title } = Typography;

const DashboardPage: React.FC = () => {
  const { t } = useTranslate();
  const [icons, setIcons] = useState<any>({});

  useEffect(() => {
    const loadIcons = async () => {
      const [UserIcon, FileTextIcon, DatabaseIcon, ThunderboltIcon, CheckCircleIcon] =
        await Promise.all([
          loadIcon('UserOutlined'),
          loadIcon('FileTextOutlined'),
          loadIcon('DatabaseOutlined'),
          loadIcon('ThunderboltOutlined'),
          loadIcon('CheckCircleOutlined'),
        ]);

      setIcons({
        UserIcon,
        FileTextIcon,
        DatabaseIcon,
        ThunderboltIcon,
        CheckCircleIcon,
      });
    };

    loadIcons();
  }, []);

  const recentActivities = [
    { user: '张三', action: '登录了系统', time: '5分钟前', type: 'login' },
    { user: '李四', action: '创建了知识库「分子结构库」', time: '15分钟前', type: 'create' },
    { user: '王五', action: '上传了文档「实验报告.pdf」', time: '1小时前', type: 'upload' },
    { user: '赵六', action: '完成了任务「数据清洗」', time: '2小时前', type: 'complete' },
    { user: '孙七', action: '更新了模型配置', time: '3小时前', type: 'update' },
  ];

  const systemStatus = [
    { name: t('dashboard.cpuUsage'), value: 45, status: 'normal' },
    { name: t('dashboard.memoryUsage'), value: 68, status: 'normal' },
    { name: t('dashboard.diskSpace'), value: 82, status: 'warning' },
    { name: t('dashboard.apiResponseTime'), value: 120, unit: 'ms', status: 'good' },
  ];

  const getStatusColor = (status: string) => {
    const colors = {
      normal: COLORS.morandiSlate,
      warning: COLORS.warning,
      good: COLORS.success,
      error: COLORS.error,
    };
    return colors[status as keyof typeof colors] || COLORS.morandiSlate;
  };

  const getActivityColor = (type: string) => {
    const colors = {
      login: COLORS.morandiBlue,
      create: COLORS.morandiGreen,
      upload: COLORS.morandiPink,
      complete: COLORS.success,
      update: COLORS.morandiLavender,
    };
    return colors[type as keyof typeof colors] || COLORS.morandiSlate;
  };

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <Title level={2} className="page-title">
          {t('dashboard.title')}
        </Title>
        <p className="page-subtitle">
          {t('dashboard.welcomeBack')}
        </p>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[24, 24]} className="stats-grid">
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card stat-card-blue">
            <div className="stat-icon">
              {icons.UserIcon && <icons.UserIcon className="icon" />}
            </div>
            <div className="stat-content">
              <Statistic
                title={t('dashboard.totalUsers')}
                value={1128}
                valueStyle={{ color: COLORS.morandiBlue }}
              />
              <div className="stat-trend up">
                <span>+12%</span>
                <span className="trend-label">{t('dashboard.lastWeek')}</span>
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card stat-card-green">
            <div className="stat-icon">
              {icons.FileTextIcon && <icons.FileTextIcon className="icon" />}
            </div>
            <div className="stat-content">
              <Statistic
                title={t('dashboard.documentCount')}
                value={93}
                valueStyle={{ color: COLORS.morandiGreen }}
              />
              <div className="stat-trend up">
                <span>+8%</span>
                <span className="trend-label">{t('dashboard.lastWeek')}</span>
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card stat-card-pink">
            <div className="stat-icon">
              {icons.DatabaseIcon && <icons.DatabaseIcon className="icon" />}
            </div>
            <div className="stat-content">
              <Statistic
                title={t('dashboard.knowledgeBase')}
                value={12}
                valueStyle={{ color: COLORS.morandiPink }}
              />
              <div className="stat-trend">
                <span>{t('dashboard.stable')}</span>
                <span className="trend-label">{t('dashboard.runningStatus')}</span>
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card stat-card-lavender">
            <div className="stat-icon">
              {icons.ThunderboltIcon && <icons.ThunderboltIcon className="icon" />}
            </div>
            <div className="stat-content">
              <Statistic
                title={t('dashboard.activeTasks')}
                value={7}
                valueStyle={{ color: COLORS.morandiLavender }}
              />
              <div className="stat-trend up">
                <span>+3</span>
                <span className="trend-label">{t('dashboard.todayNew')}</span>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* 内容区域 */}
      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        {/* 最近活动 */}
        <Col xs={24} lg={12}>
          <Card
            title={t('dashboard.recentActivity')}
            className="content-card"
            bordered={false}
          >
            <List
              dataSource={recentActivities}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={
                      <div
                        className="activity-avatar"
                        style={{ backgroundColor: getActivityColor(item.type) }}
                      >
                        {item.user.charAt(0)}
                      </div>
                    }
                    title={
                      <span>
                        <strong>{item.user}</strong> {item.action}
                      </span>
                    }
                    description={
                      <div className="activity-time">
                        {item.time}
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>

        {/* 系统状态 */}
        <Col xs={24} lg={12}>
          <Card
            title={t('dashboard.systemStatus')}
            className="content-card"
            bordered={false}
          >
            <div className="status-list">
              {systemStatus.map((item) => (
                <div key={item.name} className="status-item">
                  <div className="status-info">
                    <span className="status-name">{item.name}</span>
                    <Tag color={getStatusColor(item.status)}>
                      {item.status === 'good' ? t('dashboard.good') :
                       item.status === 'warning' ? t('dashboard.warning') : t('dashboard.normal')}
                    </Tag>
                  </div>
                  <div className="status-value">
                    {typeof item.value === 'number' && item.unit ? (
                      <span>{item.value} {item.unit}</span>
                    ) : (
                      <Progress
                        percent={item.value as number}
                        strokeColor={getActivityColor(item.status === 'good' ? 'complete' : 'login')}
                        size="small"
                        showInfo={false}
                      />
                    )}
                    {typeof item.value === 'number' && !item.unit && (
                      <span className="status-percent">{item.value}%</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>

      {/* 快速操作 */}
      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col xs={24}>
          <Card
            title={t('dashboard.quickActions')}
            className="content-card"
            bordered={false}
          >
            <div className="quick-actions">
              <button className="morandi-btn morandi-btn-primary">
                {icons.DatabaseIcon && <icons.DatabaseIcon />}
                {t('dashboard.createKnowledgeBase')}
              </button>
              <button className="morandi-btn morandi-btn-secondary">
                {icons.FileTextIcon && <icons.FileTextIcon />}
                {t('dashboard.uploadDocument')}
              </button>
              <button className="morandi-btn morandi-btn-outline">
                {icons.ThunderboltIcon && <icons.ThunderboltIcon />}
                {t('dashboard.newTask')}
              </button>
              <button className="morandi-btn morandi-btn-outline">
                {icons.UserIcon && <icons.UserIcon />}
                {t('dashboard.userManagement')}
              </button>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardPage;
