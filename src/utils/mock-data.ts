// 模拟数据生成工具

interface OperationLog {
  id: string;
  operator: string;
  module: string;
  operation_type: string;
  operation_time: string;
  status: 'success' | 'failed' | 'pending';
  ip: string;
  details?: string;
}

// 模块列表
const MODULES = [
  '系统登录',
  '用户中心',
  '仪表盘',
  'AI模型开发',
  '虚拟筛选',
  '任务管理',
  '数据管理',
  '智能问答',
  'AI智能代理',
  '知识库管理',
  '组织用户',
  '操作日志',
];

// 操作类型
const OPERATION_TYPES = [
  '查看',
  '创建',
  '编辑',
  '删除',
  '导出',
  '导入',
  '更新',
  '搜索',
  '上传',
  '下载',
];

// 状态列表
const STATUSES: Array<'success' | 'failed' | 'pending'> = ['success', 'failed', 'pending'];

// 生成随机IP地址
const generateRandomIP = (): string => {
  return Array.from({ length: 4 }, () =>
    Math.floor(Math.random() * 256)
  ).join('.');
};

// 生成随机时间（最近30天内）
const generateRandomTime = (): string => {
  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const randomTime = new Date(
    thirtyDaysAgo.getTime() + Math.random() * (now.getTime() - thirtyDaysAgo.getTime())
  );
  return randomTime.toISOString();
};

// 生成随机操作日志
const generateRandomLog = (id: string): OperationLog => {
  const module = MODULES[Math.floor(Math.random() * MODULES.length)];
  const operationType = OPERATION_TYPES[Math.floor(Math.random() * OPERATION_TYPES.length)];
  const status = STATUSES[Math.floor(Math.random() * STATUSES.length)];

  const operators = [
    'admin',
    'user1',
    'user2',
    'manager',
    'developer',
    'tester',
  ];

  return {
    id,
    operator: operators[Math.floor(Math.random() * operators.length)],
    module,
    operation_type: `${operationType}${module}`,
    operation_time: generateRandomTime(),
    status,
    ip: generateRandomIP(),
    details: status === 'failed' ? '操作失败：权限不足或参数错误' : undefined,
  };
};

// 生成批量日志数据
export const generateMockLogs = (count: number = 100): OperationLog[] => {
  return Array.from({ length: count }, (_, index) =>
    generateRandomLog(`${index + 1}`)
  ).sort((a, b) => {
    // 按时间倒序排序
    return new Date(b.operation_time).getTime() - new Date(a.operation_time).getTime();
  });
};

// 生成分页日志数据
export const generatePaginatedLogs = (
  page: number = 1,
  pageSize: number = 10
): { data: OperationLog[]; total: number } => {
  const allLogs = generateMockLogs(100); // 生成100条总数据
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const data = allLogs.slice(start, end);

  return {
    data,
    total: allLogs.length,
  };
};

// 导出生成的日志数据
export const mockLogs = generateMockLogs(50);

export default {
  generateMockLogs,
  generatePaginatedLogs,
  mockLogs,
};