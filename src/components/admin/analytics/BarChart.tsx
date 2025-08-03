import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { BarChartProps } from './types';

const BarChart: React.FC<BarChartProps> = ({
  data,
  width = 800,
  height = 400,
  className = '',
  xAxisKey = 'name',
  yAxisKey = 'value',
  barColor = '#8884d8',
  showGrid = true,
  showTooltip = true
}) => {
  return (
    <div className={`bar-chart ${className}`}>
      <ResponsiveContainer width="100%" height={height}>
        <RechartsBarChart
          width={width}
          height={height}
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 20
          }}
        >
          {showGrid && (
            <CartesianGrid 
              strokeDasharray="3 3" 
              className="opacity-30" 
            />
          )}
          <XAxis
            dataKey={xAxisKey}
            tick={{ fontSize: 12 }}
            tickLine={{ stroke: '#e0e0e0' }}
            axisLine={{ stroke: '#e0e0e0' }}
          />
          <YAxis
            tick={{ fontSize: 12 }}
            tickLine={{ stroke: '#e0e0e0' }}
            axisLine={{ stroke: '#e0e0e0' }}
          />
          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                border: 'none',
                borderRadius: '8px',
                color: 'white'
              }}
              labelStyle={{ color: 'white' }}
            />
          )}
          <Legend />
          <Bar
            dataKey={yAxisKey}
            fill={barColor}
            radius={[4, 4, 0, 0]}
          />
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChart;
