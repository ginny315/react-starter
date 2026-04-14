export const exportLogToCSV = (data: any[]) => {
  if (!data || data.length === 0) {
    return;
  }

  const headers = [
    '操作人',
    '功能模块',
    '操作类型',
    '操作描述',
    '系统响应',
    '操作时间',
  ];

  const csvContent = [
    headers.join(','),
    ...data.map((row) =>
      [
        row.operator,
        row.module,
        row.type,
        row.description,
        row.response,
        row.time,
      ].join(',')
    ),
  ].join('\n');

  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `operation_log_${new Date().getTime()}.csv`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export default exportLogToCSV;
