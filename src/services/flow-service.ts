import request from '@/utils/request';

// Flow types
export interface Flow {
  id: string;
  name: string;
  description?: string;
  category?: string;
  version: string;
  status: 'draft' | 'active' | 'archived';
  nodes: FlowNode[];
  edges: FlowEdge[];
  thumbnail?: string;
  created_at: string;
  updated_at: string;
  created_by: string;
}

export interface FlowNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: any;
}

export interface FlowEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
  data?: any;
}

export interface CreateFlowParams {
  name: string;
  description?: string;
  category?: string;
  nodes?: FlowNode[];
  edges?: FlowEdge[];
}

export interface UpdateFlowParams {
  id: string;
  name?: string;
  description?: string;
  category?: string;
  status?: 'draft' | 'active' | 'archived';
  nodes?: FlowNode[];
  edges?: FlowEdge[];
}

export interface FlowListResponse {
  data: Flow[];
  total: number;
}

export interface FlowExecutionResult {
  executionId: string;
  status: 'pending' | 'running' | 'success' | 'error';
  result?: any;
  error?: string;
  startedAt: string;
  completedAt?: string;
}

// Flow API endpoints
export const flowService = {
  // Get flow list
  list: async (params?: {
    page?: number;
    page_size?: number;
    keyword?: string;
    category?: string;
    status?: string;
  }): Promise<FlowListResponse> => {
    return request.get('/api/flows', { params });
  },

  // Get flow detail
  get: async (id: string): Promise<Flow> => {
    return request.get(`/api/flows/${id}`);
  },

  // Create flow
  create: async (data: CreateFlowParams): Promise<Flow> => {
    return request.post('/api/flows', data);
  },

  // Update flow
  update: async ({ id, ...data }: UpdateFlowParams): Promise<Flow> => {
    return request.put(`/api/flows/${id}`, data);
  },

  // Delete flow
  delete: async (ids: string[]): Promise<void> => {
    return request.delete('/api/flows', { data: { ids } });
  },

  // Duplicate flow
  duplicate: async (id: string, name?: string): Promise<Flow> => {
    return request.post(`/api/flows/${id}/duplicate`, { name });
  },

  // Execute flow
  execute: async (id: string, input?: any): Promise<FlowExecutionResult> => {
    return request.post(`/api/flows/${id}/execute`, { input });
  },

  // Get execution result
  getExecutionResult: async (
    flowId: string,
    executionId: string
  ): Promise<FlowExecutionResult> => {
    return request.get(`/api/flows/${flowId}/executions/${executionId}`);
  },

  // Get flow execution history
  getExecutionHistory: async (
    flowId: string,
    params?: { page?: number; page_size?: number }
  ): Promise<{ data: FlowExecutionResult[]; total: number }> => {
    return request.get(`/api/flows/${flowId}/executions`, { params });
  },

  // Export flow
  export: async (id: string): Promise<Blob> => {
    return request.get(`/api/flows/${id}/export`, {
      responseType: 'blob',
    });
  },

  // Import flow
  import: async (file: File): Promise<Flow> => {
    const formData = new FormData();
    formData.append('file', file);
    return request.post('/api/flows/import', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Get flow template
  listTemplates: async (category?: string): Promise<Flow[]> => {
    return request.get('/api/flows/templates', { params: { category } });
  },

  // Create flow from template
  createFromTemplate: async (templateId: string, name: string): Promise<Flow> => {
    return request.post(`/api/flows/templates/${templateId}`, { name });
  },

  // Validate flow
  validate: async (nodes: FlowNode[], edges: FlowEdge[]): Promise<{
    valid: boolean;
    errors?: string[];
  }> => {
    return request.post('/api/flows/validate', { nodes, edges });
  },

  // Get flow categories
  getCategories: async (): Promise<string[]> => {
    return request.get('/api/flows/categories');
  },
};

export default flowService;
