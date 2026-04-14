import { useQuery } from '@tanstack/react-query';
import { useState, useCallback } from 'react';
import type { Dayjs } from 'dayjs';
import { generatePaginatedLogs } from '@/utils/mock-data';

export interface LogListParams {
  user_name?: string;
  module?: string;
  operation_type?: string;
  start_date?: string;
  end_date?: string;
  page?: number;
  size?: number;
}

export interface LogItem {
  id: string;
  user_id: string;
  user_name: string;
  module: string;
  operation_type: string;
  operation_desc: string;
  system_response: string;
  operation_time: number;
}

export interface LogListResponse {
  items: LogItem[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

export const useFetchLogList = () => {
  const [searchString, setSearchString] = useState('');
  const [filters, setFilters] = useState<{
    module: string;
    operation_type: string;
    dateRange: [Dayjs, Dayjs] | null;
  }>({
    module: 'allModules',
    operation_type: 'allTypes',
    dateRange: null,
  });

  const [pagination, setPagination] = useState({
    page: 1,
    size: 10,
  });

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchString(e.target.value);
  }, []);

  const {
    data,
    isFetching: loading,
    refetch,
  } = useQuery<LogListResponse>({
    queryKey: [
      'fetchLogList',
      searchString,
      filters.module,
      filters.operation_type,
      filters.dateRange,
      pagination.page,
      pagination.size,
    ],
    queryFn: async () => {
      // 使用 Mock 数据进行开发测试
      const mockData = generatePaginatedLogs(pagination.page, pagination.size);

      // 模拟 API 延迟
      await new Promise(resolve => setTimeout(resolve, 500));

      return {
        items: mockData.data.map((log, index) => ({
          id: log.id,
          user_id: `user_${index + 1}`,
          user_name: log.operator,
          module: log.module,
          operation_type: log.operation_type,
          operation_desc: log.details || '操作成功',
          system_response: log.status,
          operation_time: new Date(log.operation_time).getTime(),
        })) as LogItem[],
        total: mockData.total,
        page: pagination.page,
        size: pagination.size,
        pages: Math.ceil(mockData.total / pagination.size),
      };
    },
    enabled: true, // 初始加载
    refetchOnWindowFocus: false,
  });

  // 处理模块选择变化
  const handleModuleChange = useCallback((value: string) => {
    setFilters((prev) => ({
      ...prev,
      module: value,
      operation_type: 'allTypes',
    }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  // 处理操作类型选择变化
  const handleOperationTypeChange = useCallback((value: string) => {
    setFilters((prev) => ({ ...prev, operation_type: value }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  // 处理日期范围变化
  const handleDateRangeChange = useCallback((dates: any) => {
    setFilters((prev) => ({ ...prev, dateRange: dates }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  // 处理分页变化
  const handlePageChange = useCallback((page: number, pageSize?: number) => {
    setPagination((prev) => ({
      ...prev,
      page,
      size: pageSize ?? prev.size,
    }));
  }, []);

  // 重置过滤器
  const resetFilters = useCallback(() => {
    setFilters({
      module: 'allModules',
      operation_type: 'allTypes',
      dateRange: null,
    });
    setPagination({ page: 1, size: 10 });
    setSearchString('');
  }, []);

  return {
    data,
    loading,
    refetch,
    searchString,
    handleInputChange,
    filters,
    pagination,
    handleModuleChange,
    handleOperationTypeChange,
    handleDateRangeChange,
    handlePageChange,
    resetFilters,
  };
};
