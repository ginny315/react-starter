import { useState, useCallback } from 'react';
import type { FileItem, FolderItem, FileStats } from '../types';

export const useFileManager = () => {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [currentPath, setCurrentPath] = useState<FileItem[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 获取当前目录的文件
  const getCurrentFolderId = useCallback(() => {
    if (currentPath.length === 0) return null;
    return currentPath[currentPath.length - 1].id;
  }, [currentPath]);

  // 加载文件列表
  const loadFiles = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const folderId = getCurrentFolderId();

      // TODO: 替换为实际 API 调用
      // const response = await fetch(`/api/files?folderId=${folderId}`);
      // const data = await response.json();

      // 模拟数据
      const mockFiles: FileItem[] = [
        {
          id: '1',
          name: 'Documents',
          type: 'folder',
          parentId: folderId,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '2',
          name: 'Images',
          type: 'folder',
          parentId: folderId,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '3',
          name: 'Report.pdf',
          type: 'file',
          size: 1024 * 1024 * 2.5,
          mimeType: 'application/pdf',
          url: '/files/Report.pdf',
          parentId: folderId,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '4',
          name: 'Data.xlsx',
          type: 'file',
          size: 1024 * 512,
          mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          url: '/files/Data.xlsx',
          parentId: folderId,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];

      setFiles(mockFiles);
    } catch (err) {
      const error = err as Error;
      setError(error.message);
      console.error('加载文件失败:', error);
    } finally {
      setLoading(false);
    }
  }, [getCurrentFolderId]);

  // 创建文件夹
  const createFolder = useCallback(async (name: string) => {
    try {
      const parentId = getCurrentFolderId();

      // TODO: 替换为实际 API 调用
      // const response = await fetch('/api/folders', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ name, parentId }),
      // });

      const newFolder: FileItem = {
        id: Date.now().toString(),
        name,
        type: 'folder',
        parentId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setFiles(prev => [...prev, newFolder]);
      return newFolder;
    } catch (err) {
      const error = err as Error;
      console.error('创建文件夹失败:', error);
      throw error;
    }
  }, [getCurrentFolderId]);

  // 上传文件
  const uploadFile = useCallback(async (file: File) => {
    try {
      const parentId = getCurrentFolderId();

      // TODO: 替换为实际 API 调用
      // const formData = new FormData();
      // formData.append('file', file);
      // formData.append('parentId', parentId || '');

      // const response = await fetch('/api/files', {
      //   method: 'POST',
      //   body: formData,
      // });

      const newFile: FileItem = {
        id: Date.now().toString(),
        name: file.name,
        type: 'file',
        size: file.size,
        mimeType: file.type,
        url: URL.createObjectURL(file),
        parentId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setFiles(prev => [...prev, newFile]);
      return newFile;
    } catch (err) {
      const error = err as Error;
      console.error('上传文件失败:', error);
      throw error;
    }
  }, [getCurrentFolderId]);

  // 删除文件
  const deleteFile = useCallback(async (fileId: string) => {
    try {
      // TODO: 替换为实际 API 调用
      // await fetch(`/api/files/${fileId}`, { method: 'DELETE' });

      setFiles(prev => prev.filter(file => file.id !== fileId));
      setSelectedFiles(prev => prev.filter(file => file.id !== fileId));
    } catch (err) {
      const error = err as Error;
      console.error('删除文件失败:', error);
      throw error;
    }
  }, []);

  // 移动文件
  const moveFile = useCallback(async (fileId: string, targetFolderId: string | null) => {
    try {
      // TODO: 替换为实际 API 调用
      // await fetch(`/api/files/${fileId}/move`, {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ targetFolderId }),
      // });

      setFiles(prev => prev.map(file =>
        file.id === fileId ? { ...file, parentId: targetFolderId } : file
      ));
    } catch (err) {
      const error = err as Error;
      console.error('移动文件失败:', error);
      throw error;
    }
  }, []);

  // 获取文件统计
  const getStats = useCallback((): FileStats => {
    const folders = files.filter(f => f.type === 'folder').length;
    const fileItems = files.filter(f => f.type === 'file');
    const totalSize = fileItems.reduce((sum, file) => sum + (file.size || 0), 0);

    return {
      totalFiles: fileItems.length,
      totalFolders: folders,
      totalSize,
    };
  }, [files]);

  // 进入文件夹
  const enterFolder = useCallback((folder: FileItem) => {
    if (folder.type === 'folder') {
      setCurrentPath(prev => [...prev, folder]);
      setSelectedFiles([]);
    }
  }, []);

  // 返回上一级
  const goBack = useCallback((index?: number) => {
    if (index === undefined) {
      setCurrentPath(prev => prev.slice(0, -1));
    } else {
      setCurrentPath(prev => prev.slice(0, index + 1));
    }
    setSelectedFiles([]);
  }, []);

  // 刷新文件列表
  const refreshFiles = useCallback(() => {
    loadFiles();
  }, [loadFiles]);

  return {
    files,
    currentPath,
    selectedFiles,
    loading,
    error,
    stats: getStats(),
    setSelectedFiles,
    loadFiles,
    createFolder,
    uploadFile,
    deleteFile,
    moveFile,
    enterFolder,
    goBack,
    refreshFiles,
  };
};
