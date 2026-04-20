import { useState } from 'react';
import { Image } from 'antd';
import { EyeOutlined, ZoomInOutlined, ZoomOutOutlined, RotateLeftOutlined, RotateRightOutlined } from '@ant-design/icons';
import './ImageViewer.css';

interface ImageViewerProps {
  fileUrl: string;
  width?: number | string;
  height?: number | string;
  onError?: (error: Error) => void;
}

export const ImageViewer = ({ fileUrl, width = '100%', height = '600px', onError }: ImageViewerProps) => {
  const [visible, setVisible] = useState(false);

  const handleError = () => {
    const error = new Error('图片加载失败');
    onError?.(error);
  };

  return (
    <>
      <div className="image-viewer-container" style={{ width, height }}>
        <Image
          src={fileUrl}
          alt="预览图片"
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          preview={{
            visible,
            onVisibleChange: setVisible,
            toolbarRender: (
              _,
              {
                transform: { scale },
                actions: { onZoomIn, onZoomOut, onRotateLeft, onRotateRight },
              }
            ) => (
              <>
                <ZoomOutOutlined disabled={scale === 1} onClick={onZoomOut} />
                <ZoomInOutlined disabled={scale === 50} onClick={onZoomIn} />
                <RotateLeftOutlined onClick={onRotateLeft} />
                <RotateRightOutlined onClick={onRotateRight} />
              </>
            ),
          }}
          onError={handleError}
        />
      </div>
    </>
  );
};
