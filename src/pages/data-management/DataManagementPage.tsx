import { useState, useEffect } from 'react';
import {
  Table,
  Button,
  Input,
  Select,
  Tag,
  Space,
  Card,
  Modal,
  message,
  Popconfirm,
  Tooltip,
  Upload,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { UploadProps } from 'antd';
import {
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
  RefreshCw,
  Upload as UploadIcon,
  FileText,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { datasetService } from '@/services/dataset-service';
import { fileService } from '@/services/file-service';
import './DataManagementPage.css';

const { Search: SearchInput } = Input;
const { Option } = Select;

interface Dataset {
  id: string;
  name: string;
  description?: string;
  type: 'molecule' | 'material' | 'protein' | 'compound' | 'other';
  format: 'csv' | 'json' | 'sdf' | 'xlsx' | 'other';
  size: number;
  record_count: number;
  tags: string[];
  status: 'processing' | 'ready' | 'error';
  created_by: string;
  created_at: string;
  updated_at: string;
}

interface DatasetFilter {
  keyword?: string;
  type?: string;
  format?: string;
  status?: string;
}

export default function DataManagementPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [filters, setFilters] = useState<DatasetFilter>({});
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [uploadModalVisible, setUploadModalVisible] = useState(false);

  useEffect(() => {
    loadDatasets();
  }, [currentPage, pageSize, filters]);

  const loadDatasets = async () => {
    setLoading(true);
    try {
      // TODO: 调用真实API
      // const { data } = await datasetService.list({
      //   page: currentPage,
      //   page_size: pageSize,
      //   ...filters,
      // });
      // setDatasets(data.data);
      // setTotal(data.total);

      // 临时使用模拟数据
      const mockDatasets: Dataset[] = [
        {
          id: '1',
          name: '药物分子数据集',
          description: '包含5000个已批准药物分子的结构信息',
          type: 'molecule',
          format: 'sdf',
          size: 15728640, // 15MB
          record_count: 5000,
          tags: ['药物', 'FDA批准', 'SMILES'],
          status: 'ready',
          created_by: 'user1',
          created_at: '2026-04-10T10:00:00Z',
          updated_at: '2026-04-10T10:00:00Z',
        },
        {
          id: '2',
          name: '蛋白质结构数据集',
          description: '1000个蛋白质的三维结构数据',
          type: 'protein',
          format: 'csv',
          size: 52428800, // 50MB
          record_count: 1000,
          tags: ['蛋白质', '3D结构', 'PDB'],
          status: 'ready',
          created_by: 'user1',
          created_at: '2026-04-12T14:00:00Z',
          updated_at: '2026-04-12T14:00:00Z',
        },
        {
          id: '3',
          name: '化合物性质数据',
          description: '10000个化合物的物理化学性质',
          type: 'compound',
          format: 'xlsx',
          size: 20971520, // 20MB
          record_count: 10000,
          tags: ['化合物', '性质', 'QSPR'],
          status: 'processing',
          created_by: 'user2',
          created_at: '2026-04-15T09:00:00Z',
          updated_at: '2026-04-15T09:00:00Z',
        },
        {
          id: '4',
          name: '实验测试数据',
          description: '分子活性测试实验数据',
          type: 'other',
          format: 'json',
          size: 1048576, // 1MB
          record_count: 500,
          tags: ['实验', '活性', 'IC50'],
          status: 'ready',
          created_by: 'user1',
          created_at: '2026-04-14T16:00:00Z',
          updated_at: '2026-04-14T16:00:00Z',
        },
      ];

      setDatasets(mockDatasets);
      setTotal(mockDatasets.length);
    } catch (error: any) {
      message.error(error.message || '加载数据集列表失败');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      // TODO: 调用真实API
      // await datasetService.delete([id]);

      setDatasets((prev) => prev.filter((d) => d.id !== id));
      message.success('删除成功');
    } catch (error: any) {
      message.error(error.message || '删除失败');
    }
  };

  const handleBatchDelete = async () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请选择要删除的数据集');
      return;
    }

    try {
      // TODO: 调用真实API
      // await datasetService.delete(selectedRowKeys as string[]);

      setDatasets((prev) => prev.filter((d) => !selectedRowKeys.includes(d.id)));
      setSelectedRowKeys([]);
      message.success('批量删除成功');
    } catch (error: any) {
      message.error(error.message || '批量删除失败');
    }
  };

  const handleView = (id: string) => {
    navigate(`/data-management/ds-detail/${id}`);
  };

  const handleEdit = (id: string) => {
    navigate(`/data-management/update-ds/${id}`);
  };

  const uploadProps: UploadProps = {
    name: 'file',
    multiple: true,
    accept: '.csv,.json,.sdf,.xlsx,.xls',
    beforeUpload: (file) => {
      const isValidSize = file.size / 1024 / 1024 < 500; // 限制500MB
      if (!isValidSize) {
        message.error('文件大小不能超过500MB');
      }
      return isValidSize;
    },
    customRequest: ({ file, onSuccess, onError }) => {
      setTimeout(() => {
        // TODO: 调用真实API上传文件
        // const formData = new FormData();
        // formData.append('file', file);
        // await datasetService.upload(formData);

        onSuccess?.(file);
        message.success(`${file.name} 上传成功`);
        setUploadModalVisible(false);
        loadDatasets();
      }, 1000);
    },
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
  };

  const getTypeColor = (type: Dataset['type']) => {
    const colors = {
      molecule: 'blue',
      material: 'green',
      protein: 'purple',
      compound: 'orange',
      other: 'default',
    };
    return colors[type];
  };

  const getTypeText = (type: Dataset['type']) => {
    const texts = {
      molecule: '分子',
      material: '材料',
      protein: '蛋白质',
      compound: '化合物',
      other: '其他',
    };
    return texts[type];
  };

  const getFormatColor = (format: Dataset['format']) => {
    const colors = {
      csv: 'green',
      json: 'blue',
      sdf: 'purple',
      xlsx: 'orange',
      other: 'default',
    };
    return colors[format];
  };

  const getStatusColor = (status: Dataset['status']) => {
    const colors = {
      processing: 'processing',
      ready: 'success',
      error: 'error',
    };
    return colors[status];
  };

  const getStatusText = (status: Dataset['status']) => {
    const texts = {
      processing: '处理中',
      ready: '就绪',
      error: '错误',
    };
    return texts[status];
  };

  const columns: ColumnsType<Dataset> = [
    {
      title: '数据集名称',
      dataIndex: 'name',
      key: 'name',
      width: 250,
      ellipsis: true,
      render: (text, record) => (
        <Space direction="vertical" size={0}>
          <div className="dataset-name">
            <FileText size={14} style={{ marginRight: 4 }} />
            {text}
          </div>
          {record.description && (
            <div className="dataset-description">{record.description}</div>
          )}
        </Space>
      ),
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      width: 100,
      render: (type: Dataset['type']) => (
        <Tag color={getTypeColor(type)}>{getTypeText(type)}</Tag>
      ),
    },
    {
      title: '格式',
      dataIndex: 'format',
      key: 'format',
      width: 100,
      render: (format: Dataset['format']) => (
        <Tag color={getFormatColor(format)}>{format.toUpperCase()}</Tag>
      ),
    },
    {
      title: '大小',
      dataIndex: 'size',
      key: 'size',
      width: 100,
      render: (size: number) => formatFileSize(size),
    },
    {
      title: '记录数',
      dataIndex: 'record_count',
      key: 'record_count',
      width: 100,
      render: (count: number) => count.toLocaleString(),
    },
    {
      title: '标签',
      dataIndex: 'tags',
      key: 'tags',
      width: 200,
      render: (tags: string[]) => (
        <Space size={[4, 4]} wrap>
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </Space>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: Dataset['status']) => (
        <Tag color={getStatusColor(status)}>{getStatusText(status)}</Tag>
      ),
    },
    {
      title: '创建者',
      dataIndex: 'created_by',
      key: 'created_by',
      width: 100,
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
      key: 'created_at',
      width: 180,
      render: (date: string) => new Date(date).toLocaleString('zh-CN'),
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      fixed: 'right' as const,
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="查看详情">
            <Button
              type="text"
              icon={<Eye size={16} />}
              onClick={() => handleView(record.id)}
            />
          </Tooltip>
          <Tooltip title="编辑">
            <Button
              type="text"
              icon={<Edit size={16} />}
              onClick={() => handleEdit(record.id)}
            />
          </Tooltip>
          <Popconfirm
            title="确定要删除这个数据集吗？"
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Tooltip title="删除">
              <Button type="text" danger icon={<Trash2 size={16} />} />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="data-management-page">
      <Card>
        {/* 筛选栏 */}
        <div className="filter-bar">
          <Space size="middle" wrap>
            <SearchInput
              placeholder="搜索数据集名称"
              prefix={<Search size={16} />}
              allowClear
              style={{ width: 240 }}
              onSearch={(value) => setFilters({ ...filters, keyword: value })}
            />
            <Select
              placeholder="数据类型"
              allowClear
              style={{ width: 120 }}
              onChange={(value) => setFilters({ ...filters, type: value })}
            >
              <Option value="molecule">分子</Option>
              <Option value="material">材料</Option>
              <Option value="protein">蛋白质</Option>
              <Option value="compound">化合物</Option>
              <Option value="other">其他</Option>
            </Select>
            <Select
              placeholder="文件格式"
              allowClear
              style={{ width: 120 }}
              onChange={(value) => setFilters({ ...filters, format: value })}
            >
              <Option value="csv">CSV</Option>
              <Option value="json">JSON</Option>
              <Option value="sdf">SDF</Option>
              <Option value="xlsx">XLSX</Option>
            </Select>
            <Select
              placeholder="状态"
              allowClear
              style={{ width: 120 }}
              onChange={(value) => setFilters({ ...filters, status: value })}
            >
              <Option value="processing">处理中</Option>
              <Option value="ready">就绪</Option>
              <Option value="error">错误</Option>
            </Select>
          </Space>
          <Space>
            {selectedRowKeys.length > 0 && (
              <Popconfirm
                title={`确定要删除选中的 ${selectedRowKeys.length} 个数据集吗？`}
                onConfirm={handleBatchDelete}
                okText="确定"
                cancelText="取消"
              >
                <Button danger icon={<Trash2 size={16} />}>
                  批量删除
                </Button>
              </Popconfirm>
            )}
            <Button icon={<RefreshCw size={16} />} onClick={loadDatasets}>
              刷新
            </Button>
            <Button
              type="primary"
              icon={<UploadIcon size={16} />}
              onClick={() => setUploadModalVisible(true)}
            >
              上传数据
            </Button>
            <Button type="primary" icon={<Plus size={16} />}>
              创建数据集
            </Button>
          </Space>
        </div>

        {/* 数据集列表 */}
        <Table
          columns={columns}
          dataSource={datasets}
          rowKey="id"
          loading={loading}
          scroll={{ x: 1500 }}
          pagination={{
            current: currentPage,
            pageSize,
            total,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条`,
            onChange: (page, size) => {
              setCurrentPage(page);
              setPageSize(size);
            },
          }}
          rowSelection={{
            selectedRowKeys,
            onChange: setSelectedRowKeys,
          }}
        />
      </Card>

      {/* 上传对话框 */}
      <Modal
        title="上传数据集"
        open={uploadModalVisible}
        onCancel={() => setUploadModalVisible(false)}
        footer={null}
        width={600}
      >
        <div className="upload-area">
          <Upload.Dragger {...uploadProps}>
            <p className="ant-upload-drag-icon">
              <UploadIcon size={48} />
            </p>
            <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
            <p className="ant-upload-hint">
              支持单个或批量上传。支持格式：CSV, JSON, SDF, XLSX
              <br />
              单个文件大小不超过500MB
            </p>
          </Upload.Dragger>
        </div>
      </Modal>
    </div>
  );
}
