import { useState, useEffect, useRef } from 'react';
import CustomProgress from '@/components/custom-progress';
import { LineChartComponent } from '@/components/line-chart';
import { PieChartComponent } from '@/components/pie-chart';
import { ScatterChartComponent } from '@/components/scatter-chart';
import TaskStatusBadge from '@/components/task-status-badge';
import { Card, Button, Slider, Checkbox, Space, Dropdown, Tooltip, Badge } from 'antd';
import {
  Activity,
  BarChart3,
  Cpu,
  PieChart as PieChartIcon,
  TrendingUp,
  Download,
  Edit2,
  MoreHorizontal,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Save,
  EyeOff,
  GripVertical,
  Sparkles,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  barChartData,
  chartData,
  performanceScatterData,
  pieChartData,
  resourceData,
  taskList,
  taskStats,
} from './data';
import PdfExport from './pdf-export2';
import { COLORS } from '@/utils/theme';
import './AnalysisPage2.css';

const Analysis = () => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [draggedCard, setDraggedCard] = useState<string | null>(null);
  const [atBoundary, setAtBoundary] = useState(false);
  const dragStateRef = useRef({
    cardId: '',
    startX: 0,
    startY: 0,
    cardStartX: 0,
    cardStartY: 0,
  });
  const [cardPositions, setCardPositions] = useState<Record<string, { x: number; y: number }>>({});
  const [cardVisibility, setCardVisibility] = useState({
    taskStats: true,
    resources: true,
    taskView: true,
    performance: true,
    pieChart: true,
  });

  // 每个卡片的独立缩放级别
  const [cardScales, setCardScales] = useState({
    taskStats: 1,
    resources: 1,
    taskView: 1,
    performance: 1,
    pieChart: 1,
  });

  // 加载保存的布局
  useEffect(() => {
    const savedLayout = localStorage.getItem('analysis2-layout-v2');
    if (savedLayout) {
      try {
        const layoutData = JSON.parse(savedLayout);
        if (layoutData.cardVisibility) setCardVisibility(layoutData.cardVisibility);
        if (layoutData.cardPositions) setCardPositions(layoutData.cardPositions);
        if (layoutData.zoomLevel) setZoomLevel(layoutData.zoomLevel);
        if (layoutData.cardScales) setCardScales(layoutData.cardScales);
      } catch (error) {
        console.error('加载保存的布局失败:', error);
      }
    }
  }, []);

  const handleZoomChange = (scale: number) => {
    setZoomLevel(scale);
  };

  const handleCardVisibilityChange = (cardId: string, visible: boolean) => {
    setCardVisibility((prev) => ({
      ...prev,
      [cardId]: visible,
    } as any));
  };

  const handleReset = () => {
    setZoomLevel(1);
    setCardVisibility({
      taskStats: true,
      resources: true,
      taskView: true,
      performance: true,
      pieChart: true,
    });
    setCardPositions({});
    setCardScales({
      taskStats: 1,
      resources: 1,
      taskView: 1,
      performance: 1,
      pieChart: 1,
    });
  };

  const handleSave = () => {
    const layoutData = {
      cardVisibility,
      cardPositions,
      zoomLevel,
      cardScales,
    };
    localStorage.setItem('analysis2-layout-v2', JSON.stringify(layoutData));
    console.log('数据分析2布局已保存');
  };

  // 处理单个卡片的缩放
  const handleCardScaleChange = (cardId: string, newScale: number) => {
    setCardScales((prev) => ({
      ...prev,
      [cardId]: Math.max(0.5, Math.min(1.5, newScale)),
    }));
  };

  // 放大单个卡片
  const handleCardZoomIn = (cardId: string) => {
    const currentScale = cardScales[cardId as keyof typeof cardScales];
    handleCardScaleChange(cardId, currentScale + 0.1);
  };

  // 缩小单个卡片
  const handleCardZoomOut = (cardId: string) => {
    const currentScale = cardScales[cardId as keyof typeof cardScales];
    handleCardScaleChange(cardId, currentScale - 0.1);
  };

  // 重置单个卡片缩放
  const handleCardResetScale = (cardId: string) => {
    handleCardScaleChange(cardId, 1);
  };

  const handleEditModeChange = (enabled: boolean) => {
    if (!enabled) {
      // 退出编辑模式时自动保存布局
      const layoutData = {
        cardVisibility,
        cardPositions,
        zoomLevel,
        cardScales,
      };
      localStorage.setItem('analysis2-layout-v2', JSON.stringify(layoutData));
      console.log('退出编辑模式，布局已自动保存');
      setDraggedCard(null);
    }
    setIsEditMode(enabled);
  };

  const handleMouseDown = (cardId: string, e: React.MouseEvent) => {
    if (!isEditMode) {
      console.log('不在编辑模式，无法拖拽');
      return;
    }

    // 只允许拖拽卡片头部
    const target = e.target as HTMLElement;
    const isHeader = target.closest('.section-header');
    if (!isHeader) {
      console.log('没有点击卡片头部，无法拖拽');
      return;
    }

    e.preventDefault();
    e.stopPropagation();

    console.log('开始拖拽:', cardId);

    // 使用 ref 存储拖拽状态，避免闭包问题
    dragStateRef.current = {
      cardId,
      startX: e.clientX,
      startY: e.clientY,
      cardStartX: cardPositions[cardId]?.x || 0,
      cardStartY: cardPositions[cardId]?.y || 0,
    };

    setDraggedCard(cardId);

    // 临时设置所有非拖拽卡片的pointer-events，避免干扰
    const allCards = document.querySelectorAll('.card-section');
    allCards.forEach(card => {
      if (card !== e.currentTarget) {
        (card as HTMLElement).style.pointerEvents = 'none';
      }
    });

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const state = dragStateRef.current;
      if (!state.cardId) return;

      // 计算鼠标移动的差值
      const deltaX = moveEvent.clientX - state.startX;
      const deltaY = moveEvent.clientY - state.startY;

      // 新位置 = 卡片起始位置 + 鼠标移动差值
      let newX = state.cardStartX + deltaX;
      let newY = state.cardStartY + deltaY;

      // 边界限制
      const container = document.querySelector('.content-area') as HTMLElement;
      let isAtBoundary = false;

      if (container) {
        const containerRect = container.getBoundingClientRect();
        const card = container.querySelector(`[data-card="${state.cardId}"]`) as HTMLElement;

        if (card) {
          const cardRect = card.getBoundingClientRect();

          // 计算边界 - 移除大部分限制，允许卡片自由移动
          // 只保留基本的边界限制，防止卡片完全移出视野
          const minLeft = -containerRect.width + 100;
          const maxLeft = containerRect.width - 100;
          const minTop = -containerRect.height + 100;
          const maxTop = containerRect.height - 100;

          // 检查是否到达边界
          const rawX = state.cardStartX + deltaX;
          const rawY = state.cardStartY + deltaY;
          isAtBoundary = rawX < minLeft || rawX > maxLeft || rawY < minTop || rawY > maxTop;

          // 应用边界限制
          newX = Math.max(minLeft, Math.min(maxLeft, newX));
          newY = Math.max(minTop, Math.min(maxTop, newY));

          // 调试日志（仅在超出边界时）
          if (isAtBoundary) {
            console.log('到达边界:', {
              卡片ID: state.cardId,
              原始位置: { x: rawX, y: rawY },
              限制后: { x: newX, y: newY },
              边界: { minLeft, maxLeft, minTop, maxTop }
            });
          }
        }
      }

      setAtBoundary(isAtBoundary);

      setCardPositions((prev) => ({
        ...prev,
        [state.cardId]: { x: newX, y: newY },
      }));
    };

    const handleMouseUp = () => {
      const state = dragStateRef.current;
      console.log('结束拖拽:', state.cardId, '位置:', cardPositions[state.cardId]);

      // 恢复所有卡片的pointer-events
      const allCards = document.querySelectorAll('.card-section');
      allCards.forEach(card => {
        (card as HTMLElement).style.pointerEvents = 'auto';
      });

      dragStateRef.current = {
        cardId: '',
        startX: 0,
        startY: 0,
        cardStartX: 0,
        cardStartY: 0,
      };
      setDraggedCard(null);
      setAtBoundary(false);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const cardLabels: Record<string, string> = {
    taskStats: '任务预测统计',
    resources: '资源利用率',
    taskView: '任务视图',
    performance: '性能散点图',
    pieChart: '任务类型分布',
  };

  const visibilityMenuItems = Object.keys(cardVisibility).map((key) => ({
    key,
    label: (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '192px' }}>
        <span>{cardLabels[key]}</span>
        <Checkbox
          checked={cardVisibility[key as keyof typeof cardVisibility]}
          onChange={(e) => handleCardVisibilityChange(key, e.target.checked)}
        />
      </div>
    ),
  }));

  const moreMenuItems = [
    {
      key: 'visibility',
      label: '卡片可见性',
      children: visibilityMenuItems,
    },
  ];

  // 统计卡片
  const StatCard = ({ stat, index }: { stat: typeof taskStats[0]; index: number }) => (
    <Card
      key={index}
      className="stat-card"
      style={{
        background: `linear-gradient(135deg, ${stat.color}08 0%, transparent 100%)`,
        borderColor: `${stat.color}20`,
      }}
    >
      <div className="stat-card-content">
        <div className="stat-card-header">
          <div
            className="stat-card-icon"
            style={{
              backgroundColor: stat.bgColor,
              color: stat.color,
            }}
          >
            <stat.icon size={24} />
          </div>
          {stat.change && (
            <Badge
              status={stat.changeType === 'increase' ? 'success' : 'error'}
              count={stat.change}
            />
          )}
        </div>
        <h3 className="stat-card-title">{stat.title}</h3>
        <div className="stat-card-value" style={{ color: stat.color }}>
          {stat.value}
        </div>
        <p className="stat-card-description">{stat.description}</p>
      </div>
    </Card>
  );

  return (
    <div className="analysis">
      {/* 顶部标题栏 */}
      <div className="top-wrapper">
        <div className="header-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <div
              style={{
                padding: '8px',
                borderRadius: '8px',
                boxShadow: 'var(--shadow-lg)',
                background: `linear-gradient(135deg, ${COLORS.morandiBlue} 0%, ${COLORS.morandiGreen} 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <BarChart3 size={24} color="#ffffff" />
            </div>
            <div>
              <h1 className="title">数据分析中心 2</h1>
              <p className="description">实时监控任务执行情况和系统资源状态（备份视图）</p>
            </div>
          </div>
        </div>

        <div className="action-area">
          <Space size="middle" wrap>
            {/* 缩放控制 */}
            <Space size="small" style={{ background: 'white', borderRadius: '8px', padding: '8px 12px', boxShadow: 'var(--shadow-sm)' }}>
              <Tooltip title="缩小">
                <Button
                  type="text"
                  size="small"
                  icon={<ZoomOut size={16} />}
                  onClick={() => handleZoomChange(Math.max(zoomLevel - 0.1, 0.7))}
                  disabled={zoomLevel <= 0.7}
                />
              </Tooltip>
              <Slider
                min={0.7}
                max={1.3}
                step={0.05}
                value={zoomLevel}
                onChange={handleZoomChange}
                style={{ width: '96px' }}
                tooltip={{ formatter: (value) => `${Math.round((value as number) * 100)}%` }}
              />
              <Tooltip title="放大">
                <Button
                  type="text"
                  size="small"
                  icon={<ZoomIn size={16} />}
                  onClick={() => handleZoomChange(Math.min(zoomLevel + 0.1, 1.3))}
                  disabled={zoomLevel >= 1.3}
                />
              </Tooltip>
              <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--color-text-secondary)', minWidth: '3rem' }}>
                {Math.round(zoomLevel * 100)}%
              </span>
            </Space>

            {/* 编辑模式 */}
            <Button
              size="small"
              type={isEditMode ? 'primary' : 'default'}
              icon={<Edit2 size={14} />}
              onClick={() => {
                const newMode = !isEditMode;
                console.log('切换编辑模式:', newMode);
                handleEditModeChange(newMode);
              }}
            >
              {isEditMode ? '完成编辑（自动保存）' : '编辑布局'}
            </Button>

            {/* 更多选项 */}
            <Dropdown menu={{ items: moreMenuItems }} trigger={['click']}>
              <Button size="small" icon={<MoreHorizontal size={14} />}>
                更多选项
              </Button>
            </Dropdown>

            {/* 重置 */}
            <Tooltip title="重置所有设置">
              <Button size="small" icon={<RotateCcw size={14} />} onClick={handleReset}>
                重置
              </Button>
            </Tooltip>
          </Space>

          {/* PDF导出 */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <PdfExport
              taskStats={taskStats}
              resourceData={resourceData}
              taskList={taskList}
              chartData={chartData}
              barChartData={barChartData}
              performanceScatterData={performanceScatterData}
              pieChartData={pieChartData}
            />
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div
        className={`content-area ${isEditMode ? 'edit-mode' : ''}`}
        style={{
          transform: `scale(${zoomLevel})`,
          transformOrigin: 'top left',
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        {/* 任务预测统计 */}
        {cardVisibility.taskStats && (
          <section
            className={`card-section ${isEditMode ? 'edit-mode' : ''} ${draggedCard === 'taskStats' ? 'dragging' : ''} ${atBoundary && draggedCard === 'taskStats' ? 'at-boundary' : ''}`}
            data-card="taskStats"
            style={{
              position: 'relative',
              left: cardPositions.taskStats?.x || 0,
              top: cardPositions.taskStats?.y || 0,
              transition: isEditMode ? 'box-shadow 0.3s ease' : 'none',
              transform: `scale(${cardScales.taskStats})`,
              transformOrigin: 'top left',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              zIndex: draggedCard === 'taskStats' ? 1000 : isEditMode ? 1 : 'auto',
            }}
            onMouseDown={(e) => handleMouseDown('taskStats', e)}
          >
            <div className="section-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    padding: '8px',
                    borderRadius: '8px',
                    boxShadow: 'var(--shadow-md)',
                    background: `linear-gradient(135deg, ${COLORS.morandiBlue} 0%, ${COLORS.morandiLavender} 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Sparkles size={20} color="#ffffff" />
                </div>
                <div>
                  <h2 className="section-title">任务预测统计</h2>
                  <p className="section-description">当前账号下任务执行的总体概况</p>
                </div>
              </div>
              {isEditMode && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {/* 卡片缩放控制 */}
                  <Space size="small" style={{ background: 'white', borderRadius: '6px', padding: '4px 8px', boxShadow: 'var(--shadow-sm)' }}>
                    <Tooltip title="缩小卡片">
                      <Button
                        type="text"
                        size="small"
                        icon={<Minimize2 size={12} />}
                        onClick={() => handleCardZoomOut('taskStats')}
                        disabled={cardScales.taskStats <= 0.5}
                      />
                    </Tooltip>
                    <span style={{ fontSize: '11px', fontWeight: 500, color: 'var(--color-text-secondary)', minWidth: '2.5rem', textAlign: 'center' }}>
                      {Math.round(cardScales.taskStats * 100)}%
                    </span>
                    <Tooltip title="放大卡片">
                      <Button
                        type="text"
                        size="small"
                        icon={<Maximize2 size={12} />}
                        onClick={() => handleCardZoomIn('taskStats')}
                        disabled={cardScales.taskStats >= 1.5}
                      />
                    </Tooltip>
                  </Space>
                  <div style={{ padding: '8px', borderRadius: '4px', background: '#DBEAFE', color: '#3B82F6' }}>
                    <GripVertical size={16} />
                  </div>
                  <Button
                    size="small"
                    danger
                    icon={<EyeOff size={14} />}
                    onClick={() => handleCardVisibilityChange('taskStats', false)}
                  >
                    隐藏
                  </Button>
                </div>
              )}
            </div>

            <div className="analysis-grid analysis-grid-3">
              {taskStats.map((stat, index) => (
                <StatCard key={index} stat={stat} index={index} />
              ))}
            </div>
          </section>
        )}

        {/* 资源利用率 */}
        {cardVisibility.resources && (
          <section
            className={`card-section ${isEditMode ? 'edit-mode' : ''} ${draggedCard === 'resources' ? 'dragging' : ''} ${atBoundary && draggedCard === 'resources' ? 'at-boundary' : ''}`}
            data-card="resources"
            style={{
              position: 'relative',
              left: cardPositions.resources?.x || 0,
              top: cardPositions.resources?.y || 0,
              transition: isEditMode ? 'box-shadow 0.3s ease' : 'none',
              transform: `scale(${cardScales.resources})`,
              transformOrigin: 'top left',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              zIndex: draggedCard === 'resources' ? 1000 : isEditMode ? 1 : 'auto',
            }}
            onMouseDown={(e) => handleMouseDown('resources', e)}
          >
            <div className="section-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    padding: '8px',
                    borderRadius: '8px',
                    boxShadow: 'var(--shadow-md)',
                    background: `linear-gradient(135deg, ${COLORS.morandiGreen} 0%, ${COLORS.morandiSage} 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Cpu size={20} color="#ffffff" />
                </div>
                <div>
                  <h2 className="section-title">资源利用率</h2>
                  <p className="section-description">各项计算资源的实时消耗统计</p>
                </div>
              </div>
              {isEditMode && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {/* 卡片缩放控制 */}
                  <Space size="small" style={{ background: 'white', borderRadius: '6px', padding: '4px 8px', boxShadow: 'var(--shadow-sm)' }}>
                    <Tooltip title="缩小卡片">
                      <Button
                        type="text"
                        size="small"
                        icon={<Minimize2 size={12} />}
                        onClick={() => handleCardZoomOut('resources')}
                        disabled={cardScales.resources <= 0.5}
                      />
                    </Tooltip>
                    <span style={{ fontSize: '11px', fontWeight: 500, color: 'var(--color-text-secondary)', minWidth: '2.5rem', textAlign: 'center' }}>
                      {Math.round(cardScales.resources * 100)}%
                    </span>
                    <Tooltip title="放大卡片">
                      <Button
                        type="text"
                        size="small"
                        icon={<Maximize2 size={12} />}
                        onClick={() => handleCardZoomIn('resources')}
                        disabled={cardScales.resources >= 1.5}
                      />
                    </Tooltip>
                  </Space>
                  <div style={{ padding: '8px', borderRadius: '4px', background: '#D1FAE5', color: '#059669' }}>
                    <GripVertical size={16} />
                  </div>
                  <Button
                    size="small"
                    danger
                    icon={<EyeOff size={14} />}
                    onClick={() => handleCardVisibilityChange('resources', false)}
                  >
                    隐藏
                  </Button>
                </div>
              )}
            </div>

            <div className="analysis-grid analysis-grid-2">
              <Card
                className="resource-card"
                title={
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <BarChart3 size={16} color="#3B82F6" />
                    <span style={{ fontWeight: 600 }}>资源使用情况</span>
                  </div>
                }
              >
                <div>
                  {resourceData.map((resource, index) => (
                    <div key={index} className="resource-item">
                      <div className="resource-item-header">
                        <div className="resource-item-info">
                          <resource.icon size={16} style={{ color: resource.color }} />
                          <span className="resource-item-name">{resource.name}</span>
                        </div>
                        <span className="resource-item-value" style={{ color: resource.color }}>
                          {resource.value}%
                        </span>
                      </div>
                      <CustomProgress
                        value={resource.value}
                        usedColor={resource.color}
                      />
                    </div>
                  ))}
                </div>
              </Card>

              <Card
                className="chart-card"
                title={
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <TrendingUp size={16} color="#9333EA" />
                    <span style={{ fontWeight: 600 }}>资源使用趋势</span>
                  </div>
                }
              >
                <div style={{ height: '300px', width: '100%' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="name" stroke="#666" />
                      <YAxis stroke="#666" />
                      <RechartsTooltip
                        contentStyle={{
                          backgroundColor: 'white',
                          border: '1px solid #e0e0e0',
                          borderRadius: '8px',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                        }}
                      />
                      <Legend />
                      <Bar dataKey="完成" fill="#10B981" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="运行中" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="中断" fill="#EF4444" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>
          </section>
        )}

        {/* 任务视图 */}
        {cardVisibility.taskView && (
          <section
            className={`card-section ${isEditMode ? 'edit-mode' : ''} ${draggedCard === 'taskView' ? 'dragging' : ''} ${atBoundary && draggedCard === 'taskView' ? 'at-boundary' : ''}`}
            data-card="taskView"
            style={{
              position: 'relative',
              left: cardPositions.taskView?.x || 0,
              top: cardPositions.taskView?.y || 0,
              transition: isEditMode ? 'box-shadow 0.3s ease' : 'none',
              transform: `scale(${cardScales.taskView})`,
              transformOrigin: 'top left',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              zIndex: draggedCard === 'taskView' ? 1000 : isEditMode ? 1 : 'auto',
            }}
            onMouseDown={(e) => handleMouseDown('taskView', e)}
          >
            <div className="section-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    padding: '8px',
                    borderRadius: '8px',
                    boxShadow: 'var(--shadow-md)',
                    background: `linear-gradient(135deg, ${COLORS.morandiBeige} 0%, ${COLORS.warning} 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Activity size={20} color="#ffffff" />
                </div>
                <div>
                  <h2 className="section-title">任务视图</h2>
                  <p className="section-description">正在执行的任务和实时状态监控</p>
                </div>
              </div>
              {isEditMode && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {/* 卡片缩放控制 */}
                  <Space size="small" style={{ background: 'white', borderRadius: '6px', padding: '4px 8px', boxShadow: 'var(--shadow-sm)' }}>
                    <Tooltip title="缩小卡片">
                      <Button
                        type="text"
                        size="small"
                        icon={<Minimize2 size={12} />}
                        onClick={() => handleCardZoomOut('taskView')}
                        disabled={cardScales.taskView <= 0.5}
                      />
                    </Tooltip>
                    <span style={{ fontSize: '11px', fontWeight: 500, color: 'var(--color-text-secondary)', minWidth: '2.5rem', textAlign: 'center' }}>
                      {Math.round(cardScales.taskView * 100)}%
                    </span>
                    <Tooltip title="放大卡片">
                      <Button
                        type="text"
                        size="small"
                        icon={<Maximize2 size={12} />}
                        onClick={() => handleCardZoomIn('taskView')}
                        disabled={cardScales.taskView >= 1.5}
                      />
                    </Tooltip>
                  </Space>
                  <div style={{ padding: '8px', borderRadius: '4px', background: '#FED7AA', color: '#EA580C' }}>
                    <GripVertical size={16} />
                  </div>
                  <Button
                    size="small"
                    danger
                    icon={<EyeOff size={14} />}
                    onClick={() => handleCardVisibilityChange('taskView', false)}
                  >
                    隐藏
                  </Button>
                </div>
              )}
            </div>

            <div className="analysis-grid analysis-grid-2">
              <Card
                className="task-card"
                title={
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Sparkles size={16} color="#CA8A04" />
                    <span style={{ fontWeight: 600 }}>当前任务</span>
                  </div>
                }
              >
                <div style={{ maxHeight: '20rem', overflowY: 'auto' }}>
                  {taskList.map((task, index) => (
                    <div
                      key={index}
                      className="task-item"
                    >
                      <div className="task-item-info">
                        <h4 className="task-item-name">{task.name}</h4>
                        <p className="task-item-id">任务ID: {index + 1}</p>
                      </div>
                      <TaskStatusBadge
                        status={task.status}
                        statusColor={task.statusColor}
                      />
                    </div>
                  ))}
                </div>
              </Card>

              <Card
                className="chart-card"
                title={
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <TrendingUp size={16} color="#16A34A" />
                    <span style={{ fontWeight: 600 }}>任务完成趋势</span>
                  </div>
                }
              >
                <div style={{ height: '300px', width: '100%' }}>
                  <LineChartComponent data={chartData} />
                </div>
              </Card>
            </div>
          </section>
        )}

        {/* 性能数据散点图 */}
        {cardVisibility.performance && (
          <section
            className={`card-section ${isEditMode ? 'edit-mode' : ''} ${draggedCard === 'performance' ? 'dragging' : ''} ${atBoundary && draggedCard === 'performance' ? 'at-boundary' : ''}`}
            data-card="performance"
            style={{
              position: 'relative',
              left: cardPositions.performance?.x || 0,
              top: cardPositions.performance?.y || 0,
              transition: isEditMode ? 'box-shadow 0.3s ease' : 'none',
              transform: `scale(${cardScales.performance})`,
              transformOrigin: 'top left',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              zIndex: draggedCard === 'performance' ? 1000 : isEditMode ? 1 : 'auto',
            }}
            onMouseDown={(e) => handleMouseDown('performance', e)}
          >
            <div className="section-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    padding: '8px',
                    borderRadius: '8px',
                    boxShadow: 'var(--shadow-md)',
                    background: `linear-gradient(135deg, ${COLORS.morandiLavender} 0%, ${COLORS.morandiPink} 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <TrendingUp size={20} color="#ffffff" />
                </div>
                <div>
                  <h2 className="section-title">性能数据散点图</h2>
                  <p className="section-description">任务性能与资源利用率的关系分析</p>
                </div>
              </div>
              {isEditMode && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {/* 卡片缩放控制 */}
                  <Space size="small" style={{ background: 'white', borderRadius: '6px', padding: '4px 8px', boxShadow: 'var(--shadow-sm)' }}>
                    <Tooltip title="缩小卡片">
                      <Button
                        type="text"
                        size="small"
                        icon={<Minimize2 size={12} />}
                        onClick={() => handleCardZoomOut('performance')}
                        disabled={cardScales.performance <= 0.5}
                      />
                    </Tooltip>
                    <span style={{ fontSize: '11px', fontWeight: 500, color: 'var(--color-text-secondary)', minWidth: '2.5rem', textAlign: 'center' }}>
                      {Math.round(cardScales.performance * 100)}%
                    </span>
                    <Tooltip title="放大卡片">
                      <Button
                        type="text"
                        size="small"
                        icon={<Maximize2 size={12} />}
                        onClick={() => handleCardZoomIn('performance')}
                        disabled={cardScales.performance >= 1.5}
                      />
                    </Tooltip>
                  </Space>
                  <div style={{ padding: '8px', borderRadius: '4px', background: '#E9D5FF', color: '#9333EA' }}>
                    <GripVertical size={16} />
                  </div>
                  <Button
                    size="small"
                    danger
                    icon={<EyeOff size={14} />}
                    onClick={() => handleCardVisibilityChange('performance', false)}
                  >
                    隐藏
                  </Button>
                </div>
              )}
            </div>

            <Card className="chart-card">
              <div style={{ height: '400px', width: '100%' }}>
                <ScatterChartComponent data={performanceScatterData} />
              </div>
            </Card>
          </section>
        )}

        {/* 任务类型分布 */}
        {cardVisibility.pieChart && (
          <section
            className={`card-section ${isEditMode ? 'edit-mode' : ''} ${draggedCard === 'pieChart' ? 'dragging' : ''} ${atBoundary && draggedCard === 'pieChart' ? 'at-boundary' : ''}`}
            data-card="pieChart"
            style={{
              position: 'relative',
              left: cardPositions.pieChart?.x || 0,
              top: cardPositions.pieChart?.y || 0,
              transition: isEditMode ? 'box-shadow 0.3s ease' : 'none',
              transform: `scale(${cardScales.pieChart})`,
              transformOrigin: 'top left',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              zIndex: draggedCard === 'pieChart' ? 1000 : isEditMode ? 1 : 'auto',
            }}
            onMouseDown={(e) => handleMouseDown('pieChart', e)}
          >
            <div className="section-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    padding: '8px',
                    borderRadius: '8px',
                    boxShadow: 'var(--shadow-md)',
                    background: `linear-gradient(135deg, ${COLORS.info} 0%, ${COLORS.morandiBlue} 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <PieChartIcon size={20} color="#ffffff" />
                </div>
                <div>
                  <h2 className="section-title">任务类型分布</h2>
                  <p className="section-description">各类任务在总任务中的占比统计</p>
                </div>
              </div>
              {isEditMode && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {/* 卡片缩放控制 */}
                  <Space size="small" style={{ background: 'white', borderRadius: '6px', padding: '4px 8px', boxShadow: 'var(--shadow-sm)' }}>
                    <Tooltip title="缩小卡片">
                      <Button
                        type="text"
                        size="small"
                        icon={<Minimize2 size={12} />}
                        onClick={() => handleCardZoomOut('pieChart')}
                        disabled={cardScales.pieChart <= 0.5}
                      />
                    </Tooltip>
                    <span style={{ fontSize: '11px', fontWeight: 500, color: 'var(--color-text-secondary)', minWidth: '2.5rem', textAlign: 'center' }}>
                      {Math.round(cardScales.pieChart * 100)}%
                    </span>
                    <Tooltip title="放大卡片">
                      <Button
                        type="text"
                        size="small"
                        icon={<Maximize2 size={12} />}
                        onClick={() => handleCardZoomIn('pieChart')}
                        disabled={cardScales.pieChart >= 1.5}
                      />
                    </Tooltip>
                  </Space>
                  <div style={{ padding: '8px', borderRadius: '4px', background: '#CFFAFE', color: '#0891B2' }}>
                    <GripVertical size={16} />
                  </div>
                  <Button
                    size="small"
                    danger
                    icon={<EyeOff size={14} />}
                    onClick={() => handleCardVisibilityChange('pieChart', false)}
                  >
                    隐藏
                  </Button>
                </div>
              )}
            </div>

            <Card className="chart-card">
              <div style={{ height: '400px', width: '100%' }}>
                <PieChartComponent data={pieChartData} />
              </div>
            </Card>
          </section>
        )}
      </div>

      {/* 编辑模式提示 */}
      {isEditMode && (
        <>
          <div className="edit-hint-top">
            <GripVertical size={20} />
            <span style={{ fontSize: '14px', fontWeight: 500 }}>拖拽卡片标题区域来调整布局</span>
          </div>

          <div className="edit-hint-bottom">
            <GripVertical size={16} color="#3B82F6" />
            <span style={{ fontSize: '14px' }}>拖拽卡片调整布局，点击"完成编辑"自动保存</span>
          </div>
        </>
      )}
    </div>
  );
};

export default Analysis;
