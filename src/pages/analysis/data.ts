import { Activity, AlertTriangle, CheckCircle, Cpu, HardDrive, MemoryStick } from 'lucide-react';

// 任务预测统计数据
export const taskStats = [
  {
    title: '任务完成',
    value: '1,234',
    change: '+20.1%',
    changeType: 'increase' as const,
    description: '较上月增长',
    icon: CheckCircle,
    color: '#16A34A', // 莫兰迪绿色
    bgColor: '#DCFCE7', // 背景色
  },
  {
    title: '任务运行中',
    value: '56',
    description: '当前有 56 个任务正在运行',
    icon: Activity,
    color: '#3B82F6', // 莫兰迪蓝色
    bgColor: '#DBEAFE', // 背景色
  },
  {
    title: '任务中断',
    value: '12',
    description: '最近 24 小时内',
    icon: AlertTriangle,
    color: '#DC2626', // 莫兰迪红色
    bgColor: '#FEE2E2', // 背景色
  },
];

// 资源利用率数据
export const resourceData = [
  {
    name: 'CPU算力',
    value: 65,
    description: '65% 已用',
    icon: Cpu,
    color: '#3B82F6',
  },
  {
    name: '内存使用',
    value: 45,
    description: '45% 已用',
    icon: MemoryStick,
    color: '#8B5CF6',
  },
  {
    name: '存储空间',
    value: 60,
    description: '60% 已用',
    icon: HardDrive,
    color: '#10B981',
  },
];

// 任务列表数据
export const taskList = [
  {
    name: '分子结构优化-001',
    status: 'success' as const,
    statusColor: 'bg-green-500',
  },
  {
    name: '材料性能预测-A4',
    status: 'processing' as const,
    statusColor: 'bg-blue-500',
  },
  {
    name: '高通量筛选-Batch3',
    status: 'warning' as const,
    statusColor: 'bg-orange-500',
  },
];

// 趋势图数据
export const chartData = [
  { xAxis: '1月', yAxis: 120 },
  { xAxis: '2月', yAxis: 180 },
  { xAxis: '3月', yAxis: 150 },
  { xAxis: '4月', yAxis: 220 },
  { xAxis: '5月', yAxis: 280 },
  { xAxis: '6月', yAxis: 320 },
];

// 柱状图数据
export const barChartData = [
  { name: 'CPU', 完成: 85, 运行中: 15, 中断: 5 },
  { name: 'GPU', 完成: 92, 运行中: 8, 中断: 2 },
  { name: '内存', 完成: 78, 运行中: 22, 中断: 3 },
  { name: '存储', 完成: 95, 运行中: 5, 中断: 1 },
];

// 数据类型定义
export interface TaskStat {
  title: string;
  value: string;
  change?: string;
  changeType?: 'increase' | 'decrease';
  description: string;
  icon: any;
  color: string; // 实际颜色值（用于内联样式）
  bgColor: string; // 背景颜色值
}

export interface ResourceData {
  name: string;
  value: number;
  description: string;
  icon: any;
  color: string;
}

export interface TaskItem {
  name: string;
  status: string;
  statusColor: string;
}

export interface ChartDataPoint {
  xAxis: string;
  yAxis: number;
}

export interface BarChartDataPoint {
  name: string;
  完成: number;
  运行中: number;
  中断: number;
}

// 性能数据散点图数据
export const performanceScatterData = [
  { cpu: 25, memory: 30, responseTime: 120, taskType: '分子动力学' },
  { cpu: 45, memory: 60, responseTime: 180, taskType: '量子计算' },
  { cpu: 35, memory: 40, responseTime: 150, taskType: '材料筛选' },
  { cpu: 60, memory: 80, responseTime: 220, taskType: '深度学习' },
  { cpu: 20, memory: 25, responseTime: 100, taskType: '数据分析' },
  { cpu: 50, memory: 70, responseTime: 200, taskType: '图像处理' },
  { cpu: 40, memory: 55, responseTime: 160, taskType: '自然语言处理' },
  { cpu: 70, memory: 90, responseTime: 250, taskType: '大规模模拟' },
  { cpu: 30, memory: 35, responseTime: 130, taskType: '结构优化' },
  { cpu: 55, memory: 75, responseTime: 210, taskType: '预测模型' },
  { cpu: 15, memory: 20, responseTime: 90, taskType: '简单计算' },
  { cpu: 65, memory: 85, responseTime: 230, taskType: '复杂建模' },
];

export interface PerformanceDataPoint {
  cpu: number;
  memory: number;
  responseTime: number;
  taskType: string;
}

// 饼图数据 - 任务类型分布
export const pieChartData = [
  {
    name: '分子动力学',
    value: 25,
    color: '#8884d8',
    percentage: '25%',
  },
  {
    name: '量子计算',
    value: 20,
    color: '#82ca9d',
    percentage: '20%',
  },
  {
    name: '材料筛选',
    value: 18,
    color: '#ffc658',
    percentage: '18%',
  },
  {
    name: '深度学习',
    value: 15,
    color: '#ff7300',
    percentage: '15%',
  },
  {
    name: '数据分析',
    value: 12,
    color: '#8dd1e1',
    percentage: '12%',
  },
  {
    name: '其他',
    value: 10,
    color: '#d084d0',
    percentage: '10%',
  },
];

export interface PieChartDataPoint {
  name: string;
  value: number;
  color: string;
  percentage: string;
}
