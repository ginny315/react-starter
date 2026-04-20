import { useState } from 'react';
import {
  Card,
  Table,
  Button,
  Space,
  Upload,
  Modal,
  Input,
  message,
  Breadcrumb,
  Typography,
} from 'antd';
import {
  FolderOutlined,
  FileOutlined,
  UploadOutlined,
  FolderAddOutlined,
  HomeOutlined,
  DeleteOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { UploadFile } from 'antd';
import './FileManagerPage.css';

const { Search } = Input;
const { Title, Text } = Typography;

interface FileItem {
  key: string;
  name: string;
  type: 'folder' | 'file';
  size: number;
  updateTime: string;
}

export const FileManagerPage = () => {
  const [files, setFiles] = useState<FileItem[]>([
    {
      key: '1',
      name: '文档',
      type: 'folder',
      size: 0,
      updateTime: '2024-04-20',
    },
    {
      key: '2',
      name: '报告.pdf',
      type: 'file',
      size: 1024 * 1024 * 2.5,
      updateTime: '2024-04-19',
    },
    {
      key: '3',
      name: '数据.xlsx',
      type: 'file',
      size: 1024 * 512,
      updateTime: '2024-04-18',
    },
    {
      key: '4',
      name: '图片',
      type: 'folder',
      size: 0,
      updateTime: '2024-04-17',
    },
  ]);

  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [uploadVisible, setUploadVisible] = useState(false);
  const [folderVisible, setFolderVisible] = useState(false);
  const [folderName, setFolderName] = useState('');

  const columns: ColumnsType<FileItem> = [
    {
      title: '名称',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: FileItem) => (
        <Space>
          {record.type === 'folder' ? <FolderOutlined /> : <FileOutlined />}
          {name}
        </Space>
      ),
    },
    {
      title: '大小',
      dataIndex: 'size',
      key: 'size',
      render: (size: number, record: FileItem) => {
        if (record.type === 'folder') return '-';
        return `${(size / 1024).toFixed(2)} KB`;
      },
    },
    {
      title: '修改时间',
      dataIndex: 'updateTime',
      key: 'updateTime',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record: FileItem) => (
        <Button
          type="link"
          danger
          size="small"
          icon={<DeleteOutlined />}
          onClick={() => handleDelete([record.key])}
        >
          删除
        </Button>
      ),
    },
  ];

  const handleDelete = (keys: React.Key[]) => {
    setFiles(files.filter(f => !keys.includes(f.key)));
    setSelectedRowKeys([]);
    message.success(`成功删除 ${keys.length} 个项目`);
  };

  const handleCreateFolder = () => {
    if (!folderName.trim()) {
      message.warning('请输入文件夹名称');
      return;
    }
    const newFolder: FileItem = {
      key: Date.now().toString(),
      name: folderName,
      type: 'folder',
      size: 0,
      updateTime: new Date().toISOString().split('T')[0],
    };
    setFiles([newFolder, ...files]);
    setFolderVisible(false);
    setFolderName('');
    message.success('文件夹创建成功');
  };

  const handleUpload = (info: any) => {
    if (info.file.status === 'done') {
      const newFile: FileItem = {
        key: Date.now().toString(),
        name: info.file.name,
        type: 'file',
        size: info.file.size || 0,
        updateTime: new Date().toISOString().split('T')[0],
      };
      setFiles([newFile, ...files]);
      message.success('文件上传成功');
      setUploadVisible(false);
    }
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: (newSelectedRowKeys: React.Key[]) => {
      setSelectedRowKeys(newSelectedRowKeys);
    },
  };

  return (
    <div style={{ padding: 24 }}>
      <Card>
        <Title level={2}>文件管理</Title>
        <Text type="secondary">
          管理您的文件和文件夹，支持上传、下载和删除操作。
        </Text>

        <Breadcrumb style={{ margin: '16px 0' }}>
          <Breadcrumb.Item>
            <HomeOutlined />
          </Breadcrumb.Item>
          <Breadcrumb.Item>文件管理</Breadcrumb.Item>
        </Breadcrumb>

        <Space style={{ marginBottom: 16 }}>
          <Button icon={<FolderAddOutlined />} onClick={() => setFolderVisible(true)}>
            新建文件夹
          </Button>
          <Button icon={<UploadOutlined />} onClick={() => setUploadVisible(true)}>
            上传文件
          </Button>
          {selectedRowKeys.length > 0 && (
            <Button
              danger
              icon={<DeleteOutlined />}
              onClick={() => handleDelete(selectedRowKeys)}
            >
              批量删除 ({selectedRowKeys.length})
            </Button>
          )}
        </Space>

        <Table
          columns={columns}
          dataSource={files}
          rowSelection={rowSelection}
          pagination={{ pageSize: 10 }}
          style={{ marginTop: 16 }}
        />
      </Card>

      <Modal
        title="新建文件夹"
        open={folderVisible}
        onOk={handleCreateFolder}
        onCancel={() => {
          setFolderVisible(false);
          setFolderName('');
        }}
      >
        <Input
          placeholder="请输入文件夹名称"
          value={folderName}
          onChange={(e) => setFolderName(e.target.value)}
          onPressEnter={handleCreateFolder}
        />
      </Modal>

      <Modal
        title="上传文件"
        open={uploadVisible}
        onCancel={() => setUploadVisible(false)}
        footer={null}
      >
        <Upload.Dragger
          name="file"
          multiple
          action="/api/upload"
          onChange={handleUpload}
        >
          <p className="ant-upload-drag-icon">
            <UploadOutlined />
          </p>
          <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
        </Upload.Dragger>
      </Modal>
    </div>
  );
};
