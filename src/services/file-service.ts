import request from '@/utils/request';

// File types
export interface FileInfo {
  id: string;
  name: string;
  type: string;
  size: number;
  path: string;
  url?: string;
  thumbnail?: string;
  created_at: string;
  updated_at: string;
}

export interface FileUploadResponse {
  file: FileInfo;
  url: string;
}

export interface FileListParams {
  path?: string;
  keyword?: string;
  page?: number;
  page_size?: number;
}

export interface FileListResponse {
  data: FileInfo[];
  total: number;
}

export interface CreateFolderParams {
  name: string;
  path: string;
}

export interface MoveFileParams {
  sourcePath: string;
  targetPath: string;
}

export interface CopyFileParams {
  sourcePath: string;
  targetPath: string;
}

// File API endpoints
export const fileService = {
  // List files
  list: async (params?: FileListParams): Promise<FileListResponse> => {
    return request.get('/api/files', { params });
  },

  // Upload file
  upload: async (file: File, path?: string): Promise<FileUploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);
    if (path) {
      formData.append('path', path);
    }
    return request.post('/api/files/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Upload multiple files
  uploadMultiple: async (files: File[], path?: string): Promise<FileUploadResponse[]> => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('files', file);
    });
    if (path) {
      formData.append('path', path);
    }
    return request.post('/api/files/upload/multiple', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Download file
  download: async (fileId: string): Promise<Blob> => {
    return request.get(`/api/files/${fileId}/download`, {
      responseType: 'blob',
    });
  },

  // Get file preview
  preview: async (fileId: string): Promise<string> => {
    const response = await request.get<Blob>(`/api/files/${fileId}/preview`);
    return URL.createObjectURL(response.data);
  },

  // Create folder
  createFolder: async (data: CreateFolderParams): Promise<FileInfo> => {
    return request.post('/api/files/folder', data);
  },

  // Move file
  move: async (data: MoveFileParams): Promise<void> => {
    return request.post('/api/files/move', data);
  },

  // Copy file
  copy: async (data: CopyFileParams): Promise<FileInfo> => {
    return request.post('/api/files/copy', data);
  },

  // Rename file
  rename: async (fileId: string, name: string): Promise<FileInfo> => {
    return request.put(`/api/files/${fileId}`, { name });
  },

  // Delete file
  delete: async (fileIds: string[]): Promise<void> => {
    return request.delete('/api/files', { data: { ids: fileIds } });
  },

  // Get file metadata
  getMetadata: async (fileId: string): Promise<FileInfo> => {
    return request.get(`/api/files/${fileId}/metadata`);
  },

  // Share file
  share: async (fileId: string, expiresIn?: number): Promise<{ shareUrl: string }> => {
    return request.post(`/api/files/${fileId}/share`, { expiresIn });
  },

  // Get shared file
  getShared: async (shareToken: string): Promise<Blob> => {
    return request.get(`/api/files/shared/${shareToken}`, {
      responseType: 'blob',
    });
  },
};

export default fileService;
