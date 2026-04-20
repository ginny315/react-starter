import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Button, Result, Spin } from 'antd';
import { ArrowLeftOutlined, DownloadOutlined } from '@ant-design/icons';
import { DocumentViewer } from '@/components/document-viewer';
import type { DocumentType } from '@/components/document-viewer/types';
import './DocumentViewerPage.css';

interface DocumentParams {
  id: string;
}

interface DocumentInfo {
  id: string;
  name: string;
  url: string;
  type: DocumentType;
}

export const DocumentViewerPage = () => {
  const { id } = useParams<DocumentParams>();
  const navigate = useNavigate();
  const [documentInfo, setDocumentInfo] = useState<DocumentInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDocumentInfo = async () => {
      try {
        setLoading(true);
        setError(null);

        // TODO: 这里应该从后端API获取文档信息
        // 暂时使用模拟数据
        if (id) {
          // 模拟API请求延迟
          await new Promise(resolve => setTimeout(resolve, 500));

          // 这里应该调用实际API
          // const response = await fetch(`/api/documents/${id}`);
          // const data = await response.json();

          // 暂时使用模拟数据
          setDocumentInfo({
            id,
            name: '示例文档.pdf',
            url: `/api/documents/${id}/preview`,
            type: 'pdf',
          });
        }
      } catch (err) {
        const error = err as Error;
        console.error('获取文档信息失败:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDocumentInfo();
  }, [id]);

  const handleDownload = () => {
    if (documentInfo?.url) {
      const link = document.createElement('a');
      link.href = documentInfo.url;
      link.download = documentInfo.name || 'document';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <div className="document-viewer-page-loading">
        <Spin size="large" tip="加载文档中..." />
      </div>
    );
  }

  if (error || !documentInfo) {
    return (
      <div className="document-viewer-page-error">
        <Result
          status="error"
          title="文档加载失败"
          subTitle={error || '无法找到该文档'}
          extra={
            <Button type="primary" onClick={handleGoBack}>
              返回上一页
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="document-viewer-page">
      <div className="document-viewer-toolbar">
        <Button icon={<ArrowLeftOutlined />} onClick={handleGoBack}>
          返回
        </Button>
        <h1 className="document-title">{documentInfo.name}</h1>
        <Button type="primary" icon={<DownloadOutlined />} onClick={handleDownload}>
          下载
        </Button>
      </div>

      <div className="document-viewer-content">
        <DocumentViewer
          fileUrl={documentInfo.url}
          fileName={documentInfo.name}
          fileType={documentInfo.type}
          width="100%"
          height="100%"
        />
      </div>
    </div>
  );
};
