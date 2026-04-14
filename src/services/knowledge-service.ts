import request from '@/utils/request';

// Knowledge base types
export interface KnowledgeBase {
  id: string;
  name: string;
  description?: string;
  avatar?: string;
  chunk_count: number;
  document_count: number;
  chunk_method: string;
  parser_id: string;
  permission: 'owner' | 'manage' | 'use';
  created_at: string;
  updated_at: string;
}

export interface CreateKnowledgeParams {
  name: string;
  description?: string;
  avatar?: string;
  chunk_method: string;
  parser_id: string;
}

export interface UpdateKnowledgeParams {
  id: string;
  name?: string;
  description?: string;
  avatar?: string;
  chunk_method?: string;
  parser_id?: string;
}

export interface KnowledgeListResponse {
  data: KnowledgeBase[];
  total: number;
}

// Knowledge base API endpoints
export const knowledgeService = {
  // Get knowledge base list
  list: async (params?: {
    page?: number;
    page_size?: number;
    keyword?: string;
  }): Promise<KnowledgeListResponse> => {
    return request.get('/api/knowledge', { params });
  },

  // Get knowledge base detail
  get: async (id: string): Promise<KnowledgeBase> => {
    return request.get(`/api/knowledge/${id}`);
  },

  // Create knowledge base
  create: async (data: CreateKnowledgeParams): Promise<KnowledgeBase> => {
    return request.post('/api/knowledge', data);
  },

  // Update knowledge base
  update: async ({ id, ...data }: UpdateKnowledgeParams): Promise<KnowledgeBase> => {
    return request.put(`/api/knowledge/${id}`, data);
  },

  // Delete knowledge base
  delete: async (ids: string[]): Promise<void> => {
    return request.delete('/api/knowledge', { data: { ids } });
  },

  // Get knowledge base documents
  getDocuments: async (
    knowledgeId: string,
    params?: { page?: number; page_size?: number; keyword?: string }
  ): Promise<any> => {
    return request.get(`/api/knowledge/${knowledgeId}/documents`, { params });
  },

  // Upload document to knowledge base
  uploadDocument: async (knowledgeId: string, file: File): Promise<any> => {
    const formData = new FormData();
    formData.append('file', file);
    return request.post(`/api/knowledge/${knowledgeId}/documents`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Delete document
  deleteDocument: async (knowledgeId: string, documentId: string): Promise<void> => {
    return request.delete(`/api/knowledge/${knowledgeId}/documents/${documentId}`);
  },

  // Chunk document
  chunkDocument: async (knowledgeId: string, documentId: string): Promise<any> => {
    return request.post(`/api/knowledge/${knowledgeId}/documents/${documentId}/chunk`);
  },

  // Test knowledge base
  test: async (knowledgeId: string, query: string): Promise<any> => {
    return request.post(`/api/knowledge/${knowledgeId}/test`, { query });
  },

  // Get knowledge base chunks
  getChunks: async (
    knowledgeId: string,
    params?: { page?: number; page_size?: number; keyword?: string }
  ): Promise<any> => {
    return request.get(`/api/knowledge/${knowledgeId}/chunks`, { params });
  },

  // Reconstruct knowledge base
  reconstruct: async (knowledgeId: string): Promise<any> => {
    return request.post(`/api/knowledge/${knowledgeId}/reconstruct`);
  },
};

export default knowledgeService;
