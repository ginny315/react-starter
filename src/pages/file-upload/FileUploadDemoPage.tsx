import { useState } from 'react';
import { Card, Upload, Button, message, Space, Typography } from 'antd';
import { InboxOutlined, DeleteOutlined, FileOutlined, CheckCircleOutlined } from '@ant-design/icons';
import type { UploadFile } from 'antd';
import './FileUploadDemoPage.css';

const { Dragger } = Upload;
const { Text, Title } = Typography;

export const FileUploadDemoPage = () => {
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [uploading, setUploading] = useState(false);

  const handleChange = (info: any) => {
    setFileList(info.fileList);
  };

  const handleRemove = (uid: string) => {
    const newFileList = fileList.filter((file: any) => file.uid !== uid);
    setFileList(newFileList);
    message.success('文件已删除');
  };

  const uploadProps = {
    name: 'file',
    multiple: true,
    fileList: fileList,
    onChange: handleChange,
    onRemove: (file: any) => {
      handleRemove(file.uid);
    },
    beforeUpload: (file: any) => {
      const isLt10M = file.size / 1024 / 1024 < 10;
      if (!isLt10M) {
        message.error('文件大小不能超过 10MB');
      }
      return false;
    },
  };

  const handleClearAll = () => {
    setFileList([]);
    message.info('已清空所有文件');
  };

  const handleSimulateUpload = () => {
    if (fileList.length === 0) {
      message.warning('请先选择文件');
      return;
    }

    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      message.success(`成功上传 ${fileList.length} 个文件`);
    }, 1500);
  };

  return (
    <div style={{ padding: 24 }}>
      <Card>
        <Title level={2}>文件上传演示</Title>
        <Text type="secondary">
          此页面演示了基础的文件上传功能，支持拖拽上传和批量操作。
        </Text>

        <Dragger {...uploadProps} style={{ marginTop: 16 }}>
          <p className="ant-upload-drag-icon">
            <InboxOutlined />
          </p>
          <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
          <p className="ant-upload-hint">
            支持单次或批量上传，文件大小限制为 10MB
          </p>
        </Dragger>

        {fileList.length > 0 && (
          <Card
            size="small"
            title={`已选择 ${fileList.length} 个文件`}
            style={{ marginTop: 16 }}
            extra={
              <Space>
                <Button onClick={handleClearAll}>
                  清空
                </Button>
                <Button
                  type="primary"
                  icon={<CheckCircleOutlined />}
                  loading={uploading}
                  onClick={handleSimulateUpload}
                >
                  模拟上传
                </Button>
              </Space>
            }
          >
            <div className="file-list">
              {fileList.map((file: any) => (
                <div key={file.uid} className="file-item">
                  <FileOutlined className="file-icon" />
                  <div className="file-info">
                    <div className="file-name">{file.name}</div>
                    <div className="file-size">
                      {file.size ? `${(file.size / 1024).toFixed(2)} KB` : '未知大小'}
                    </div>
                  </div>
                  <Button
                    type="link"
                    danger
                    size="small"
                    icon={<DeleteOutlined />}
                    onClick={() => handleRemove(file.uid)}
                  >
                    删除
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        )}

        {fileList.length > 0 && (
          <Card size="small" title="操作说明" style={{ marginTop: 16 }}>
            <Text type="secondary">
              • 拖拽文件到上方虚线框内进行上传<br/>
              • 点击"删除"按钮移除单个文件<br/>
              • 点击"模拟上传"查看上传效果（演示模式，不会真正上传）
            </Text>
          </Card>
        )}
      </Card>
    </div>
  );
};
