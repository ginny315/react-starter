import { useState } from 'react';
import { Drawer, Form, Input, Button, Select, message } from 'antd';
import { useFlowStore } from '../store/useFlowStore';
import type { FlowNode, NodeData } from '../types';

const { TextArea } = Input;

interface NodeConfigPanelProps {
  visible: boolean;
  onClose: () => void;
  node: FlowNode | null;
}

export const NodeConfigPanel = ({ visible, onClose, node }: NodeConfigPanelProps) => {
  const [form] = Form.useForm();
  const updateNode = useFlowStore((state) => state.updateNode);

  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      // 模拟保存延迟
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (node) {
        updateNode(node.id, values);
        message.success('节点配置保存成功');
      }
    } catch (error) {
      console.error('保存失败:', error);
      message.error('节点配置保存失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Drawer
      title="节点配置"
      placement="right"
      width={400}
      open={visible}
      onClose={onClose}
      footer={
        <div style={{ textAlign: 'right' }}>
          <Button onClick={onClose} style={{ marginRight: 8 }}>
            取消
          </Button>
          <Button type="primary" onClick={handleSubmit} loading={loading}>
            保存
          </Button>
        </div>
      }
    >
      {node && (
        <Form
          form={form}
          layout="vertical"
          initialValues={node.data}
        >
          <Form.Item
            label="节点名称"
            name="label"
            rules={[{ required: true, message: '请输入节点名称' }]}
          >
            <Input placeholder="请输入节点名称" />
          </Form.Item>

          <Form.Item
            label="节点描述"
            name="description"
          >
            <TextArea
              placeholder="请输入节点描述"
              rows={3}
            />
          </Form.Item>

          {node.type === 'llm' && (
            <>
              <Form.Item
                label="模型"
                name={['config', 'model']}
                rules={[{ required: true, message: '请选择模型' }]}
              >
                <Select placeholder="请选择模型">
                  <Select.Option value="gpt-4">GPT-4</Select.Option>
                  <Select.Option value="gpt-3.5-turbo">GPT-3.5 Turbo</Select.Option>
                  <Select.Option value="claude-3">Claude-3</Select.Option>
                </Select>
              </Form.Item>

              <Form.Item
                label="温度"
                name={['config', 'temperature']}
              >
                <Input type="number" placeholder="0-1之间" />
              </Form.Item>

              <Form.Item
                label="最大tokens"
                name={['config', 'maxTokens']}
              >
                <Input type="number" placeholder="最大tokens数" />
              </Form.Item>

              <Form.Item
                label="系统提示词"
                name={['config', 'systemPrompt']}
              >
                <TextArea
                  placeholder="请输入系统提示词"
                  rows={4}
                />
              </Form.Item>
            </>
          )}

          {node.type === 'prompt' && (
            <>
              <Form.Item
                label="提示词模板"
                name={['config', 'template']}
                rules={[{ required: true, message: '请输入提示词模板' }]}
              >
                <TextArea
                  placeholder="请输入提示词模板，使用 {{变量名}} 引用变量"
                  rows={6}
                />
              </Form.Item>
            </>
          )}

          {node.type === 'condition' && (
            <>
              <Form.Item
                label="条件表达式"
                name={['config', 'condition']}
                rules={[{ required: true, message: '请输入条件表达式' }]}
              >
                <TextArea
                  placeholder="请输入条件表达式"
                  rows={4}
                />
              </Form.Item>
            </>
          )}

          {node.type === 'http' && (
            <>
              <Form.Item
                label="请求方法"
                name={['config', 'method']}
                rules={[{ required: true, message: '请选择请求方法' }]}
              >
                <Select placeholder="请选择请求方法">
                  <Select.Option value="GET">GET</Select.Option>
                  <Select.Option value="POST">POST</Select.Option>
                  <Select.Option value="PUT">PUT</Select.Option>
                  <Select.Option value="DELETE">DELETE</Select.Option>
                </Select>
              </Form.Item>

              <Form.Item
                label="请求URL"
                name={['config', 'url']}
                rules={[{ required: true, message: '请输入请求URL' }]}
              >
                <Input placeholder="https://api.example.com/endpoint" />
              </Form.Item>

              <Form.Item
                label="请求头"
                name={['config', 'headers']}
              >
                <TextArea
                  placeholder='{"Content-Type": "application/json"}'
                  rows={3}
                />
              </Form.Item>

              <Form.Item
                label="请求体"
                name={['config', 'body']}
              >
                <TextArea
                  placeholder='{"key": "value"}'
                  rows={4}
                />
              </Form.Item>
            </>
          )}
        </Form>
      )}
    </Drawer>
  );
};
