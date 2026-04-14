import { useParams } from 'react-router-dom';
import { Card, Form, Input, Button, Alert, Spin } from 'antd';
import { SendOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { useTestKnowledge } from '@/hooks/knowledge-hooks';

const { TextArea } = Input;

const KnowledgeTesting = () => {
  const { id } = useParams<{ id: string }>();
  const [form] = Form.useForm();
  const [result, setResult] = useState<any>(null);
  const [testing, setTesting] = useState(false);
  const testKnowledge = useTestKnowledge(id || '');

  const handleTest = (values: { query: string }) => {
    setTesting(true);
    setResult(null);
    testKnowledge.mutate(values.query, {
      onSuccess: (data) => {
        setResult(data);
        setTesting(false);
      },
      onError: () => {
        setTesting(false);
      },
    });
  };

  return (
    <Card title="知识库测试">
      <Form form={form} onFinish={handleTest}>
        <Form.Item
          name="query"
          label="测试问题"
          rules={[{ required: true, message: '请输入测试问题' }]}
        >
          <TextArea
            rows={4}
            placeholder="请输入您想测试的问题..."
          />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" icon={<SendOutlined />} loading={testing}>
            发送测试
          </Button>
        </Form.Item>
      </Form>

      {testing && (
        <div className="text-center py-8">
          <Spin tip="测试中..." />
        </div>
      )}

      {result && (
        <div className="mt-6">
          <Alert
            type="success"
            message="测试结果"
            description={
              <div>
                <p className="mb-2"><strong>答案:</strong></p>
                <p>{result.answer || '暂无答案'}</p>
                {result.references && result.references.length > 0 && (
                  <div className="mt-4">
                    <p className="mb-2"><strong>参考文档:</strong></p>
                    <ul>
                      {result.references.map((ref: any, index: number) => (
                        <li key={index}>{ref.document_name}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            }
          />
        </div>
      )}
    </Card>
  );
};

export default KnowledgeTesting;
