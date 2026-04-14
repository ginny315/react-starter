import request from '@/utils/request';

// Chat types
export interface Dialog {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  language?: string;
  created_at: string;
  updated_at: string;
}

export interface Conversation {
  id: string;
  name: string;
  dialog_id: string;
  message_count: number;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  conversation_id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  reference?: any;
  created_at: string;
}

export interface CreateDialogParams {
  name: string;
  description?: string;
  icon?: string;
  language?: string;
}

export interface UpdateDialogParams {
  id: string;
  name?: string;
  description?: string;
  icon?: string;
  language?: string;
}

export interface CreateConversationParams {
  dialog_id: string;
  name: string;
}

export interface SendMessageParams {
  conversation_id: string;
  message: string;
  stream?: boolean;
}

// Chat API endpoints
export const chatService = {
  // Dialog management
  listDialogs: async (params?: {
    page?: number;
    page_size?: number;
    keyword?: string;
  }): Promise<{ data: Dialog[]; total: number }> => {
    return request.get('/api/chat/dialogs', { params });
  },

  getDialog: async (id: string): Promise<Dialog> => {
    return request.get(`/api/chat/dialogs/${id}`);
  },

  createDialog: async (data: CreateDialogParams): Promise<Dialog> => {
    return request.post('/api/chat/dialogs', data);
  },

  updateDialog: async ({ id, ...data }: UpdateDialogParams): Promise<Dialog> => {
    return request.put(`/api/chat/dialogs/${id}`, data);
  },

  deleteDialog: async (ids: string[]): Promise<void> => {
    return request.delete('/api/chat/dialogs', { data: { ids } });
  },

  // Conversation management
  listConversations: async (
    dialogId: string,
    params?: { page?: number; page_size?: number; keyword?: string }
  ): Promise<{ data: Conversation[]; total: number }> => {
    return request.get(`/api/chat/dialogs/${dialogId}/conversations`, { params });
  },

  getConversation: async (conversationId: string): Promise<Conversation> => {
    return request.get(`/api/chat/conversations/${conversationId}`);
  },

  createConversation: async (data: CreateConversationParams): Promise<Conversation> => {
    return request.post('/api/chat/conversations', data);
  },

  deleteConversation: async (ids: string[]): Promise<void> => {
    return request.delete('/api/chat/conversations', { data: { ids } });
  },

  renameConversation: async (
    conversationId: string,
    name: string
  ): Promise<Conversation> => {
    return request.put(`/api/chat/conversations/${conversationId}`, { name });
  },

  // Message management
  listMessages: async (
    conversationId: string,
    params?: { page?: number; page_size?: number }
  ): Promise<{ data: Message[]; total: number }> => {
    return request.get(`/api/chat/conversations/${conversationId}/messages`, { params });
  },

  sendMessage: async ({
    conversation_id,
    message,
    stream = false,
  }: SendMessageParams): Promise<any> => {
    return request.post(
      `/api/chat/conversations/${conversation_id}/messages`,
      { message, stream },
      { stream }
    );
  },

  // Stream message with Server-Sent Events
  streamMessage: async (
    conversationId: string,
    message: string,
    onMessage: (data: any) => void,
    onError?: (error: Error) => void,
    onComplete?: () => void
  ): Promise<() => void> => {
    const token = localStorage.getItem('token');
    const eventSource = new EventSource(
      `/api/chat/conversations/${conversationId}/stream?message=${encodeURIComponent(
        message
      )}&token=${token}`
    );

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onMessage(data);
      } catch (error) {
        console.error('Failed to parse SSE data:', error);
      }
    };

    eventSource.onerror = (error) => {
      onError?.(new Error('Stream connection error'));
      eventSource.close();
      onComplete?.();
    };

    eventSource.addEventListener('complete', () => {
      eventSource.close();
      onComplete?.();
    });

    // Return cleanup function
    return () => {
      eventSource.close();
    };
  },

  // Chat completion (alternative API)
  completion: async (params: {
    dialog_id?: string;
    conversation_id?: string;
    messages: Array<{ role: string; content: string }>;
    stream?: boolean;
  }): Promise<any> => {
    return request.post('/api/chat/completion', params);
  },
};

export default chatService;
