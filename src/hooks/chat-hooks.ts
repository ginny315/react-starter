import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import chatService from '@/services/chat-service';
import type {
  CreateDialogParams,
  UpdateDialogParams,
} from '@/services/chat-service';

// Get dialog list
export function useFetchDialogList(params?: {
  page?: number;
  page_size?: number;
  keyword?: string;
}) {
  return useQuery({
    queryKey: ['chat', 'dialogs', params],
    queryFn: () => chatService.listDialogs(params),
  });
}

// Get dialog detail
export function useFetchDialog(id: string) {
  return useQuery({
    queryKey: ['chat', 'dialog', id],
    queryFn: () => chatService.getDialog(id),
    enabled: !!id,
  });
}

// Create dialog
export function useCreateDialog() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateDialogParams) => chatService.createDialog(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chat', 'dialogs'] });
      message.success('对话创建成功');
    },
    onError: (error: any) => {
      message.error(error.message || '对话创建失败');
    },
  });
}

// Update dialog
export function useUpdateDialog() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateDialogParams) => chatService.updateDialog(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chat', 'dialogs'] });
      message.success('对话更新成功');
    },
    onError: (error: any) => {
      message.error(error.message || '对话更新失败');
    },
  });
}

// Delete dialog
export function useDeleteDialog() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (ids: string[]) => chatService.deleteDialog(ids),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chat', 'dialogs'] });
      message.success('对话删除成功');
    },
    onError: (error: any) => {
      message.error(error.message || '对话删除失败');
    },
  });
}

// Get conversation list
export function useFetchConversationList(dialogId: string, params?: any) {
  return useQuery({
    queryKey: ['chat', 'dialog', dialogId, 'conversations', params],
    queryFn: () => chatService.listConversations(dialogId, params),
    enabled: !!dialogId,
  });
}

// Get conversation detail
export function useFetchConversation(conversationId: string) {
  return useQuery({
    queryKey: ['chat', 'conversation', conversationId],
    queryFn: () => chatService.getConversation(conversationId),
    enabled: !!conversationId,
  });
}

// Create conversation
export function useCreateConversation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { dialog_id: string; name: string }) =>
      chatService.createConversation(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['chat', 'dialog', variables.dialog_id, 'conversations'],
      });
      message.success('会话创建成功');
    },
    onError: (error: any) => {
      message.error(error.message || '会话创建失败');
    },
  });
}

// Delete conversation
export function useDeleteConversation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (ids: string[]) => chatService.deleteConversation(ids),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chat'] });
      message.success('会话删除成功');
    },
    onError: (error: any) => {
      message.error(error.message || '会话删除失败');
    },
  });
}

// Rename conversation
export function useRenameConversation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { conversationId: string; name: string }) =>
      chatService.renameConversation(data.conversationId, data.name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chat'] });
      message.success('会话重命名成功');
    },
    onError: (error: any) => {
      message.error(error.message || '会话重命名失败');
    },
  });
}

// Get message list
export function useFetchMessageList(conversationId: string, params?: any) {
  return useQuery({
    queryKey: ['chat', 'conversation', conversationId, 'messages', params],
    queryFn: () => chatService.listMessages(conversationId, params),
    enabled: !!conversationId,
  });
}

// Send message
export function useSendMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { conversation_id: string; message: string }) =>
      chatService.sendMessage(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['chat', 'conversation', variables.conversation_id, 'messages'],
      });
    },
    onError: (error: any) => {
      message.error(error.message || '发送消息失败');
    },
  });
}

// Stream message
export function useStreamMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      conversationId: string;
      message: string;
      onMessage: (data: any) => void;
      onError?: (error: Error) => void;
      onComplete?: () => void;
    }) => {
      const cleanup = await chatService.streamMessage(
        data.conversationId,
        data.message,
        data.onMessage,
        data.onError,
        () => {
          data.onComplete?.();
          queryClient.invalidateQueries({
            queryKey: ['chat', 'conversation', data.conversationId, 'messages'],
          });
        }
      );
      return cleanup;
    },
  });
}

export default {
  useFetchDialogList,
  useFetchDialog,
  useCreateDialog,
  useUpdateDialog,
  useDeleteDialog,
  useFetchConversationList,
  useFetchConversation,
  useCreateConversation,
  useDeleteConversation,
  useRenameConversation,
  useFetchMessageList,
  useSendMessage,
  useStreamMessage,
};
