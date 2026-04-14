import { useParams } from 'react-router-dom';
import { Card, Button, Table, Space, Upload, message } from 'antd';
import { UploadOutlined, DeleteOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { useFetchKnowledgeDocuments, useUploadDocument, useDeleteDocument } from '@/hooks/knowledge-hooks';
import type { UploadChangeParam } from 'antd/es/upload';

const KnowledgeDataset = () => {
  const { id } = useParams<{ id: string }>();
  const [uploading, setUploading] = useState(false);
  const { data, isLoading } = useFetchKnowledgeDocuments(id || '');
  const uploadDocument = useUploadDocument(id || '');
  const deleteDocument = useDeleteDocument(id || '');

  const documents = data?.data || [];

  const handleUpload = (info: UploadChangeParam) => {
    if (info.file.status === 'uploading') {
      setUploading(true);
    }
    if (info.file.status === 'done') {
      setUploading(false);
      message.success('上传成功');
    }
    if (info.file.status === 'error') {
      setUploading(false);
      message.error('上传失败');
    }

    if (info.fileList && info.file.status === 'done') {
      const file = info.file.originFileObj;
      if (file) {
        uploadDocument.mutate(file);
      }
    }
  };

  const columns = [
    { title: '文件名', dataIndex: 'name', key: 'name' },
    { title: '大小', dataIndex: 'size', key: 'size', render: (size: number) => `${(size / 1024).toFixed(2)} KB` },
    { title: '上传时间', dataIndex: 'created_at', key: 'created_at' },
    { title: '状态', dataIndex: 'status', key: 'status' },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: any) => (
        <Space>
          <Button type="link" size="small">查看</Button>
          <Button
            type="link"
            danger
            size="small"
            icon={<DeleteOutlined />}
            onClick={() => deleteDocument.mutate(record.id)}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Card
      title="文档管理"
      extra={
        <Upload
          showUploadList={false}
          beforeUpload={() => false}
          onChange={handleUpload}
        >
          <Button icon={<UploadOutlined />} loading={uploading}>
            上传文档
          </Button>
        </Upload>
      }
    >
      <Table
        dataSource={documents}
        columns={columns}
        rowKey="id"
        loading={isLoading}
        pagination={{ pageSize: 10 }}
      />
    </Card>
  );
};

export default KnowledgeDataset;
