import { Button } from 'antd';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Download } from 'lucide-react';
import { useState } from 'react';
import {
  type BarChartDataPoint,
  type ChartDataPoint,
  type PerformanceDataPoint,
  type PieChartDataPoint,
  type ResourceData,
  type TaskItem,
  type TaskStat,
} from './data';

interface PdfExportProps {
  taskStats: TaskStat[];
  resourceData: ResourceData[];
  taskList: TaskItem[];
  chartData: ChartDataPoint[];
  barChartData: BarChartDataPoint[];
  performanceScatterData: PerformanceDataPoint[];
  pieChartData: PieChartDataPoint[];
}

const PdfExport = ({
  taskStats,
  resourceData,
  taskList,
  chartData,
  barChartData,
  performanceScatterData,
  pieChartData,
}: PdfExportProps) => {
  const [isExporting, setIsExporting] = useState(false);

  // 使用html2canvas导出PDF
  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      // 创建临时容器用于导出
      const tempContainer = document.createElement('div');
      tempContainer.style.position = 'absolute';
      tempContainer.style.left = '-9999px';
      tempContainer.style.top = '0';
      tempContainer.style.width = '1200px'; // 固定宽度以获得更好的PDF质量
      tempContainer.style.backgroundColor = '#ffffff';
      tempContainer.style.padding = '40px';
      tempContainer.style.fontFamily = 'Arial, sans-serif';
      tempContainer.style.color = '#333';
      document.body.appendChild(tempContainer);

      // 创建PDF内容
      createPDFContent(tempContainer);

      // 等待内容渲染完成
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // 使用html2canvas捕获内容
      const canvas = await html2canvas(tempContainer, {
        scale: 2, // 提高分辨率
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 1200,
        height: tempContainer.scrollHeight,
        logging: false,
      });

      // 移除临时容器
      document.body.removeChild(tempContainer);

      // 创建PDF
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210; // A4宽度
      const pageHeight = 295; // A4高度
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      // 添加第一页
      pdf.addImage(canvas, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // 如果内容超过一页，添加更多页
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(canvas, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      // 下载PDF
      const fileName = `数据分析报告_${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error('PDF导出失败:', error);
    } finally {
      setIsExporting(false);
    }
  };

  // 创建PDF内容的DOM元素
  const createPDFContent = (container: HTMLElement) => {
    // 标题
    const header = document.createElement('div');
    header.style.textAlign = 'center';
    header.style.marginBottom = '40px';

    const title = document.createElement('h1');
    title.style.fontSize = '28px';
    title.style.color = '#1f2937';
    title.style.margin = '0';
    title.textContent = '数据分析报告';

    const timestamp = document.createElement('p');
    timestamp.style.color = '#6b7280';
    timestamp.style.margin = '10px 0 0 0';
    timestamp.textContent = `生成时间: ${new Date().toLocaleString('zh-CN')}`;

    header.appendChild(title);
    header.appendChild(timestamp);
    container.appendChild(header);

    // 任务预测统计
    const statsSection = document.createElement('div');
    statsSection.style.marginBottom = '40px';

    const statsTitle = document.createElement('h2');
    statsTitle.style.fontSize = '20px';
    statsTitle.style.color = '#374151';
    statsTitle.style.marginBottom = '20px';
    statsTitle.style.borderBottom = '2px solid #e5e7eb';
    statsTitle.style.paddingBottom = '10px';
    statsTitle.textContent = '任务预测统计';

    const statsGrid = document.createElement('div');
    statsGrid.style.display = 'grid';
    statsGrid.style.gridTemplateColumns = 'repeat(3, 1fr)';
    statsGrid.style.gap = '20px';

    taskStats.forEach((stat) => {
      const statCard = document.createElement('div');
      statCard.style.border = '1px solid #e5e7eb';
      statCard.style.borderRadius = '8px';
      statCard.style.padding = '20px';
      statCard.style.background = '#f9fafb';

      const cardHeader = document.createElement('div');
      cardHeader.style.display = 'flex';
      cardHeader.style.alignItems = 'center';
      cardHeader.style.marginBottom = '15px';

      const iconContainer = document.createElement('div');
      iconContainer.style.width = '40px';
      iconContainer.style.height = '40px';
      iconContainer.style.background = stat.bgColor;
      iconContainer.style.borderRadius = '8px';
      iconContainer.style.display = 'flex';
      iconContainer.style.alignItems = 'center';
      iconContainer.style.justifyContent = 'center';
      iconContainer.style.marginRight = '12px';
      iconContainer.innerHTML = `<span style="color: ${stat.color}; font-size: 18px;">${getIconText(stat.title)}</span>`;

      const cardTitle = document.createElement('h3');
      cardTitle.style.margin = '0';
      cardTitle.style.fontSize = '16px';
      cardTitle.style.fontWeight = '600';
      cardTitle.textContent = stat.title;

      cardHeader.appendChild(iconContainer);
      cardHeader.appendChild(cardTitle);

      const valueContainer = document.createElement('div');
      valueContainer.style.display = 'flex';
      valueContainer.style.alignItems = 'baseline';
      valueContainer.style.gap = '8px';
      valueContainer.style.marginBottom = '8px';

      const value = document.createElement('span');
      value.style.fontSize = '24px';
      value.style.fontWeight = 'bold';
      value.style.color = '#1f2937';
      value.textContent = stat.value;

      valueContainer.appendChild(value);

      if (stat.change) {
        const changeBadge = document.createElement('span');
        changeBadge.style.background =
          stat.changeType === 'increase' ? '#10B981' : '#EF4444';
        changeBadge.style.color = 'white';
        changeBadge.style.padding = '2px 8px';
        changeBadge.style.borderRadius = '4px';
        changeBadge.style.fontSize = '12px';
        changeBadge.textContent = stat.change;
        valueContainer.appendChild(changeBadge);
      }

      const description = document.createElement('p');
      description.style.margin = '0';
      description.style.fontSize = '14px';
      description.style.color = '#6b7280';
      description.textContent = stat.description;

      statCard.appendChild(cardHeader);
      statCard.appendChild(valueContainer);
      statCard.appendChild(description);
      statsGrid.appendChild(statCard);
    });

    statsSection.appendChild(statsTitle);
    statsSection.appendChild(statsGrid);
    container.appendChild(statsSection);

    // 资源利用率
    const resourceSection = document.createElement('div');
    resourceSection.style.marginBottom = '40px';

    const resourceTitle = document.createElement('h2');
    resourceTitle.style.fontSize = '20px';
    resourceTitle.style.color = '#374151';
    resourceTitle.style.marginBottom = '20px';
    resourceTitle.style.borderBottom = '2px solid #e5e7eb';
    resourceTitle.style.paddingBottom = '10px';
    resourceTitle.textContent = '资源利用率';

    const resourceGrid = document.createElement('div');
    resourceGrid.style.display = 'grid';
    resourceGrid.style.gridTemplateColumns = 'repeat(2, 1fr)';
    resourceGrid.style.gap = '20px';

    // 进度条卡片
    const progressCard = document.createElement('div');
    progressCard.style.border = '1px solid #e5e7eb';
    progressCard.style.borderRadius = '8px';
    progressCard.style.padding = '20px';
    progressCard.style.background = '#f9fafb';

    const progressTitle = document.createElement('h3');
    progressTitle.style.margin = '0 0 20px 0';
    progressTitle.style.fontSize = '16px';
    progressTitle.style.fontWeight = '600';
    progressTitle.style.display = 'flex';
    progressTitle.style.alignItems = 'center';
    progressTitle.innerHTML =
      '<span style="margin-right: 8px;">📊</span>资源使用情况';

    const progressContainer = document.createElement('div');

    resourceData.forEach((resource) => {
      const resourceItem = document.createElement('div');
      resourceItem.style.marginBottom = '16px';

      const resourceHeader = document.createElement('div');
      resourceHeader.style.display = 'flex';
      resourceHeader.style.justifyContent = 'space-between';
      resourceHeader.style.alignItems = 'center';
      resourceHeader.style.marginBottom = '8px';

      const resourceName = document.createElement('span');
      resourceName.style.fontWeight = '500';
      resourceName.textContent = resource.name;

      const resourceDesc = document.createElement('span');
      resourceDesc.style.fontSize = '14px';
      resourceDesc.style.color = '#6b7280';
      resourceDesc.textContent = resource.description;

      resourceHeader.appendChild(resourceName);
      resourceHeader.appendChild(resourceDesc);

      const progressBar = document.createElement('div');
      progressBar.style.background = 'rgba(242, 243, 245, 0.4)';
      progressBar.style.borderRadius = '4px';
      progressBar.style.height = '8px';
      progressBar.style.overflow = 'hidden';

      const progressFill = document.createElement('div');
      progressFill.style.background = '#165DFF';
      progressFill.style.height = '100%';
      progressFill.style.width = `${resource.value}%`;
      progressFill.style.borderRadius = '4px';

      const progressValue = document.createElement('div');
      progressValue.style.textAlign = 'right';
      progressValue.style.marginTop = '4px';
      progressValue.style.fontSize = '14px';
      progressValue.style.color = '#6b7280';
      progressValue.textContent = `${resource.value}%`;

      progressBar.appendChild(progressFill);
      resourceItem.appendChild(resourceHeader);
      resourceItem.appendChild(progressBar);
      resourceItem.appendChild(progressValue);
      progressContainer.appendChild(resourceItem);
    });

    progressCard.appendChild(progressTitle);
    progressCard.appendChild(progressContainer);
    resourceGrid.appendChild(progressCard);

    // 柱状图卡片
    const chartCard = document.createElement('div');
    chartCard.style.border = '1px solid #e5e7eb';
    chartCard.style.borderRadius = '8px';
    chartCard.style.padding = '20px';
    chartCard.style.background = '#f9fafb';

    const chartTitle = document.createElement('h3');
    chartTitle.style.margin = '0 0 20px 0';
    chartTitle.style.fontSize = '16px';
    chartTitle.style.fontWeight = '600';
    chartTitle.style.display = 'flex';
    chartTitle.style.alignItems = 'center';
    chartTitle.innerHTML =
      '<span style="margin-right: 8px;">📈</span>资源使用趋势';

    // SVG分组柱状图
    const barSvgWidth = 400;
    const barSvgHeight = 200;
    const barPadding = 40;
    const groupWidth = 48;
    const barWidth = 12;
    const barGap = 6;
    const groupGap = 32;
    const maxBarValue = Math.max(
      ...barChartData.map((item) =>
        Math.max(item.完成, item.运行中, item.中断),
      ),
    );
    const barColors = ['#10B981', '#3B82F6', '#EF4444'];
    const barKeys = ['完成', '运行中', '中断'];
    const barLabels = ['完成', '运行中', '中断'];

    // 计算每组的x坐标
    const groupCount = barChartData.length;
    const totalGroupWidth =
      groupCount * groupWidth + (groupCount - 1) * groupGap;
    const startX = (barSvgWidth - totalGroupWidth) / 2;

    let barGroupsSvg = '';
    barChartData.forEach((item, groupIdx) => {
      const groupX = startX + groupIdx * (groupWidth + groupGap);
      barKeys.forEach((key, barIdx) => {
        const value = (item as any)[key];
        const barHeight =
          (value / maxBarValue) * (barSvgHeight - 2 * barPadding);
        const x = groupX + barIdx * (barWidth + barGap);
        const y = barSvgHeight - barPadding - barHeight;
        barGroupsSvg += `<rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" fill="${barColors[barIdx]}" rx="2" />`;
      });
      // 组标签
      barGroupsSvg += `<text x="${groupX + groupWidth / 2}" y="${barSvgHeight - barPadding + 18}" font-size="12" fill="#333" text-anchor="middle">${item.name}</text>`;
    });

    // 图例
    const legendSvg = barLabels
      .map((label, idx) => {
        return `<g><rect x="${20 + idx * 80}" y="${barSvgHeight - 10}" width="12" height="12" fill="${barColors[idx]}" rx="2" />
      <text x="${36 + idx * 80}" y="${barSvgHeight + 0}" font-size="12" fill="#333">${label}</text></g>`;
      })
      .join('');

    // Y轴刻度线
    const yTicks = 4;
    let yAxisSvg = '';
    for (let i = 0; i <= yTicks; i++) {
      const t = i / yTicks;
      const y = barPadding + (barSvgHeight - 2 * barPadding) * (1 - t);
      const value = Math.round(maxBarValue * t);
      yAxisSvg += `<line x1="${barPadding}" y1="${y}" x2="${barSvgWidth - barPadding}" y2="${y}" stroke="#e5e7eb" stroke-width="1" />
      <text x="${barPadding - 10}" y="${y + 4}" font-size="12" fill="#888" text-anchor="end">${value}</text>`;
    }

    const barSvg = `
      <svg width="${barSvgWidth}" height="${barSvgHeight + 30}" style="background:#fff;">
        <g>
          ${yAxisSvg}
          ${barGroupsSvg}
        </g>
        ${legendSvg}
      </svg>
    `;
    const chartContainer = document.createElement('div');
    chartContainer.style.display = 'flex';
    chartContainer.style.justifyContent = 'center';
    chartContainer.innerHTML = barSvg;

    chartCard.appendChild(chartTitle);
    chartCard.appendChild(chartContainer);
    resourceGrid.appendChild(chartCard);

    resourceSection.appendChild(resourceTitle);
    resourceSection.appendChild(resourceGrid);
    container.appendChild(resourceSection);

    // 任务视图
    const taskSection = document.createElement('div');
    taskSection.style.marginBottom = '40px';

    const taskTitle = document.createElement('h2');
    taskTitle.style.fontSize = '20px';
    taskTitle.style.color = '#374151';
    taskTitle.style.marginBottom = '20px';
    taskTitle.style.borderBottom = '2px solid #e5e7eb';
    taskTitle.style.paddingBottom = '10px';
    taskTitle.textContent = '任务视图';

    const taskGrid = document.createElement('div');
    taskGrid.style.display = 'grid';
    taskGrid.style.gridTemplateColumns = 'repeat(2, 1fr)';
    taskGrid.style.gap = '20px';

    // 任务列表卡片
    const taskListCard = document.createElement('div');
    taskListCard.style.border = '1px solid #e5e7eb';
    taskListCard.style.borderRadius = '8px';
    taskListCard.style.padding = '20px';
    taskListCard.style.background = '#f9fafb';

    const taskListTitle = document.createElement('h3');
    taskListTitle.style.margin = '0 0 20px 0';
    taskListTitle.style.fontSize = '16px';
    taskListTitle.style.fontWeight = '600';
    taskListTitle.style.display = 'flex';
    taskListTitle.style.alignItems = 'center';
    taskListTitle.innerHTML =
      '<span style="margin-right: 8px;">⚡</span>当前任务';

    const taskListContainer = document.createElement('div');

    taskList.forEach((task, index) => {
      const taskItem = document.createElement('div');
      taskItem.style.display = 'flex';
      taskItem.style.alignItems = 'center';
      taskItem.style.justifyContent = 'space-between';
      taskItem.style.padding = '12px';
      taskItem.style.border = '1px solid #e5e7eb';
      taskItem.style.borderRadius = '6px';
      taskItem.style.background = 'white';
      taskItem.style.marginBottom = '12px';

      const taskInfo = document.createElement('div');

      const taskName = document.createElement('h4');
      taskName.style.margin = '0';
      taskName.style.fontSize = '14px';
      taskName.style.fontWeight = '500';
      taskName.textContent = task.name;

      const taskId = document.createElement('p');
      taskId.style.margin = '4px 0 0 0';
      taskId.style.fontSize = '12px';
      taskId.style.color = '#6b7280';
      taskId.textContent = `任务ID: ${index + 1}`;

      const taskStatus = document.createElement('span');
      // 根据状态颜色类名设置实际颜色
      const statusColor = task.statusColor.includes('bg-blue')
        ? '#3B82F6'
        : task.statusColor.includes('bg-orange')
          ? '#F97316'
          : task.statusColor.includes('bg-green')
            ? '#10B981'
            : task.statusColor.includes('bg-red')
              ? '#EF4444'
              : '#6B7280';
      taskStatus.style.background = statusColor;
      taskStatus.style.color = 'white';
      taskStatus.style.padding = '4px 8px';
      taskStatus.style.borderRadius = '4px';
      taskStatus.style.fontSize = '12px';
      taskStatus.style.fontWeight = '500';
      taskStatus.textContent = task.status;

      taskInfo.appendChild(taskName);
      taskInfo.appendChild(taskId);
      taskItem.appendChild(taskInfo);
      taskItem.appendChild(taskStatus);
      taskListContainer.appendChild(taskItem);
    });

    taskListCard.appendChild(taskListTitle);
    taskListCard.appendChild(taskListContainer);
    taskGrid.appendChild(taskListCard);

    // 趋势图卡片
    const trendCard = document.createElement('div');
    trendCard.style.border = '1px solid #e5e7eb';
    trendCard.style.borderRadius = '8px';
    trendCard.style.padding = '20px';
    trendCard.style.background = '#f9fafb';

    const trendTitle = document.createElement('h3');
    trendTitle.style.margin = '0 0 20px 0';
    trendTitle.style.fontSize = '16px';
    trendTitle.style.fontWeight = '600';
    trendTitle.style.display = 'flex';
    trendTitle.style.alignItems = 'center';
    trendTitle.innerHTML =
      '<span style="margin-right: 8px;">📊</span>任务完成趋势';

    // SVG折线图
    const svgWidth = 400;
    const svgHeight = 200;
    const padding = 40;
    const points = chartData.map((item, idx) => {
      const x =
        padding + (svgWidth - 2 * padding) * (idx / (chartData.length - 1));
      const maxValue = Math.max(...chartData.map((d) => d.yAxis));
      const minValue = Math.min(...chartData.map((d) => d.yAxis));
      // 纵坐标反向（SVG原点在左上）
      const y =
        svgHeight -
        padding -
        ((item.yAxis - minValue) / (maxValue - minValue || 1)) *
          (svgHeight - 2 * padding);
      return { x, y, label: item.xAxis, value: item.yAxis };
    });
    // 折线polyline points
    const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');

    // SVG字符串
    const svg = `
      <svg width="${svgWidth}" height="${svgHeight}" style="background:#fff;">
        <g>
          <!-- 横向网格线和Y轴刻度 -->
          ${[0, 0.25, 0.5, 0.75, 1]
            .map((t) => {
              const y = padding + (svgHeight - 2 * padding) * (1 - t);
              const value = Math.round(
                (Math.max(...chartData.map((d) => d.yAxis)) -
                  Math.min(...chartData.map((d) => d.yAxis))) *
                  t +
                  Math.min(...chartData.map((d) => d.yAxis)),
              );
              return `<line x1="${padding}" y1="${y}" x2="${svgWidth - padding}" y2="${y}" stroke="#e5e7eb" stroke-width="1" />
            <text x="${padding - 10}" y="${y + 4}" font-size="12" fill="#888" text-anchor="end">${value}</text>`;
            })
            .join('')}
          <!-- 折线 -->
          <polyline fill="none" stroke="#3B82F6" stroke-width="3" points="${polylinePoints}" />
          <!-- 数据点 -->
          ${points.map((p) => `<circle cx="${p.x}" cy="${p.y}" r="4" fill="#3B82F6" />`).join('')}
          <!-- X轴标签 -->
          ${points.map((p) => `<text x="${p.x}" y="${svgHeight - padding + 18}" font-size="12" fill="#333" text-anchor="middle">${p.label}</text>`).join('')}
        </g>
      </svg>
    `;
    const trendContainer = document.createElement('div');
    trendContainer.style.display = 'flex';
    trendContainer.style.justifyContent = 'center';
    trendContainer.innerHTML = svg;

    trendCard.appendChild(trendTitle);
    trendCard.appendChild(trendContainer);
    taskGrid.appendChild(trendCard);

    taskSection.appendChild(taskTitle);
    taskSection.appendChild(taskGrid);
    container.appendChild(taskSection);

    // 性能数据散点图部分
    const performanceSection = document.createElement('div');
    performanceSection.style.marginTop = '40px';

    const performanceTitle = document.createElement('h2');
    performanceTitle.style.fontSize = '20px';
    performanceTitle.style.color = '#374151';
    performanceTitle.style.marginBottom = '20px';
    performanceTitle.style.borderBottom = '2px solid #e5e7eb';
    performanceTitle.style.paddingBottom = '10px';
    performanceTitle.textContent = '性能数据散点图';

    const performanceCard = document.createElement('div');
    performanceCard.style.border = '1px solid #e5e7eb';
    performanceCard.style.borderRadius = '8px';
    performanceCard.style.padding = '20px';
    performanceCard.style.background = '#f9fafb';

    const performanceCardTitle = document.createElement('h3');
    performanceCardTitle.style.margin = '0 0 20px 0';
    performanceCardTitle.style.fontSize = '16px';
    performanceCardTitle.style.fontWeight = '600';
    performanceCardTitle.style.display = 'flex';
    performanceCardTitle.style.alignItems = 'center';
    performanceCardTitle.innerHTML =
      '<span style="margin-right: 8px;">📈</span>性能数据散点图';

    // 创建散点图SVG
    const scatterSvgWidth = 500;
    const scatterSvgHeight = 300;
    const scatterPadding = 60;
    const chartWidth = scatterSvgWidth - 2 * scatterPadding;
    const chartHeight = scatterSvgHeight - 2 * scatterPadding;

    // 计算数据范围
    const maxCpu = Math.max(...performanceScatterData.map((d) => d.cpu));
    const minCpu = Math.min(...performanceScatterData.map((d) => d.cpu));
    const maxMemory = Math.max(...performanceScatterData.map((d) => d.memory));
    const minMemory = Math.min(...performanceScatterData.map((d) => d.memory));
    const maxResponseTime = Math.max(
      ...performanceScatterData.map((d) => d.responseTime),
    );
    const minResponseTime = Math.min(
      ...performanceScatterData.map((d) => d.responseTime),
    );

    // 创建散点
    const scatterPoints = performanceScatterData.map((item) => {
      const x =
        scatterPadding + (chartWidth * (item.cpu - minCpu)) / (maxCpu - minCpu);
      const y =
        scatterSvgHeight -
        scatterPadding -
        (chartHeight * (item.memory - minMemory)) / (maxMemory - minMemory);
      const radius =
        4 +
        (8 * (item.responseTime - minResponseTime)) /
          (maxResponseTime - minResponseTime);
      return { x, y, radius, item };
    });

    // 创建SVG字符串
    const scatterSvg = `
      <svg width="${scatterSvgWidth}" height="${scatterSvgHeight}" style="background:#fff;">
        <defs>
          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="1" dy="1" stdDeviation="2" flood-color="#000" flood-opacity="0.2"/>
          </filter>
        </defs>
        
        <!-- 背景网格 -->
        <g stroke="#e5e7eb" stroke-width="1" opacity="0.5">
          ${Array.from({ length: 5 }, (_, i) => {
            const x = scatterPadding + (chartWidth * i) / 4;
            return `<line x1="${x}" y1="${scatterPadding}" x2="${x}" y2="${scatterSvgHeight - scatterPadding}" />`;
          }).join('')}
          ${Array.from({ length: 5 }, (_, i) => {
            const y = scatterPadding + (chartHeight * i) / 4;
            return `<line x1="${scatterPadding}" y1="${y}" x2="${scatterSvgWidth - scatterPadding}" y2="${y}" />`;
          }).join('')}
        </g>
        
        <!-- 坐标轴 -->
        <g stroke="#374151" stroke-width="2">
          <line x1="${scatterPadding}" y1="${scatterPadding}" x2="${scatterPadding}" y2="${scatterSvgHeight - scatterPadding}" />
          <line x1="${scatterPadding}" y1="${scatterSvgHeight - scatterPadding}" x2="${scatterSvgWidth - scatterPadding}" y2="${scatterSvgHeight - scatterPadding}" />
        </g>
        
        <!-- 散点 -->
        ${scatterPoints
          .map(
            (point) => `
          <circle 
            cx="${point.x}" 
            cy="${point.y}" 
            r="${point.radius}" 
            fill="#8884d8" 
            opacity="0.7"
            filter="url(#shadow)"
          />
        `,
          )
          .join('')}
        
        <!-- X轴标签 -->
        <g font-size="12" fill="#374151" text-anchor="middle">
          ${Array.from({ length: 5 }, (_, i) => {
            const x = scatterPadding + (chartWidth * i) / 4;
            const value = Math.round(minCpu + ((maxCpu - minCpu) * i) / 4);
            return `<text x="${x}" y="${scatterSvgHeight - scatterPadding + 20}">${value}%</text>`;
          }).join('')}
        </g>
        
        <!-- Y轴标签 -->
        <g font-size="12" fill="#374151" text-anchor="end">
          ${Array.from({ length: 5 }, (_, i) => {
            const y = scatterSvgHeight - scatterPadding - (chartHeight * i) / 4;
            const value = Math.round(
              minMemory + ((maxMemory - minMemory) * i) / 4,
            );
            return `<text x="${scatterPadding - 10}" y="${y + 4}">${value}%</text>`;
          }).join('')}
        </g>
        
        <!-- 标题 -->
        <text x="${scatterSvgWidth / 2}" y="20" font-size="16" font-weight="600" text-anchor="middle" fill="#374151">
          性能数据散点图
        </text>
        
        <!-- 轴标题 -->
        <text x="${scatterSvgWidth / 2}" y="${scatterSvgHeight - 10}" font-size="12" text-anchor="middle" fill="#6b7280">
          CPU使用率 (%)
        </text>
        <text x="20" y="${scatterSvgHeight / 2}" font-size="12" text-anchor="middle" fill="#6b7280" transform="rotate(-90, 20, ${scatterSvgHeight / 2})">
          内存使用率 (%)
        </text>
      </svg>
    `;

    const scatterContainer = document.createElement('div');
    scatterContainer.style.display = 'flex';
    scatterContainer.style.justifyContent = 'center';
    scatterContainer.style.marginTop = '20px';
    scatterContainer.innerHTML = scatterSvg;

    performanceCard.appendChild(performanceCardTitle);
    performanceCard.appendChild(scatterContainer);
    performanceSection.appendChild(performanceTitle);
    performanceSection.appendChild(performanceCard);
    container.appendChild(performanceSection);

    // 饼图卡片
    const pieChartSection = document.createElement('div');
    pieChartSection.style.marginTop = '40px';

    const pieChartTitle = document.createElement('h2');
    pieChartTitle.style.fontSize = '20px';
    pieChartTitle.style.color = '#374151';
    pieChartTitle.style.marginBottom = '20px';
    pieChartTitle.style.borderBottom = '2px solid #e5e7eb';
    pieChartTitle.style.paddingBottom = '10px';
    pieChartTitle.textContent = '任务类型分布';

    const pieChartCard = document.createElement('div');
    pieChartCard.style.border = '1px solid #e5e7eb';
    pieChartCard.style.borderRadius = '8px';
    pieChartCard.style.padding = '20px';
    pieChartCard.style.background = '#f9fafb';

    const pieChartCardTitle = document.createElement('h3');
    pieChartCardTitle.style.margin = '0 0 20px 0';
    pieChartCardTitle.style.fontSize = '16px';
    pieChartCardTitle.style.fontWeight = '600';
    pieChartCardTitle.style.display = 'flex';
    pieChartCardTitle.style.alignItems = 'center';
    pieChartCardTitle.innerHTML =
      '<span style="margin-right: 8px;">📊</span>任务类型分布';

    // 创建饼图SVG
    const pieSvgWidth = 400;
    const pieSvgHeight = 300;
    const centerX = pieSvgWidth / 2;
    const centerY = pieSvgHeight / 2;
    const radius = Math.min(pieSvgWidth, pieSvgHeight) / 2 - 60;

    // 计算总数值
    const total = pieChartData.reduce((sum, item) => sum + item.value, 0);

    // 创建扇形路径
    let currentAngle = 0;
    const pieSlices = pieChartData.map((item) => {
      const sliceAngle = (item.value / total) * 2 * Math.PI;
      const startAngle = currentAngle;
      const endAngle = currentAngle + sliceAngle;

      const x1 = centerX + radius * Math.cos(startAngle);
      const y1 = centerY + radius * Math.sin(startAngle);
      const x2 = centerX + radius * Math.cos(endAngle);
      const y2 = centerY + radius * Math.sin(endAngle);

      const largeArcFlag = sliceAngle > Math.PI ? 1 : 0;

      const pathData = [
        `M ${centerX} ${centerY}`,
        `L ${x1} ${y1}`,
        `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
        'Z',
      ].join(' ');

      currentAngle = endAngle;

      return {
        pathData,
        color: item.color,
        name: item.name,
        value: item.value,
        percentage: item.percentage,
      };
    });

    // 创建SVG字符串
    const pieSvg = `
      <svg width="${pieSvgWidth}" height="${pieSvgHeight}" style="background:#fff;">
        <defs>
          <filter id="pieShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="1" dy="1" stdDeviation="2" flood-color="#000" flood-opacity="0.2"/>
          </filter>
        </defs>
        
        <!-- 饼图扇形 -->
        ${pieSlices
          .map(
            (slice, index) => `
          <path 
            d="${slice.pathData}" 
            fill="${slice.color}" 
            opacity="0.8"
            filter="url(#pieShadow)"
          />
        `,
          )
          .join('')}
        
        <!-- 中心圆 -->
        <circle cx="${centerX}" cy="${centerY}" r="${radius * 0.3}" fill="white" opacity="0.9" />
        
        <!-- 图例 -->
        <g font-size="12" fill="#374151">
          ${pieSlices
            .map((slice, index) => {
              const legendX = 20;
              const legendY = 20 + index * 20;
              return `
              <rect x="${legendX}" y="${legendY - 8}" width="12" height="12" fill="${slice.color}" />
              <text x="${legendX + 20}" y="${legendY}" font-size="11">${slice.name}: ${slice.percentage}</text>
            `;
            })
            .join('')}
        </g>
        
        <!-- 标题 -->
        <text x="${pieSvgWidth / 2}" y="20" font-size="16" font-weight="600" text-anchor="middle" fill="#374151">
          任务类型分布
        </text>
      </svg>
    `;

    const pieChartContainer = document.createElement('div');
    pieChartContainer.style.display = 'flex';
    pieChartContainer.style.justifyContent = 'center';
    pieChartContainer.style.marginTop = '20px';
    pieChartContainer.innerHTML = pieSvg;

    pieChartCard.appendChild(pieChartCardTitle);
    pieChartCard.appendChild(pieChartContainer);
    pieChartSection.appendChild(pieChartTitle);
    pieChartSection.appendChild(pieChartCard);
    container.appendChild(pieChartSection);

    // 页脚
    const footer = document.createElement('div');
    footer.style.marginTop = '40px';
    footer.style.paddingTop = '20px';
    footer.style.borderTop = '1px solid #e5e7eb';
    footer.style.textAlign = 'center';
    footer.style.color = '#6b7280';
    footer.style.fontSize = '12px';

    const footerText = document.createElement('p');
    footerText.style.margin = '0';
    footerText.textContent = '本报告由系统自动生成，数据仅供参考';

    footer.appendChild(footerText);
    container.appendChild(footer);
  };

  // 根据标题获取图标文本
  const getIconText = (title: string) => {
    const iconMap: Record<string, string> = {
      任务完成: '✅',
      任务运行中: '🔄',
      任务中断: '⏸️',
    };
    return iconMap[title] || '📊';
  };

  return (
    <Button type="primary" onClick={handleExportPDF} disabled={isExporting}>
      <div className="flex items-center">
        <Download className="w-4 h-4 mr-2" />
        {isExporting ? '导出中...' : '导出报告'}
      </div>
    </Button>
  );
};

export default PdfExport;
