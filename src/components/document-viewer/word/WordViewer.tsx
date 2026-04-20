import { useEffect, useState } from 'react';
import { Spin } from 'antd';
import mammoth from 'mammoth';
import './WordViewer.css';

interface WordViewerProps {
  fileUrl: string;
  width?: number | string;
  height?: number | string;
  onError?: (error: Error) => void;
}

export const WordViewer = ({ fileUrl, width = '100%', height = '600px', onError }: WordViewerProps) => {
  const [html, setHtml] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadWordDocument = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(fileUrl);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const arrayBuffer = await response.arrayBuffer();

        // 转换 Word 文档为 HTML
        const result = await mammoth.convertToHtml({ arrayBuffer });
        setHtml(result.value);

        // 如果有消息，显示警告
        if (result.messages.length > 0) {
          console.warn('Word转换消息:', result.messages);
        }

        setLoading(false);
      } catch (err) {
        const error = err as Error;
        console.error('加载Word文档失败:', error);
        setError(error.message);
        setLoading(false);
        onError?.(error);
      }
    };

    loadWordDocument();
  }, [fileUrl, onError]);

  return (
    <div className="word-viewer-container" style={{ width, height }}>
      {error && (
        <div className="word-error">
          <p>加载 Word 文档失败: {error}</p>
        </div>
      )}

      {!error && (
        <>
          {loading && (
            <div className="word-loading">
              <Spin tip="加载中..." />
            </div>
          )}
          <div
            className="word-content"
            dangerouslySetInnerHTML={{ __html: html }}
            style={{ opacity: loading ? 0 : 1 }}
          />
        </>
      )}
    </div>
  );
};
