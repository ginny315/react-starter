import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis } from 'recharts';

interface ScatterChartProps {
  data: Array<{
    cpu?: number;
    memory?: number;
    responseTime?: number;
    taskType?: string;
    x?: number;
    y?: number;
    z?: number;
    name?: string;
  }>;
  width?: number | `${number}%`;
  height?: number | `${number}%`;
}

export const ScatterChartComponent = ({
  data,
  width = '100%',
  height = '100%',
}: ScatterChartProps) => {
  // 转换数据格式以适配不同的数据结构
  const chartData = data.map(item => ({
    x: item.cpu ?? item.x ?? 0,
    y: item.memory ?? item.y ?? 0,
    z: item.responseTime ?? item.z ?? 0,
    name: item.taskType ?? item.name ?? '',
  }));

  return (
    <ResponsiveContainer width={width} height={height}>
      <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis
          type="number"
          dataKey="x"
          name="CPU"
          stroke="#666"
          label={{ value: 'CPU使用率 (%)', position: 'insideBottom', offset: -5 }}
        />
        <YAxis
          type="number"
          dataKey="y"
          name="内存"
          stroke="#666"
          label={{ value: '内存使用率 (%)', angle: -90, position: 'insideLeft' }}
        />
        <ZAxis
          type="number"
          dataKey="z"
          name="响应时间"
          range={[50, 500]}
        />
        <Tooltip
          cursor={{ strokeDasharray: '3 3' }}
          contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          }}
        />
        <Scatter name="任务性能" data={chartData} fill="#8884d8" />
      </ScatterChart>
    </ResponsiveContainer>
  );
};

export default ScatterChartComponent;
