import { collection, query, where, orderBy, getDocs, Timestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { logEvent as firebaseLogEvent } from 'firebase/analytics';
import { analytics } from '../firebase';

// TypeScript interfaces for analytics data
export interface UserSignupData {
  id: string;
  email: string;
  createdAt: Timestamp;
  provider: string;
}

export interface OrderData {
  id: string;
  userId: string;
  totalAmount: number;
  status: string;
  createdAt: Timestamp;
  items: OrderItem[];
}

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
  name: string;
}

export interface RevenueMetrics {
  totalRevenue: number;
  monthlyRevenue: number;
  averageOrderValue: number;
  totalOrders: number;
}

export interface AnalyticsData {
  userSignups: UserSignupData[];
  orders: OrderData[];
  revenueMetrics: RevenueMetrics;
}

// Analytics event logging
export const logEvent = (eventName: string, eventParams: object = {}) => {
  if (analytics) {
    firebaseLogEvent(analytics, eventName, eventParams);
  }
};

// Data fetching utilities
export const fetchUserSignups = async (startDate?: Date, endDate?: Date): Promise<UserSignupData[]> => {
  try {
    let q = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
    
    if (startDate) {
      q = query(q, where('createdAt', '>=', Timestamp.fromDate(startDate)));
    }
    
    if (endDate) {
      q = query(q, where('createdAt', '<=', Timestamp.fromDate(endDate)));
    }
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as UserSignupData[];
  } catch (error) {
    console.error('Error fetching user signups:', error);
    return [];
  }
};

export const fetchOrders = async (startDate?: Date, endDate?: Date): Promise<OrderData[]> => {
  try {
    let q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
    
    if (startDate) {
      q = query(q, where('createdAt', '>=', Timestamp.fromDate(startDate)));
    }
    
    if (endDate) {
      q = query(q, where('createdAt', '<=', Timestamp.fromDate(endDate)));
    }
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as OrderData[];
  } catch (error) {
    console.error('Error fetching orders:', error);
    return [];
  }
};

export const calculateRevenueMetrics = (orders: OrderData[]): RevenueMetrics => {
  const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
  const totalOrders = orders.length;
  const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  
  // Calculate monthly revenue (current month)
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const monthlyOrders = orders.filter(order => {
    const orderDate = order.createdAt.toDate();
    return orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear;
  });
  const monthlyRevenue = monthlyOrders.reduce((sum, order) => sum + order.totalAmount, 0);
  
  return {
    totalRevenue,
    monthlyRevenue,
    averageOrderValue,
    totalOrders
  };
};

// Data aggregation functions
export const getAnalyticsData = async (startDate?: Date, endDate?: Date): Promise<AnalyticsData> => {
  const [userSignups, orders] = await Promise.all([
    fetchUserSignups(startDate, endDate),
    fetchOrders(startDate, endDate)
  ]);
  
  const revenueMetrics = calculateRevenueMetrics(orders);
  
  return {
    userSignups,
    orders,
    revenueMetrics
  };
};

// Utility functions for chart data preparation
export const prepareChartData = (data: any[], groupBy: 'day' | 'week' | 'month' = 'day') => {
  // Group data by specified time period
  const grouped = data.reduce((acc, item) => {
    const date = item.createdAt.toDate();
    let key: string;
    
    switch (groupBy) {
      case 'day':
        key = date.toISOString().split('T')[0];
        break;
      case 'week':
        const weekStart = new Date(date);
        weekStart.setDate(date.getDate() - date.getDay());
        key = weekStart.toISOString().split('T')[0];
        break;
      case 'month':
        key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        break;
      default:
        key = date.toISOString().split('T')[0];
    }
    
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(item);
    return acc;
  }, {} as Record<string, any[]>);
  
  return Object.entries(grouped).map(([date, items]) => ({
    date,
    count: items.length,
    value: items.reduce((sum, item) => sum + (item.totalAmount || 1), 0)
  })).sort((a, b) => a.date.localeCompare(b.date));
};
