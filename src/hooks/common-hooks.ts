import { useState } from 'react';
import { useSearchParams as useReactRouterSearchParams } from 'react-router-dom';
import { message } from 'antd';

// Translation hook placeholder - will be replaced with i18next
export function useTranslate(_namespace?: string) {
  const t = (key: string, _params?: Record<string, any>) => {
    // Placeholder for i18next
    // TODO: Replace with actual i18next implementation
    return key;
  };

  return { t };
}

// Hook for managing selected record state
export function useSetSelectedRecord<T = any>() {
  const [record, setRecord] = useState<T | null>(null);

  const onSelectRecord = (newRecord: T) => {
    setRecord(newRecord);
  };

  const onClearRecord = () => {
    setRecord(null);
  };

  return {
    record,
    setRecord: onSelectRecord,
    clearRecord: onClearRecord,
  };
}

// Hook for handling URL search parameters - renamed to avoid conflict
export function useUrlSearchParams() {
  const [searchParams, setSearchParams] = useReactRouterSearchParams();

  const getParam = (key: string): string | null => {
    return searchParams.get(key);
  };

  const setParam = (key: string, value: string) => {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      newParams.set(key, value);
      return newParams;
    });
  };

  const deleteParam = (key: string) => {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      newParams.delete(key);
      return newParams;
    });
  };

  return {
    searchParams,
    getParam,
    setParam,
    deleteParam,
  };
}

// Hook for copy to clipboard
export function useCopyToClipboard() {
  const [isCopied, setIsCopied] = useState(false);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      message.success('已复制到剪贴板');
      setTimeout(() => setIsCopied(false), 2000);
    } catch (error) {
      message.error('复制失败');
      console.error('Copy failed:', error);
    }
  };

  return { isCopied, copy };
}

// Hook for handling modal state
export function useModalState() {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const openModal = () => setVisible(true);
  const closeModal = () => setVisible(false);
  const toggleModal = () => setVisible((prev) => !prev);

  return {
    visible,
    setVisible,
    loading,
    setLoading,
    openModal,
    closeModal,
    toggleModal,
  };
}

// Hook for handling hover state
export function useHandleItemHover() {
  const [activated, setActivated] = useState<string | null>(null);

  const handleItemEnter = (id: string) => {
    setActivated(id);
  };

  const handleItemLeave = () => {
    setActivated(null);
  };

  return {
    activated,
    handleItemEnter,
    handleItemLeave,
  };
}

// Re-export useState for convenience
export { useState };
