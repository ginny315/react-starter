import { formatDate } from '@/utils/date';
import { exportLogToCSV } from '@/utils/file-util';
import {
  ExportOutlined,
  ReloadOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import {
  Button,
  DatePicker,
  Flex,
  Input,
  Pagination,
  Select,
  Table,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import { useFetchLogList } from '@/hooks/useFetchLogList';
import { useMemo } from 'react';
import './LogPage.less';

const { RangePicker } = DatePicker;
const { Title } = Typography;

// 模块颜色映射
const MODULE_COLOR_MAP: { [key: string]: string } = {
  系统登录: 'green',
  用户中心: 'blue',
  仪表盘: 'purple',
  AI模型开发: 'cyan',
  虚拟筛选: 'orange',
  任务管理: 'red',
  数据管理: 'geekblue',
  智能问答: 'lime',
  AI智能代理: 'magenta',
  知识库管理: 'gold',
  组织用户: 'volcano',
  操作日志: 'indigo',
};

// 国际化翻译函数
const t = (key: string) => {
  const translations: { [key: string]: string } = {
    title: '操作日志',
    operator: '操作人',
    functionModule: '功能模块',
    operationType: '操作类型',
    operationDescription: '操作描述',
    systemResponse: '系统响应',
    operationTime: '操作时间',
    allModules: '全部模块',
    allTypes: '全部类型',
    systemLogin: '系统登录',
    userCenter: '用户中心',
    dashboard: '仪表盘',
    aiModelDevelopment: 'AI模型开发',
    virtualScreening: '虚拟筛选',
    taskManagement: '任务管理',
    dataManagement: '数据管理',
    intelligentQA: '智能问答',
    aiIntelligentAgent: 'AI智能代理',
    knowledgeBaseManagement: '知识库管理',
    organizationalUser: '组织用户',
    operationLog: '操作日志',
    login: '登录',
    logout: '登出',
    forgotPassword: '忘记密码',
    modifyPersonalInfo: '修改个人信息',
    view: '查看',
    delete: '删除',
    createDataset: '创建数据集',
    editDataset: '编辑数据集',
    datasetVersionManagement: '数据集版本管理',
    permissionManagement: '权限管理',
    dataUpdate: '数据更新',
    dataDelete: '数据删除',
    datasetDelete: '数据集删除',
    askQuestion: '提问',
    intelligentAgentDialogue: '智能代理对话',
    createKnowledgeBase: '创建知识库',
    editKnowledgeBase: '编辑知识库',
    knowledgeBaseDelete: '知识库删除',
    addDepartment: '添加部门',
    editDepartment: '编辑部门',
    deleteDepartment: '删除部门',
    addUser: '添加用户',
    editUser: '编辑用户',
    deleteUser: '删除用户',
    importUsers: '导入用户',
    batchDelete: '批量删除',
    batchTransfer: '批量转移',
    userTransfer: '用户转移',
    viewOperationLog: '查看操作日志',
    exportOperationLog: '导出操作日志',
    operatorPlaceholder: '请输入操作人',
    datePlaceholder: '选择日期',
    reset: '重置',
    export: '导出',
    displayInfo: '显示 {count}-{total} 条，共 {total} 条',
  };
  return translations[key] || key;
};

const LogPage: React.FC = () => {
  const {
    data,
    loading,
    searchString,
    handleInputChange,
    filters,
    pagination,
    handleModuleChange,
    handleOperationTypeChange,
    handleDateRangeChange,
    handlePageChange,
    resetFilters,
  } = useFetchLogList();

  // 模块选项
  const moduleOptions = useMemo(() => [
    { value: 'allModules', label: t('allModules') },
    { value: '系统登录', label: t('systemLogin') },
    { value: '用户中心', label: t('userCenter') },
    { value: '仪表盘', label: t('dashboard') },
    { value: 'AI模型开发', label: t('aiModelDevelopment') },
    { value: '虚拟筛选', label: t('virtualScreening') },
    { value: '任务管理', label: t('taskManagement') },
    { value: '数据管理', label: t('dataManagement') },
    { value: '智能问答', label: t('intelligentQA') },
    { value: 'AI智能代理', label: t('aiIntelligentAgent') },
    { value: '知识库管理', label: t('knowledgeBaseManagement') },
    { value: '组织用户', label: t('organizationalUser') },
    { value: '操作日志', label: t('operationLog') },
  ], []);

  // 模块类型映射
  const moduleTypeMap: {
    [key: string]: Array<{ value: string; label: string }>;
  } = {
    系统登录: [
      { value: '登录', label: t('login') },
      { value: '登出', label: t('logout') },
      { value: '忘记密码', label: t('forgotPassword') },
    ],
    用户中心: [{ value: '修改个人信息', label: t('modifyPersonalInfo') }],
    仪表盘: [{ value: '查看', label: t('view') }],
    AI模型开发: [{ value: '提交基础材料', label: '提交基础材料' }],
    虚拟筛选: [{ value: '虚拟筛选', label: t('virtualScreening') }],
    任务管理: [
      { value: '查看', label: t('view') },
      { value: '删除', label: t('delete') },
    ],
    数据管理: [
      { value: '创建数据集', label: t('createDataset') },
      { value: '编辑数据集', label: t('editDataset') },
      { value: '数据集版本管理', label: t('datasetVersionManagement') },
      { value: '权限管理', label: t('permissionManagement') },
      { value: '数据更新', label: t('dataUpdate') },
      { value: '数据删除', label: t('dataDelete') },
      { value: '数据集删除', label: t('datasetDelete') },
    ],
    智能问答: [{ value: '提问', label: t('askQuestion') }],
    AI智能代理: [{ value: '智能代理对话', label: t('intelligentAgentDialogue') }],
    知识库管理: [
      { value: '创建知识库', label: t('createKnowledgeBase') },
      { value: '编辑知识库', label: t('editKnowledgeBase') },
      { value: '权限管理', label: t('permissionManagement') },
      { value: '数据更新', label: t('dataUpdate') },
      { value: '数据删除', label: t('dataDelete') },
      { value: '知识库删除', label: t('knowledgeBaseDelete') },
    ],
    组织用户: [
      { value: '添加部门', label: t('addDepartment') },
      { value: '编辑部门', label: t('editDepartment') },
      { value: '删除部门', label: t('deleteDepartment') },
      { value: '添加用户', label: t('addUser') },
      { value: '编辑用户', label: t('editUser') },
      { value: '删除用户', label: t('deleteUser') },
      { value: '导入用户', label: t('importUsers') },
      { value: '批量删除', label: t('batchDelete') },
      { value: '批量转移', label: t('batchTransfer') },
      { value: '用户转移', label: t('userTransfer') },
    ],
    操作日志: [
      { value: '查看操作日志', label: t('viewOperationLog') },
      { value: '导出操作日志', label: t('exportOperationLog') },
    ],
  };

  // 获取当前选中模块对应的类型选项
  const getTypeOptions = () => {
    if (filters.module === 'allModules') {
      return [{ value: 'allTypes', label: t('allTypes') }];
    }
    return [
      { value: 'allTypes', label: t('allTypes') },
      ...(moduleTypeMap[filters.module] || []),
    ];
  };

  // 模块名称映射
  const moduleNameMap: { [key: string]: string } = {
    系统登录: t('systemLogin'),
    用户中心: t('userCenter'),
    仪表盘: t('dashboard'),
    AI模型开发: t('aiModelDevelopment'),
    虚拟筛选: t('virtualScreening'),
    任务管理: t('taskManagement'),
    数据管理: t('dataManagement'),
    智能问答: t('intelligentQA'),
    AI智能代理: t('aiIntelligentAgent'),
    知识库管理: t('knowledgeBaseManagement'),
    组织用户: t('organizationalUser'),
    操作日志: t('operationLog'),
  };

  // 使用API返回的数据
  const dataSource = data?.items || [];

  // 转换数据格式以匹配导出函数期望的字段名
  const convertDataForExport = (items: any[]) => {
    return items.map((item) => ({
      operator: item.user_name,
      module: moduleNameMap[item.module] || item.module,
      type: item.operation_type,
      description: item.operation_desc,
      response: item.system_response,
      time: formatDate(item.operation_time),
    }));
  };

  const columns = [
    {
      title: t('operator'),
      dataIndex: 'user_name',
      key: 'user_name',
      width: 120,
    },
    {
      title: t('functionModule'),
      dataIndex: 'module',
      key: 'module',
      width: 150,
      render: (module: string) => moduleNameMap[module] || module,
    },
    {
      title: t('operationType'),
      dataIndex: 'operation_type',
      key: 'operation_type',
      width: 120,
      render: (operationType: string, record: any) => {
        const color = MODULE_COLOR_MAP[record.module] || 'default';
        return <Tag color={color}>{operationType}</Tag>;
      },
    },
    {
      title: t('operationDescription'),
      dataIndex: 'operation_desc',
      key: 'operation_desc',
      width: 300,
      render: (description: string) => {
        const displayText =
          description.length > 15
            ? `${description.substring(0, 15)}...`
            : description;
        return (
          <Tooltip title={description} placement="topLeft">
            <div
              style={{
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                maxWidth: '100%',
              }}
            >
              {displayText}
            </div>
          </Tooltip>
        );
      },
    },
    {
      title: t('systemResponse'),
      dataIndex: 'system_response',
      key: 'system_response',
      width: 100,
      render: (response: string) => (
        <span style={{ color: response === '成功' ? '#52c41a' : '#ff4d4f' }}>
          {response}
        </span>
      ),
    },
    {
      title: t('operationTime'),
      dataIndex: 'operation_time',
      key: 'operation_time',
      width: 180,
      render: (timestamp: number) => formatDate(timestamp),
    },
  ];

  return (
    <Flex vertical flex={1} gap="middle">
      <div>
        <Title level={2} style={{
          margin: 0,
          color: '#273c2c'
        }}>
          {t('title')}
        </Title>
      </div>

      <Flex vertical gap="middle">
        {/* 搜索过滤区域 */}
        <div
          style={{
            background: '#ffe2fe',
            padding: '16px',
            borderRadius: '8px',
            border: '1px solid #d3c1d2',
          }}
        >
          <Flex gap="middle" wrap="wrap">
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ marginBottom: 8, color: '#273c2c' }}>{t('operator')}</div>
              <Input
                placeholder={t('operatorPlaceholder')}
                prefix={<SearchOutlined />}
                value={searchString}
                onChange={handleInputChange}
                style={{
                  backgroundColor: '#ffe2fe',
                  borderColor: '#d3c1d2',
                }}
              />
            </div>
            <div style={{ width: 150 }}>
              <div style={{ marginBottom: 8, color: '#273c2c' }}>{t('functionModule')}</div>
              <Select
                value={filters.module}
                onChange={handleModuleChange}
                options={moduleOptions}
                style={{ width: '100%' }}
                className="custom-select"
              />
            </div>
            <div style={{ width: 150 }}>
              <div style={{ marginBottom: 8, color: '#273c2c' }}>{t('operationType')}</div>
              <Select
                value={filters.operation_type}
                onChange={handleOperationTypeChange}
                options={getTypeOptions()}
                style={{ width: '100%' }}
                className="custom-select"
              />
            </div>
            <div style={{ width: 280 }}>
              <div style={{ marginBottom: 8, color: '#273c2c' }}>{t('operationTime')}</div>
              <RangePicker
                placeholder={[t('datePlaceholder'), t('datePlaceholder')]}
                value={filters.dateRange}
                onChange={handleDateRangeChange}
                style={{ width: '100%' }}
                className="custom-date-picker"
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end' }}>
              <Button
                icon={<ReloadOutlined />}
                onClick={resetFilters}
                style={{
                  backgroundColor: '#273c2c',
                  borderColor: '#273c2c',
                }}
              >
                {t('reset')}
              </Button>
            </div>
          </Flex>
        </div>

        {/* 导出按钮 */}
        <div style={{ textAlign: 'right' }}>
          <Button
            type="primary"
            icon={<ExportOutlined />}
            style={{
              backgroundColor: '#273c2c',
              borderColor: '#273c2c',
            }}
            onClick={() => exportLogToCSV(convertDataForExport(dataSource))}
          >
            {t('export')}
          </Button>
        </div>

        {/* 数据表格 */}
        <div
          style={{
            background: '#ffe2fe',
            borderRadius: '8px',
            overflow: 'hidden',
            border: '1px solid #d3c1d2',
          }}
        >
          <Table
            columns={columns}
            dataSource={dataSource}
            pagination={false}
            size="middle"
            loading={loading}
            rowKey="id"
            scroll={{ x: 1000 }}
          />
        </div>

        {/* 分页控件 */}
        <div style={{ textAlign: 'right' }}>
          <Pagination
            current={pagination.page}
            total={data?.total || 0}
            pageSize={pagination.size}
            showSizeChanger
            showQuickJumper={false}
            showTotal={(total, range) =>
              `显示 ${range[0]}-${range[1]} 条，共 ${total} 条`
            }
            onChange={handlePageChange}
            onShowSizeChange={handlePageChange}
          />
        </div>
      </Flex>
    </Flex>
  );
};

export default LogPage;
