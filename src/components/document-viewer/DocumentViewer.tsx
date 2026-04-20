import { useMemo } from 'react';
import { Alert } from 'antd';
import { FilePdfOutlined, FileExcelOutlined, FileWordOutlined, FileImageOutlined, FileOutlined } from '@ant-design/icons';
import { PdfViewer } from './pdf/PdfViewer';
import { ExcelViewer } from './excel/ExcelViewer';
import { WordViewer } from './word/WordViewer';
import { ImageViewer } from './image/ImageViewer';
import type { DocumentViewerProps, DocumentType } from './types';
import './DocumentViewer.css';

const getDocumentType = (fileName: string): DocumentType => {
  const ext = fileName.toLowerCase().split('.').pop();
  const pdfExts = ['pdf'];
  const excelExts = ['xls', 'xlsx', 'xlsm'];
  const wordExts = ['doc', 'docx'];
  const imageExts = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'];

  if (ext && pdfExts.includes(ext)) return 'pdf';
  if (ext && excelExts.includes(ext)) return 'excel';
  if (ext && wordExts.includes(ext)) return 'word';
  if (ext && imageExts.includes(ext)) return 'image';
  return 'unknown';
};

const getIcon = (type: DocumentType) => {
  switch (type) {
    case 'pdf':
      return <FilePdfOutlined style={{ fontSize: 24, color: '#ff4d4f' }} />;
    case 'excel':
      return <FileExcelOutlined style={{ fontSize: 24, color: '#52c41a' }} />;
    case 'word':
      return <FileWordOutlined style={{ fontSize: 24, color: '#1890ff' }} />;
    case 'image':
      return <FileImageOutlined style={{ fontSize: 24, color: '#722ed1' }} />;
    default:
      return <FileOutlined style={{ fontSize: 24, color: '#8c8c8c' }} />;
  }
};

export const DocumentViewer = ({ fileUrl, fileName, width, height, fileType }: DocumentViewerProps) => {
  const detectedType = useMemo(() => {
    if (fileType) return fileType;
    return fileName ? getDocumentType(fileName) : 'unknown';
  }, [fileType, fileName]);

  const renderViewer = () => {
    switch (detectedType) {
      case 'pdf':
        return <PdfViewer fileUrl={fileUrl} width={width} height={height} />;
      case 'excel':
        return <ExcelViewer fileUrl={fileUrl} width={width} height={height} />;
      case 'word':
        return <WordViewer fileUrl={fileUrl} width={width} height={height} />;
      case 'image':
        return <ImageViewer fileUrl={fileUrl} width={width} height={height} />;
      default:
        return (
          <Alert
            message="不支持的文件格式"
            description="无法预览此文件类型，请下载后查看"
            type="warning"
            showIcon
          />
        );
    }
  };

  return (
    <div className="document-viewer">
      {fileName && (
        <div className="document-header">
          {getIcon(detectedType)}
          <span className="document-title">{fileName}</span>
        </div>
      )}
      {renderViewer()}
    </div>
  );
};
