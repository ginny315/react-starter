import { useState, useCallback } from 'react';
import { Card, Button, Space, Modal, Form, Input, Select, message } from 'antd';
import {
  SaveOutlined,
  PlayCircleOutlined,
  ClearOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import './FlowPage.css';

interface FlowNode {
  id: string;
  type: string;
  name: string;
  description: string;
}

export const FlowPage = () => {
  const [nodes, setNodes] = useState<FlowNode[]>([
    {
      id: '1',
      type: 'start',
      name: '开始节点',
      description: '流程开始',
    },
    {
      id: '2',
      type: 'process',
      name: '处理节点',
      description: '数据处理',
    },
    {
      id: '3',
      type: 'end',
      name: '结束节点',
      description: '流程结束',
    },
  ]);

  const [selectedNode, setSelectedNode] = useState<FlowNode | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();

  const handleAddNode = () => {
    const newNode: FlowNode = {
      id: Date.now().toString(),
      type: 'process',
      name: `节点 ${nodes.length + 1}`,
      description: '新建节点',
    };
    setNodes([...nodes, newNode]);
    message.success('节点已添加');
  };

  const handleClear = () => {
    Modal.confirm({
      title: '确认清空',
      content: '确定要清空所有节点吗？',
      onOk: () => {
        setNodes([]);
        message.success('已清空');
      },
    });
  };

  const handleSave = () => {
    console.log('保存工作流:', nodes);
    message.success('工作流已保存');
  };

  const handleRun = () => {
    console.log('运行工作流:', nodes);
    message.info('工作流运行功能开发中...');
  };

  const handleEditNode = (node: FlowNode) => {
    setSelectedNode(node);
    form.setFieldsValue(node);
    setModalVisible(true);
  };

  const handleUpdateNode = () => {
    const values = form.getFieldsValue();
    if (selectedNode) {
      setNodes(nodes.map(n =>
        n.id === selectedNode.id ? { ...n, ...values } : n
      ));
      message.success('节点已更新');
      setModalVisible(false);
      setSelectedNode(null);
    }
  };

  const handleDeleteNode = (nodeId: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除此节点吗？',
      onOk: () => {
        setNodes(nodes.filter(n => n.id !== nodeId));
        message.success('节点已删除');
      },
    });
  };

  const getNodeColor = (type: string) => {
    const colors: Record<string, string> = {
      start: '#52c41a',
      process: '#1890ff',
      end: '#ff4d4f',
    };
    return colors[type] || '#8c8c8c';
  };

  return (
    <div className="flow-page">
      <Card>
        <Space style={{ marginBottom: 16 }}>
          <Button icon={<PlusOutlined />} onClick={handleAddNode}>
            添加节点
          </Button>
          <Button icon={<SaveOutlined />} onClick={handleSave}>
            保存
          </Button>
          <Button icon={<PlayCircleOutlined />} onClick={handleRun}>
            运行
          </Button>
          <Button icon={<ClearOutlined />} onClick={handleClear}>
            清空
          </Button>
        </Space>

        <div className="flow-canvas">
          {nodes.length === 0 ? (
            <div className="flow-empty">
              <p>暂无节点，请点击"添加节点"开始创建工作流</p>
            </div>
          ) : (
            <div className="flow-nodes">
              {nodes.map((node, index) => (
                <div key={node.id} className="flow-node">
                  <div
                    className="node-header"
                    style={{ backgroundColor: getNodeColor(node.type) }}
                  >
                    {node.name}
                  </div>
                  <div className="node-content">{node.description}</div>
                  <div className="node-actions">
                    <Button size="small" onClick={() => handleEditNode(node)}>
                      编辑
                    </Button>
                    <Button
                      size="small"
                      danger
                      onClick={() => handleDeleteNode(node.id)}
                    >
                      删除
                    </Button>
                  </div>
                  {index < nodes.length - 1 && (
                    <div className="flow-connector">↓</div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <Modal
          title="编辑节点"
          open={modalVisible}
          onOk={handleUpdateNode}
          onCancel={() => {
            setModalVisible(false);
            setSelectedNode(null);
          }}
        >
          <Form form={form} layout="vertical">
            <Form.Item label="节点名称" name="name" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item label="节点描述" name="description">
              <Input.TextArea rows={3} />
            </Form.Item>
          </Form>
        </Modal>
      </Card>
    </div>
  );
};
