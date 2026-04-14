import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

interface LineChartProps {
  data: Array<{
    xAxis?: string;
    yAxis?: number;
    name?: string;
    [key: string]: string | number | undefined;
  }>;
  lines?: Array<{ dataKey: string; color: string; name: string }>;
  width?: number | `${number}%`;
  height?: number | `${number}%`;
}

export const LineChartComponent = ({
  data,
  lines = [
    { dataKey: 'yAxis', color: '#165DFF', name: '数值' }
  ],
  width = '100%',
  height = '100%',
}: LineChartProps) => {
  // 转换数据格式以适配不同的数据结构
  const chartData = data.map(item => ({
    name: item.xAxis || item.name || '',
    value: item.yAxis ?? 0,
    ...item
  }));

  return (
    <ResponsiveContainer width={width} height={height}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="name" stroke="#666" />
        <YAxis stroke="#666" />
        <Tooltip
          contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          }}
        />
        <Legend />
        {lines.map((line) => (
          <Line
            key={line.dataKey}
            type="monotone"
            dataKey={line.dataKey}
            stroke={line.color}
            name={line.name}
            strokeWidth={2}
            dot={{ fill: line.color, r: 4 }}
            activeDot={{ r: 6 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
};

export default LineChartComponent;
