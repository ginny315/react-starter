import { useState, useCallback } from 'react';
import { Upload, message, Modal } from 'antd';
import { InboxOutlined, FileOutlined, EyeOutlined, DeleteOutlined } from '@ant-design/icons';
import type { UploadProps, UploadFile } from 'antd';
import './FileUploader.css';

const { Dragger } = Upload;

interface FileUploaderProps {
  accept?: string;
  maxSize?: number;
  maxCount?: number;
  multiple?: boolean;
  onFileChange?: (files: UploadFile[]) => void;
  customRequest?: (options: any) => void;
}

export const FileUploader = ({
  accept = '.pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.gif',
  maxSize = 10,
  maxCount = 10,
  multiple = true,
  onFileChange,
  customRequest,
}: FileUploaderProps) => {
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  const beforeUpload = (file: File) => {
    const isLtMaxSize = file.size / 1024 / 1024 < maxSize;
    if (!isLtMaxSize) {
      message.error(`文件大小不能超过 ${maxSize}MB`);
    }
    return false; // 手动模式
  };

  const handleChange: UploadProps['onChange'] = (info) => {
    const newFileList = info.fileList;
    setFileList(newFileList);
    if (onFileChange) {
      onFileChange(newFileList);
    }
  };

  const defaultCustomRequest = useCallback((options: any) => {
    const { file, onSuccess } = options;
    setTimeout(() => {
      if (onSuccess) {
        onSuccess({ url: URL.createObjectURL(file as File) });
      }
    }, 1000);
  }, []);

  const handlePreview = useCallback((file: UploadFile) => {
    // 简化预览功能
    const url = file.url || (file.originFileObj ? URL.createObjectURL(file.originFileObj) : '');
    if (url) {
      window.open(url, '_blank');
    }
  }, []);

  const handleRemove = useCallback((file: UploadFile) => {
    const index = fileList.findIndex((item) => item.uid === file.uid);
    if (index > -1) {
      const newFileList = fileList.filter((_, i) => i !== index);
      setFileList(newFileList);
      if (onFileChange) {
        onFileChange(newFileList);
      }
    }
  }, [fileList, onFileChange]);

  return (
    <div className="file-uploader">
      <Dragger
        accept={accept}
        fileList={fileList}
        beforeUpload={beforeUpload}
        onChange={handleChange}
        multiple={multiple}
        maxCount={maxCount}
        customRequest={customRequest || defaultCustomRequest}
        onPreview={handlePreview}
        onRemove={handleRemove}
        className="file-uploader-dragger"
        listType="picture"
      >
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
        <p className="ant-upload-hint">
          支持 PDF、Word、Excel、图片等格式，单个文件不超过 {maxSize}MB
        </p>
      </Dragger>

      {fileList.length > 0 && (
        <div className="file-list">
          <h4>已上传文件 ({fileList.length})</h4>
          <div className="file-items">
            {fileList.map((file, index) => (
              <div key={`file-${index}`} className="file-item">
                <FileOutlined className="file-icon" />
                <div className="file-info">
                  <div className="file-name">{file.name || '未知文件'}</div>
                  <div className="file-size">
                    {file.size ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : '未知大小'}
                  </div>
                </div>
                <div className="file-actions">
                  <EyeOutlined onClick={() => handlePreview(file)} />
                  <DeleteOutlined onClick={() => handleRemove(file)} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
