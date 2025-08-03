import React from 'react';
import { createLazyComponent } from '@/components/common/LazyComponentWrapper';

// Lazy load Recharts components to reduce initial bundle size
export const LazyLineChart = createLazyComponent(
  () => import('@/components/admin/analytics/LineChart'),
  {
    loadingText: "Loading chart...",
    className: "min-h-[300px]"
  }
);

export const LazyBarChart = createLazyComponent(
  () => import('@/components/admin/analytics/BarChart'),
  {
    loadingText: "Loading chart...",
    className: "min-h-[300px]"
  }
);

export const LazyPieChart = createLazyComponent(
  () => import('@/components/admin/analytics/PieChart'),
  {
    loadingText: "Loading chart...",
    className: "min-h-[300px]"
  }
);

export const LazyAnalyticsDashboard = createLazyComponent(
  () => import('@/components/admin/analytics/AnalyticsDashboard'),
  {
    loadingText: "Loading analytics...",
    className: "min-h-[400px]"
  }
);

// Lazy load heavy dashboard components
export const LazyOrderHistory = createLazyComponent(
  () => import('@/components/orders/OrderHistory'),
  {
    loadingText: "Loading order history...",
    className: "min-h-[300px]"
  }
);

export const LazyOrderManagement = createLazyComponent(
  () => import('@/components/orders/OrderManagement'),
  {
    loadingText: "Loading order management...",
    className: "min-h-[400px]"
  }
);

// Preload critical components
export const preloadChartComponents = () => {
  import('@/components/admin/analytics/LineChart');
  import('@/components/admin/analytics/BarChart');
  import('@/components/admin/analytics/PieChart');
};

export const preloadDashboardComponents = () => {
  import('@/components/orders/OrderHistory');
  import('@/components/orders/OrderManagement');
  import('@/components/admin/analytics/AnalyticsDashboard');
};
