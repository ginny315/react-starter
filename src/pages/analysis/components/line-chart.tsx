import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

interface LineChartProps {
  data: Array<{
    name: string;
    [key: string]: string | number;
  }>;
  lines?: Array<{ dataKey: string; color: string; name: string }>;
  width?: number | `${number}%`;
  height?: number | `${number}%`;
}

export const LineChartComponent = ({
  data,
  lines = [
    { dataKey: 'value', color: '#165DFF', name: '数值' }
  ],
  width = '100%',
  height = '100%',
}: LineChartProps) => {
  return (
    <ResponsiveContainer width={width} height={height}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        {lines.map((line) => (
          <Line
            key={line.dataKey}
            type="monotone"
            dataKey={line.dataKey}
            stroke={line.color}
            name={line.name}
            strokeWidth={2}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
};

export default LineChartComponent;
