import request from '@/utils/request';

// Dataset types
export interface Dataset {
  id: string;
  name: string;
  description?: string;
  type: 'text' | 'image' | 'audio' | 'video' | 'mixed';
  file_count: number;
  size: number;
  created_at: string;
  updated_at: string;
}

export interface CreateDatasetParams {
  name: string;
  description?: string;
  type: 'text' | 'image' | 'audio' | 'video' | 'mixed';
}

export interface UpdateDatasetParams {
  id: string;
  name?: string;
  description?: string;
}

export interface DatasetListResponse {
  data: Dataset[];
  total: number;
}

// Dataset API endpoints
export const datasetService = {
  // Get dataset list
  list: async (params?: {
    page?: number;
    page_size?: number;
    keyword?: string;
    type?: string;
  }): Promise<DatasetListResponse> => {
    return request.get('/api/datasets', { params });
  },

  // Get dataset detail
  get: async (id: string): Promise<Dataset> => {
    return request.get(`/api/datasets/${id}`);
  },

  // Create dataset
  create: async (data: CreateDatasetParams): Promise<Dataset> => {
    return request.post('/api/datasets', data);
  },

  // Update dataset
  update: async ({ id, ...data }: UpdateDatasetParams): Promise<Dataset> => {
    return request.put(`/api/datasets/${id}`, data);
  },

  // Delete dataset
  delete: async (ids: string[]): Promise<void> => {
    return request.delete('/api/datasets', { data: { ids } });
  },

  // Get dataset files
  getFiles: async (
    datasetId: string,
    params?: { page?: number; page_size?: number; keyword?: string }
  ): Promise<any> => {
    return request.get(`/api/datasets/${datasetId}/files`, { params });
  },

  // Upload file to dataset
  uploadFile: async (datasetId: string, file: File): Promise<any> => {
    const formData = new FormData();
    formData.append('file', file);
    return request.post(`/api/datasets/${datasetId}/files`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Delete file from dataset
  deleteFile: async (datasetId: string, fileId: string): Promise<void> => {
    return request.delete(`/api/datasets/${datasetId}/files/${fileId}`);
  },

  // Export dataset
  export: async (datasetId: string, format: 'json' | 'csv' | 'excel'): Promise<Blob> => {
    return request.get(`/api/datasets/${datasetId}/export`, {
      params: { format },
      responseType: 'blob',
    });
  },

  // Import dataset
  import: async (datasetId: string, file: File): Promise<any> => {
    const formData = new FormData();
    formData.append('file', file);
    return request.post(`/api/datasets/${datasetId}/import`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export default datasetService;
