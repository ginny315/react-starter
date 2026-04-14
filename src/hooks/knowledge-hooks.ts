import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import knowledgeService from '@/services/knowledge-service';
import type { CreateKnowledgeParams } from '@/services/knowledge-service';

// Get knowledge base list
export function useFetchKnowledgeList(params?: {
  page?: number;
  page_size?: number;
  keyword?: string;
}) {
  return useQuery({
    queryKey: ['knowledge', 'list', params],
    queryFn: () => knowledgeService.list(params),
  });
}

// Get knowledge base detail
export function useFetchKnowledge(id: string) {
  return useQuery({
    queryKey: ['knowledge', id],
    queryFn: () => knowledgeService.get(id),
    enabled: !!id,
  });
}

// Create knowledge base
export function useCreateKnowledge() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateKnowledgeParams) => knowledgeService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['knowledge'] });
      message.success('知识库创建成功');
    },
    onError: (error: any) => {
      message.error(error.message || '知识库创建失败');
    },
  });
}

// Update knowledge base
export function useUpdateKnowledge() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateKnowledgeParams & { id: string }) =>
      knowledgeService.update(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['knowledge'] });
      message.success('知识库更新成功');
    },
    onError: (error: any) => {
      message.error(error.message || '知识库更新失败');
    },
  });
}

// Delete knowledge base
export function useDeleteKnowledge() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (ids: string[]) => knowledgeService.delete(ids),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['knowledge'] });
      message.success('知识库删除成功');
    },
    onError: (error: any) => {
      message.error(error.message || '知识库删除失败');
    },
  });
}

// Get knowledge base documents
export function useFetchKnowledgeDocuments(knowledgeId: string, params?: any) {
  return useQuery({
    queryKey: ['knowledge', knowledgeId, 'documents', params],
    queryFn: () => knowledgeService.getDocuments(knowledgeId, params),
    enabled: !!knowledgeId,
  });
}

// Upload document to knowledge base
export function useUploadDocument(knowledgeId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (file: File) => knowledgeService.uploadDocument(knowledgeId, file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['knowledge', knowledgeId, 'documents'] });
      message.success('文档上传成功');
    },
    onError: (error: any) => {
      message.error(error.message || '文档上传失败');
    },
  });
}

// Delete document
export function useDeleteDocument(knowledgeId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (documentId: string) =>
      knowledgeService.deleteDocument(knowledgeId, documentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['knowledge', knowledgeId, 'documents'] });
      message.success('文档删除成功');
    },
    onError: (error: any) => {
      message.error(error.message || '文档删除失败');
    },
  });
}

// Chunk document
export function useChunkDocument(knowledgeId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (documentId: string) =>
      knowledgeService.chunkDocument(knowledgeId, documentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['knowledge', knowledgeId, 'chunks'] });
      message.success('文档分块成功');
    },
    onError: (error: any) => {
      message.error(error.message || '文档分块失败');
    },
  });
}

// Test knowledge base
export function useTestKnowledge(knowledgeId: string) {
  return useMutation({
    mutationFn: (query: string) => knowledgeService.test(knowledgeId, query),
    onError: (error: any) => {
      message.error(error.message || '测试失败');
    },
  });
}

// Get knowledge base chunks
export function useFetchKnowledgeChunks(knowledgeId: string, params?: any) {
  return useQuery({
    queryKey: ['knowledge', knowledgeId, 'chunks', params],
    queryFn: () => knowledgeService.getChunks(knowledgeId, params),
    enabled: !!knowledgeId,
  });
}

// Reconstruct knowledge base
export function useReconstructKnowledge(knowledgeId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => knowledgeService.reconstruct(knowledgeId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['knowledge', knowledgeId] });
      message.success('知识库重建成功');
    },
    onError: (error: any) => {
      message.error(error.message || '知识库重建失败');
    },
  });
}

export default {
  useFetchKnowledgeList,
  useFetchKnowledge,
  useCreateKnowledge,
  useUpdateKnowledge,
  useDeleteKnowledge,
  useFetchKnowledgeDocuments,
  useUploadDocument,
  useDeleteDocument,
  useChunkDocument,
  useTestKnowledge,
  useFetchKnowledgeChunks,
  useReconstructKnowledge,
};
