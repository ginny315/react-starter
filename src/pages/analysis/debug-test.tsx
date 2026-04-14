import { LineChartComponent } from '@/components/line-chart';
import { PieChartComponent } from '@/components/pie-chart';
import { ScatterChartComponent } from '@/components/scatter-chart';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

// 测试数据
const testLineData = [
  { name: '1月', value: 120 },
  { name: '2月', value: 180 },
  { name: '3月', value: 150 },
  { name: '4月', value: 220 },
  { name: '5月', value: 280 },
  { name: '6月', value: 320 },
];

const testPieData = [
  { name: '类型A', value: 25 },
  { name: '类型B', value: 20 },
  { name: '类型C', value: 18 },
  { name: '类型D', value: 15 },
  { name: '类型E', value: 12 },
  { name: '类型F', value: 10 },
];

const testScatterData = [
  { x: 25, y: 30, z: 120 },
  { x: 45, y: 60, z: 180 },
  { x: 35, y: 40, z: 150 },
  { x: 60, y: 80, z: 220 },
  { x: 20, y: 25, z: 100 },
];

const testBarData = [
  { name: 'CPU', 完成: 85, 运行中: 15, 中断: 5 },
  { name: 'GPU', 完成: 92, 运行中: 8, 中断: 2 },
];

export default function DebugTest() {
  return (
    <div style={{ padding: '20px', background: '#f5f5f5' }}>
      <h1>图表调试测试页面</h1>

      <div style={{ marginBottom: '40px' }}>
        <h2>1. 折线图测试</h2>
        <div style={{ height: '300px', background: 'white', padding: '20px', border: '1px solid #ddd' }}>
          <LineChartComponent data={testLineData} />
        </div>
      </div>

      <div style={{ marginBottom: '40px' }}>
        <h2>2. 饼图测试</h2>
        <div style={{ height: '400px', background: 'white', padding: '20px', border: '1px solid #ddd' }}>
          <PieChartComponent data={testPieData} />
        </div>
      </div>

      <div style={{ marginBottom: '40px' }}>
        <h2>3. 散点图测试</h2>
        <div style={{ height: '400px', background: 'white', padding: '20px', border: '1px solid #ddd' }}>
          <ScatterChartComponent data={testScatterData} />
        </div>
      </div>

      <div style={{ marginBottom: '40px' }}>
        <h2>4. 柱状图测试 (Recharts原生)</h2>
        <div style={{ height: '300px', background: 'white', padding: '20px', border: '1px solid #ddd' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={testBarData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="完成" fill="#10B981" />
              <Bar dataKey="运行中" fill="#3B82F6" />
              <Bar dataKey="中断" fill="#EF4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ background: 'white', padding: '20px', border: '1px solid #ddd' }}>
        <h3>调试信息</h3>
        <p>如果图表不显示，请检查：</p>
        <ol>
          <li>浏览器控制台是否有错误</li>
          <li>网络面板是否成功加载了 recharts 库</li>
          <li>图表容器是否有明确的高度</li>
          <li>数据格式是否正确</li>
        </ol>
      </div>
    </div>
  );
}
