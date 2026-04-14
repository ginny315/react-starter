import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

interface PieChartProps {
  data: Array<{
    name: string;
    value: number;
  }>;
  colors?: string[];
  width?: number | `${number}%`;
  height?: number | `${number}%`;
}

const DEFAULT_COLORS = [
  '#165DFF',
  '#00C5DC',
  '#18A058',
  '#F5A623',
  '#E64545',
  '#8B5CF6',
  '#EC4899',
  '#6366F1',
];

export const PieChartComponent = ({
  data,
  colors = DEFAULT_COLORS,
  width = '100%',
  height = '100%',
}: PieChartProps) => {
  return (
    <ResponsiveContainer width={width} height={height}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={true}
          label={({ name, percent }) => {
            const pct = percent as number;
            return `${name} ${(pct * 100).toFixed(0)}%`;
          }}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((_entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default PieChartComponent;
