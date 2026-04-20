export type DocumentType = 'pdf' | 'excel' | 'word' | 'image' | 'unknown';

export interface DocumentViewerProps {
  fileUrl: string;
  fileName?: string;
  fileType?: DocumentType;
  width?: number | string;
  height?: number | string;
}

export interface DocumentPreviewProps {
  fileUrl: string;
  width?: number | string;
  height?: number | string;
  onError?: (error: Error) => void;
}
