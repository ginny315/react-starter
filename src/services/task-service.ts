import request from '@/utils/request';

// Task types
export interface Task {
  id: string;
  name: string;
  description?: string;
  type: 'prediction' | 'screening' | 'analysis' | 'training';
  status: 'pending' | 'running' | 'success' | 'error' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  progress: number;
  result?: any;
  error?: string;
  created_at: string;
  updated_at: string;
  started_at?: string;
  completed_at?: string;
}

export interface CreateTaskParams {
  name: string;
  description?: string;
  type: 'prediction' | 'screening' | 'analysis' | 'training';
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  config?: any;
}

export interface UpdateTaskParams {
  id: string;
  name?: string;
  description?: string;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  config?: any;
}

export interface TaskListResponse {
  data: Task[];
  total: number;
}

// Task API endpoints
export const taskService = {
  // Get task list
  list: async (params?: {
    page?: number;
    page_size?: number;
    keyword?: string;
    status?: string;
    type?: string;
  }): Promise<TaskListResponse> => {
    return request.get('/api/tasks', { params });
  },

  // Get task detail
  get: async (id: string): Promise<Task> => {
    return request.get(`/api/tasks/${id}`);
  },

  // Create task
  create: async (data: CreateTaskParams): Promise<Task> => {
    return request.post('/api/tasks', data);
  },

  // Update task
  update: async ({ id, ...data }: UpdateTaskParams): Promise<Task> => {
    return request.put(`/api/tasks/${id}`, data);
  },

  // Delete task
  delete: async (ids: string[]): Promise<void> => {
    return request.delete('/api/tasks', { data: { ids } });
  },

  // Start task
  start: async (id: string): Promise<Task> => {
    return request.post(`/api/tasks/${id}/start`);
  },

  // Stop task
  stop: async (id: string): Promise<Task> => {
    return request.post(`/api/tasks/${id}/stop`);
  },

  // Cancel task
  cancel: async (id: string): Promise<Task> => {
    return request.post(`/api/tasks/${id}/cancel`);
  },

  // Retry task
  retry: async (id: string): Promise<Task> => {
    return request.post(`/api/tasks/${id}/retry`);
  },

  // Get task logs
  getLogs: async (id: string): Promise<any> => {
    return request.get(`/api/tasks/${id}/logs`);
  },

  // Download task result
  downloadResult: async (id: string): Promise<Blob> => {
    return request.get(`/api/tasks/${id}/result`, {
      responseType: 'blob',
    });
  },

  // Batch create tasks
  batchCreate: async (tasks: CreateTaskParams[]): Promise<Task[]> => {
    return request.post('/api/tasks/batch', { tasks });
  },

  // Batch delete tasks
  batchDelete: async (ids: string[]): Promise<void> => {
    return request.delete('/api/tasks/batch', { data: { ids } });
  },

  // Get task statistics
  getStatistics: async (): Promise<{
    total: number;
    pending: number;
    running: number;
    success: number;
    error: number;
  }> => {
    return request.get('/api/tasks/statistics');
  },
};

export default taskService;
