import { useState, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import type { PDFDocumentProxy } from 'react-pdf';
import { Spin } from 'antd';
import './PdfViewer.css';

// 设置 PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

interface PdfViewerProps {
  fileUrl: string;
  width?: number | string;
  height?: number | string;
  onError?: (error: Error) => void;
}

export const PdfViewer = ({ fileUrl, width = '100%', height = '600px', onError }: PdfViewerProps) => {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function onDocumentLoadSuccess({ numPages: nextNumPages }: PDFDocumentProxy) {
    setNumPages(nextNumPages);
    setLoading(false);
    setError(null);
  }

  function onDocumentLoadError(err: Error) {
    setLoading(false);
    setError(err.message);
    onError?.(err);
  }

  const changePage = (offset: number) => {
    setPageNumber(prevPageNumber => prevPageNumber + offset);
  };

  const previousPage = () => changePage(-1);
  const nextPage = () => changePage(1);

  return (
    <div className="pdf-viewer-container" style={{ width, height }}>
      {error && (
        <div className="pdf-error">
          <p>加载 PDF 失败: {error}</p>
        </div>
      )}

      {!error && (
        <>
          <div className="pdf-controls">
            <button
              type="button"
              disabled={pageNumber <= 1}
              onClick={previousPage}
              className="pdf-nav-button"
            >
              上一页
            </button>
            <p>
              第 {pageNumber} / {numPages} 页
            </p>
            <button
              type="button"
              disabled={pageNumber >= numPages}
              onClick={nextPage}
              className="pdf-nav-button"
            >
              下一页
            </button>
          </div>

          <div className="pdf-document-wrapper">
            <Spin spinning={loading} tip="加载中...">
              <Document
                file={fileUrl}
                onLoadSuccess={onDocumentLoadSuccess}
                onLoadError={onDocumentLoadError}
                className="pdf-document"
              >
                <Page pageNumber={pageNumber} width={typeof width === 'number' ? width - 40 : 800} />
              </Document>
            </Spin>
          </div>
        </>
      )}
    </div>
  );
};
