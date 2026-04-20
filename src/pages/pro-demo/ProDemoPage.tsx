import { useState } from 'react';
import {
  Card,
  Table,
  Button,
  Form,
  Input,
  Select,
  Space,
  Typography,
  Divider,
  Alert,
  Tag,
  message,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { FormInstance } from 'antd';
import './ProDemoPage.css';

const { Title, Text, Paragraph } = Typography;
const { Item } = Form;

interface DataType {
  key: number;
  name: string;
  status: string;
  date: string;
  tags: string[];
}

export const ProDemoPage = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [form] = Form.useForm();

  const columns: ColumnsType<DataType> = [
    {
      title: 'ID',
      dataIndex: 'key',
      width: 80,
    },
    {
      title: '项目名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const color = status === 'active' ? 'green' : 'red';
        const text = status === 'active' ? '激活' : '未激活';
        return <Tag color={color}>{text}</Tag>;
      },
    },
    {
      title: '标签',
      dataIndex: 'tags',
      key: 'tags',
      render: (tags: string[]) => (
        <>
          {tags.map(tag => (
            <Tag key={tag} color="blue">
              {tag}
            </Tag>
          ))}
        </>
      ),
    },
    {
      title: '创建日期',
      dataIndex: 'date',
      key: 'date',
    },
  ];

  const data: DataType[] = [
    {
      key: 1,
      name: '企业级应用',
      status: 'active',
      tags: ['前端', 'React', 'TypeScript'],
      date: '2024-04-20',
    },
    {
      key: 2,
      name: '数据分析平台',
      status: 'inactive',
      tags: ['后端', 'Python', '机器学习'],
      date: '2024-04-19',
    },
    {
      key: 3,
      name: '工作流引擎',
      status: 'active',
      tags: ['全栈', 'Node.js', '微服务'],
      date: '2024-04-18',
    },
    {
      key: 4,
      name: '移动端应用',
      status: 'active',
      tags: ['移动端', 'React Native', 'iOS'],
      date: '2024-04-17',
    },
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: (newSelectedRowKeys: React.Key[]) => {
      setSelectedRowKeys(newSelectedRowKeys);
    },
  };

  const handleBatchDelete = () => {
    console.log('批量删除:', selectedRowKeys);
  };

  const handleFormSubmit = (values: any) => {
    console.log('表单提交:', values);
    message.success('提交成功');
  };

  const handleReset = () => {
    form.resetFields();
  };

  return (
    <div style={{ padding: 24 }}>
      <Card>
        <Title level={2}>Pro Components 演示</Title>
        <Paragraph>
          展示 Ant Design 高级组件的功能和用法，包括数据表格和表单。
        </Paragraph>

        <Alert
          message="功能说明"
          description="本页面演示了表格行选择、状态管理、标签展示等高级功能。"
          type="info"
          showIcon
          style={{ marginBottom: 24 }}
        />

        <Divider />

        <Title level={3}>数据表格</Title>
        <Paragraph>
          支持行选择、批量操作、状态展示、标签等功能的高级表格。
        </Paragraph>

        <Table
          columns={columns}
          dataSource={data}
          rowSelection={rowSelection}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`,
          }}
          style={{ marginBottom: 24 }}
        />

        {selectedRowKeys.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <Space>
              <Text type="secondary">已选择 {selectedRowKeys.length} 项：</Text>
              <Button onClick={handleBatchDelete}>批量删除</Button>
              <Button>导出数据</Button>
            </Space>
          </div>
        )}

        <Divider />

        <Title level={3}>表单演示</Title>
        <Paragraph>
          展示表单验证、布局、提交等功能的高级表单组件。
        </Paragraph>

        <Card title="新建项目" style={{ marginBottom: 24 }}>
          <Form
            form={form}
            layout="vertical"
            onFinish={handleFormSubmit}
            onFinishFailed={({ errorFields }) => {
              console.log('表单验证失败:', errorFields);
            }}
          >
            <Item
              label="项目名称"
              name="name"
              rules={[{ required: true, message: '请输入项目名称' }]}
            >
              <Input placeholder="请输入项目名称" />
            </Item>

            <Item
              label="项目类型"
              name="type"
              rules={[{ required: true, message: '请选择项目类型' }]}
            >
              <Select placeholder="请选择项目类型">
                <Select.Option value="web">Web 应用</Select.Option>
                <Select.Option value="mobile">移动应用</Select.Option>
                <Select.Option value="desktop">桌面应用</Select.Option>
              </Select>
            </Item>

            <Item
              label="技术栈"
              name="tech"
              rules={[{ required: true, message: '请选择技术栈' }]}
            >
              <Select mode="tags" placeholder="请选择技术栈">
                <Select.Option value="react">React</Select.Option>
                <Select.Option value="vue">Vue</Select.Option>
                <Select.Option value="angular">Angular</Select.Option>
              </Select>
            </Item>

            <Item label="项目描述" name="description">
              <Input.TextArea rows={4} placeholder="请输入项目描述" />
            </Item>

            <Item>
              <Space>
                <Button type="primary" htmlType="submit">
                  提交
                </Button>
                <Button onClick={handleReset}>
                  重置
                </Button>
              </Space>
            </Item>
          </Form>
        </Card>

        <Divider />

        <Title level={3}>功能特性</Title>
        <ul className="feature-list">
          <li>✅ 表格行选择（单选/多选）</li>
          <li>✅ 状态管理和数据流</li>
          <li>✅ 标签展示和颜色区分</li>
          <li>✅ 表单验证和提交</li>
          <li>✅ 响应式设计和布局</li>
          <li>✅ 类型安全（TypeScript）</li>
        </ul>
      </Card>
    </div>
  );
};
