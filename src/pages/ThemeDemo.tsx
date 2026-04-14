import React from 'react';
import { Button, Input, Select, DatePicker, Card, Row, Col, Typography, Tag } from 'antd';
import { BgColorsOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;
const { RangePicker } = DatePicker;

const ThemeDemo: React.FC = () => {
  return (
    <div style={{ padding: '24px', background: '#ffe2fe', minHeight: '100vh' }}>
      <Card
        title={
          <span style={{ color: '#273c2c' }}>
            <BgColorsOutlined style={{ marginRight: 8 }} />
            主题色演示
          </span>
        }
        style={{
          marginBottom: '24px',
          border: '1px solid #d3c1d2',
          background: '#ffe2fe'
        }}
      >
        <Title level={2} style={{ color: '#273c2c', margin: '0 0 24px 0' }}>
          主题色应用展示
        </Title>

        <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
          <Col span={8}>
            <Card
              title="Evergreen"
              style={{
                background: '#273c2c',
                color: '#fff',
                border: 'none'
              }}
            >
              <Text style={{ color: '#fff' }}>主色调 - 用于按钮、链接和重要元素</Text>
            </Card>
          </Col>
          <Col span={8}>
            <Card
              title="Lavender Veil"
              style={{
                background: '#ffe2fe',
                border: '1px solid #d3c1d2'
              }}
            >
              <Text style={{ color: '#273c2c' }}>背景色 - 用于页面和卡片背景</Text>
            </Card>
          </Col>
          <Col span={8}>
            <Card
              title="Thistle"
              style={{
                background: '#d3c1d2',
                border: '1px solid #d3c1d2'
              }}
            >
              <Text style={{ color: '#273c2c' }}>边框色 - 用于分割线和边框</Text>
            </Card>
          </Col>
        </Row>

        <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
          <Col span={8}>
            <Card title="Dim Grey" style={{ background: '#626868', color: '#fff' }}>
              <Text style={{ color: '#fff' }}>文本色 - 用于次要文本</Text>
            </Card>
          </Col>
          <Col span={8}>
            <Card title="Rosy Granite" style={{ background: '#939196', color: '#fff' }}>
              <Text style={{ color: '#fff' }}>警告色 - 用于提示信息</Text>
            </Card>
          </Col>
          <Col span={8}>
            <Card title="成功/错误色" style={{ background: '#d3c1d2', color: '#273c2c' }}>
              <Text style={{ color: '#273c2c' }}>系统响应状态</Text>
            </Card>
          </Col>
        </Row>

        <Card
          title="交互组件"
          style={{
            border: '1px solid #d3c1d2',
            marginBottom: '24px'
          }}
        >
          <Row gutter={[16, 16]}>
            <Col span={8}>
              <Button
                type="primary"
                style={{
                  background: '#273c2c',
                  borderColor: '#273c2c',
                  marginBottom: '8px'
                }}
              >
                主要按钮
              </Button>
              <Button style={{ marginBottom: '8px' }}>默认按钮</Button>
              <Button danger style={{ marginBottom: '8px' }}>危险按钮</Button>
            </Col>
            <Col span={8}>
              <Input
                placeholder="输入框"
                style={{
                  background: '#ffe2fe',
                  borderColor: '#d3c1d2',
                  marginBottom: '8px'
                }}
              />
              <Select
                placeholder="选择器"
                style={{
                  background: '#ffe2fe',
                  borderColor: '#d3c1d2',
                  marginBottom: '8px'
                }}
              >
                <Option value="1">选项1</Option>
                <Option value="2">选项2</Option>
              </Select>
            </Col>
            <Col span={8}>
              <DatePicker
                style={{
                  background: '#ffe2fe',
                  borderColor: '#d3c1d2',
                  marginBottom: '8px'
                }}
              />
              <RangePicker
                style={{
                  background: '#ffe2fe',
                  borderColor: '#d3c1d2'
                }}
              />
            </Col>
          </Row>
        </Card>

        <Card
          title="模块标签颜色"
          style={{ border: '1px solid #d3c1d2' }}
        >
          <Row gutter={[16, 16]}>
            <Col span={6}>
              <Tag color="green">系统登录</Tag>
            </Col>
            <Col span={6}>
              <Tag color="blue">用户中心</Tag>
            </Col>
            <Col span={6}>
              <Tag color="purple">仪表盘</Tag>
            </Col>
            <Col span={6}>
              <Tag color="cyan">AI模型开发</Tag>
            </Col>
            <Col span={6}>
              <Tag color="orange">虚拟筛选</Tag>
            </Col>
            <Col span={6}>
              <Tag color="red">任务管理</Tag>
            </Col>
            <Col span={6}>
              <Tag color="geekblue">数据管理</Tag>
            </Col>
            <Col span={6}>
              <Tag color="lime">智能问答</Tag>
            </Col>
          </Row>
        </Card>
      </Card>
    </div>
  );
};

export default ThemeDemo;