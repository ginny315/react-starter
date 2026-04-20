import { Spin, Alert } from 'antd';
import './ExcelViewer.css';

interface ExcelViewerProps {
  fileUrl: string;
  width?: number | string;
  height?: number | string;
  onError?: (error: Error) => void;
}

export const ExcelViewer = ({ fileUrl, width = '100%', height = '600px', onError }: ExcelViewerProps) => {
  return (
    <div className="excel-viewer-container" style={{ width, height }}>
      <Alert
        message="Excel 预览功能"
        description="Excel 预览功能正在开发中，请下载后查看。"
        type="info"
        showIcon
      />
    </div>
  );
};
