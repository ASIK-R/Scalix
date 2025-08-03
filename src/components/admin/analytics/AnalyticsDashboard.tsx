import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Button } from '../../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { Users, ShoppingCart, DollarSign, TrendingUp } from 'lucide-react';
import LineChart from './LineChart';
import BarChart from './BarChart';
import PieChart from './PieChart';
import MetricsCard from './MetricsCard';
import { getAnalyticsData, prepareChartData } from '../../../lib/firebase/analytics';
import type { AnalyticsData } from '../../../lib/firebase/analytics';
import type { AnalyticsMetric, LineChartData, BarChartData, PieChartData } from './types';

const AnalyticsDashboard: React.FC = () => {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, [dateRange, fetchData]);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const endDate = new Date();
      const startDate = new Date();
      
      switch (dateRange) {
        case '7d':
          startDate.setDate(endDate.getDate() - 7);
          break;
        case '30d':
          startDate.setDate(endDate.getDate() - 30);
          break;
        case '90d':
          startDate.setDate(endDate.getDate() - 90);
          break;
        case '1y':
          startDate.setFullYear(endDate.getFullYear() - 1);
          break;
      }
      
      const data = await getAnalyticsData(startDate, endDate);
      setAnalyticsData(data);
    } catch (err) {
      setError('Failed to fetch analytics data');
      console.error('Error fetching analytics data:', err);
    } finally {
      setLoading(false);
    }
  }, [dateRange]);

  const getMetrics = (): AnalyticsMetric[] => {
    if (!analyticsData) return [];

    return [
      {
        title: 'Total Users',
        value: analyticsData.userSignups.length.toLocaleString(),
        change: 12.5,
        changeType: 'increase',
        icon: Users
      },
      {
        title: 'Total Orders',
        value: analyticsData.revenueMetrics.totalOrders.toLocaleString(),
        change: 8.2,
        changeType: 'increase',
        icon: ShoppingCart
      },
      {
        title: 'Total Revenue',
        value: `$${analyticsData.revenueMetrics.totalRevenue.toLocaleString()}`,
        change: 15.3,
        changeType: 'increase',
        icon: DollarSign
      },
      {
        title: 'Avg Order Value',
        value: `$${analyticsData.revenueMetrics.averageOrderValue.toFixed(2)}`,
        change: 3.1,
        changeType: 'increase',
        icon: TrendingUp
      }
    ];
  };

  const getSignupChartData = (): LineChartData[] => {
    if (!analyticsData) return [];
    return prepareChartData(analyticsData.userSignups, 'day').map(item => ({
      name: item.date,
      value: item.count,
      date: item.date
    }));
  };

  const getRevenueChartData = (): BarChartData[] => {
    if (!analyticsData) return [];
    return prepareChartData(analyticsData.orders, 'day').map(item => ({
      name: item.date,
      value: item.value
    }));
  };

  const getOrderStatusData = (): PieChartData[] => {
    if (!analyticsData) return [];
    
    const statusCounts = analyticsData.orders.reduce((acc, order) => {
      acc[order.status] = (acc[order.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(statusCounts).map(([status, count]) => ({
      name: status,
      value: count
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading analytics data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <div className="text-lg text-red-500">{error}</div>
        <Button onClick={fetchData}>Retry</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
        <Select value={dateRange} onValueChange={(value: string) => setDateRange(value)}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
            <SelectItem value="1y">Last year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {getMetrics().map((metric, index) => (
          <MetricsCard key={index} metric={metric} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Signups Line Chart */}
        <Card>
          <CardHeader>
            <CardTitle>User Signups Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <LineChart
              data={getSignupChartData()}
              height={300}
              lineColor="#3b82f6"
              xAxisKey="name"
              yAxisKey="value"
            />
          </CardContent>
        </Card>

        {/* Revenue Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Daily Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChart
              data={getRevenueChartData()}
              height={300}
              barColor="#10b981"
              xAxisKey="name"
              yAxisKey="value"
            />
          </CardContent>
        </Card>
      </div>

      {/* Order Status Pie Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Order Status Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center">
            <PieChart
              data={getOrderStatusData()}
              height={400}
              width={400}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsDashboard;
