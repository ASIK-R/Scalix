export interface ChartData {
  name: string;
  value: number;
  date?: string;
  count?: number;
}

export interface LineChartData extends ChartData {
  name: string;
  value: number;
  date: string;
}

export interface BarChartData extends ChartData {
  name: string;
  value: number;
  category?: string;
}

export interface PieChartData extends ChartData {
  name: string;
  value: number;
  fill?: string;
}

export interface ChartProps {
  data: ChartData[];
  width?: number;
  height?: number;
  className?: string;
}

export interface LineChartProps extends ChartProps {
  data: LineChartData[];
  xAxisKey?: string;
  yAxisKey?: string;
  lineColor?: string;
  showGrid?: boolean;
  showTooltip?: boolean;
}

export interface BarChartProps extends ChartProps {
  data: BarChartData[];
  xAxisKey?: string;
  yAxisKey?: string;
  barColor?: string;
  showGrid?: boolean;
  showTooltip?: boolean;
}

export interface PieChartProps extends ChartProps {
  data: PieChartData[];
  showLegend?: boolean;
  showTooltip?: boolean;
  colors?: string[];
}

export interface AnalyticsMetric {
  title: string;
  value: string | number;
  change?: number;
  changeType?: 'increase' | 'decrease' | 'neutral';
  icon?: React.ComponentType<{ className?: string }>;
}
