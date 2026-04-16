/**
 * 莫兰迪主题表单示例
 * 展示所有表单组件的统一样式
 */
import React from 'react';
import { Form, Input, Select, Button, DatePicker, TimePicker, Switch, Slider, Rate } from 'antd';
import { COLORS } from '@/utils/theme';

const { Option } = Select;
const { TextArea } = Input;
const { RangePicker } = DatePicker;

interface FormExampleProps {
  onSubmit?: (values: any) => void;
}

const FormExample: React.FC<FormExampleProps> = ({ onSubmit }) => {
  const [form] = Form.useForm();

  const handleFinish = (values: any) => {
    console.log('表单值:', values);
    onSubmit?.(values);
  };

  return (
    <div className="form-example">
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        style={{ maxWidth: 600 }}
      >
        {/* 基础输入框 */}
        <Form.Item
          label="用户名"
          name="username"
          rules={[{ required: true, message: '请输入用户名' }]}
        >
          <Input placeholder="请输入用户名" />
        </Form.Item>

        {/* 密码输入框 */}
        <Form.Item
          label="密码"
          name="password"
          rules={[{ required: true, message: '请输入密码' }]}
        >
          <Input.Password placeholder="请输入密码" />
        </Form.Item>

        {/* 文本域 */}
        <Form.Item
          label="描述"
          name="description"
        >
          <TextArea
            rows={4}
            placeholder="请输入描述"
            showCount
            maxLength={200}
          />
        </Form.Item>

        {/* 选择器 */}
        <Form.Item
          label="类型"
          name="type"
          rules={[{ required: true, message: '请选择类型' }]}
        >
          <Select placeholder="请选择类型">
            <Option value="1">类型一</Option>
            <Option value="2">类型二</Option>
            <Option value="3">类型三</Option>
          </Select>
        </Form.Item>

        {/* 多选选择器 */}
        <Form.Item
          label="标签"
          name="tags"
        >
          <Select mode="multiple" placeholder="请选择标签">
            <Option value="tag1">标签一</Option>
            <Option value="tag2">标签二</Option>
            <Option value="tag3">标签三</Option>
          </Select>
        </Form.Item>

        {/* 日期选择器 */}
        <Form.Item
          label="日期"
          name="date"
        >
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>

        {/* 日期范围选择器 */}
        <Form.Item
          label="日期范围"
          name="dateRange"
        >
          <RangePicker style={{ width: '100%' }} />
        </Form.Item>

        {/* 时间选择器 */}
        <Form.Item
          label="时间"
          name="time"
        >
          <TimePicker style={{ width: '100%' }} />
        </Form.Item>

        {/* 开关 */}
        <Form.Item
          label="启用"
          name="enabled"
          valuePropName="checked"
        >
          <Switch />
        </Form.Item>

        {/* 滑块 */}
        <Form.Item
          label="数值"
          name="value"
        >
          <Slider min={0} max={100} marks={{ 0: '0', 100: '100' }} />
        </Form.Item>

        {/* 评分 */}
        <Form.Item
          label="评分"
          name="rating"
        >
          <Rate />
        </Form.Item>

        {/* 提交按钮 */}
        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            提交
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default FormExample;
