import { Card } from 'antd';
import { FileUploader } from '@/components/document-viewer';
import './FileUploadDemoPage.css';

export const FileUploadDemoPage = () => {
  return (
    <div className="file-upload-demo-page">
      <Card title="文件上传演示">
        <FileUploader
          accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.gif"
          maxSize={10}
          maxCount={10}
          multiple={true}
        />
      </Card>
    </div>
  );
};
