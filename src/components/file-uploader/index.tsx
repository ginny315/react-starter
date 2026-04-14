import { Upload, FileText, X } from 'lucide-react';
import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button, Flex, Progress, Typography, List } from 'antd';

const { Text } = Typography;

interface FileUploadProgress {
  file: File;
  progress: number;
  status: 'uploading' | 'done' | 'error';
  error?: string;
}

interface FileUploaderProps {
  onUpload?: (files: File[]) => Promise<void>;
  accept?: Record<string, string[]>;
  maxSize?: number;
  multiple?: boolean;
  maxFiles?: number;
}

export const FileUploader = ({
  onUpload,
  accept = {
    'application/pdf': ['.pdf'],
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
    'text/plain': ['.txt'],
    'text/markdown': ['.md'],
  },
  maxSize = 10 * 1024 * 1024, // 10MB
  multiple = true,
  maxFiles = 10,
}: FileUploaderProps) => {
  const [uploadProgress, setUploadProgress] = useState<FileUploadProgress[]>([]);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const initialProgress: FileUploadProgress[] = acceptedFiles.map((file) => ({
        file,
        progress: 0,
        status: 'uploading' as const,
      }));

      setUploadProgress((prev) => [...prev, ...initialProgress]);

      if (onUpload) {
        try {
          await onUpload(acceptedFiles);
          setUploadProgress((prev) =>
            prev.map((item) =>
              acceptedFiles.includes(item.file)
                ? { ...item, progress: 100, status: 'done' as const }
                : item
            )
          );
        } catch (error) {
          setUploadProgress((prev) =>
            prev.map((item) =>
              acceptedFiles.includes(item.file)
                ? {
                    ...item,
                    status: 'error' as const,
                    error: error instanceof Error ? error.message : '上传失败',
                  }
                : item
            )
          );
        }
      } else {
        // Simulate upload progress
        let progress = 0;
        const interval = setInterval(() => {
          progress += 10;
          setUploadProgress((prev) =>
            prev.map((item) =>
              acceptedFiles.includes(item.file) ? { ...item, progress } : item
            )
          );
          if (progress >= 100) {
            clearInterval(interval);
            setUploadProgress((prev) =>
              prev.map((item) =>
                acceptedFiles.includes(item.file)
                  ? { ...item, progress: 100, status: 'done' as const }
                  : item
              )
            );
          }
        }, 200);
      }
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    maxSize,
    multiple,
    maxFiles,
  });

  const removeFile = (file: File) => {
    setUploadProgress((prev) => prev.filter((item) => item.file !== file));
  };

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
          ${
            isDragActive
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-950'
              : 'border-gray-300 hover:border-gray-400 dark:border-gray-700 dark:hover:border-gray-600'
          }
        `}
      >
        <input {...getInputProps()} />
        <Flex vertical align="center" gap="middle">
          <Upload className="w-12 h-12 text-gray-400" />
          <div>
            <Text className="text-lg font-semibold">
              {isDragActive ? '释放文件以上传' : '拖拽文件到此处，或点击选择'}
            </Text>
            <div className="mt-2">
              <Text type="secondary" className="text-sm">
                支持 PDF、Word、Excel、TXT、Markdown 格式
              </Text>
            </div>
            <div className="mt-1">
              <Text type="secondary" className="text-xs">
                最大 {maxSize / 1024 / 1024}MB，最多 {maxFiles} 个文件
              </Text>
            </div>
          </div>
        </Flex>
      </div>

      {uploadProgress.length > 0 && (
        <div className="mt-4">
          <List
            dataSource={uploadProgress}
            renderItem={(item) => (
              <List.Item
                actions={[
                  item.status !== 'uploading' && (
                    <Button
                      type="text"
                      size="small"
                      icon={<X size={14} />}
                      onClick={() => removeFile(item.file)}
                    />
                  ),
                ]}
              >
                <List.Item.Meta
                  avatar={<FileText className="text-gray-400" />}
                  title={
                    <Flex justify="space-between" align="center">
                      <Text ellipsis className="max-w-[300px]">
                        {item.file.name}
                      </Text>
                      <Text type="secondary" className="text-xs">
                        {(item.file.size / 1024).toFixed(2)} KB
                      </Text>
                    </Flex>
                  }
                  description={
                    <div className="mt-2">
                      {item.status === 'uploading' && (
                        <Progress percent={item.progress} size="small" />
                      )}
                      {item.status === 'done' && (
                        <Text type="success">上传成功</Text>
                      )}
                      {item.status === 'error' && (
                        <Text type="danger">{item.error}</Text>
                      )}
                    </div>
                  }
                />
              </List.Item>
            )}
          />
        </div>
      )}
    </div>
  );
};

export default FileUploader;
