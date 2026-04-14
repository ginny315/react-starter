import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ScatterChartProps {
  data: Array<{
    x: number;
    y: number;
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
  return (
    <ResponsiveContainer width={width} height={height}>
      <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
        <CartesianGrid />
        <XAxis type="number" dataKey="x" name="X轴" />
        <YAxis type="number" dataKey="y" name="Y轴" />
        <Tooltip cursor={{ strokeDasharray: '3 3' }} />
        <Scatter name="数据点" data={data} fill="#165DFF" />
      </ScatterChart>
    </ResponsiveContainer>
  );
};

export default ScatterChartComponent;
