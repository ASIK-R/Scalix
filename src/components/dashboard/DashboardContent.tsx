import React, { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { motion } from 'framer-motion';
import { UserProfile } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import {
  User as UserIcon,
  Settings,
  Bell,
  ShoppingBag,
  FileText,
  Heart,
  Star,
  Calendar,
  Activity,
  TrendingUp,
  Clock,
  CreditCard
} from 'lucide-react';
import { cn } from '@/lib/utils';

import { orderService, OrderStats } from '@/services/orderService';
import { Chart } from '@/components/ui/chart';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const initialStats: OrderStats = {
  total: 0,
  pending: 0,
  inProgress: 0,
  completed: 0,
  cancelled: 0,
  totalRevenue: 0,
};

interface DashboardContentProps {
  user: User;
  userProfile: UserProfile | null;
  onViewProfile: () => void;
}

const DashboardContent: React.FC<DashboardContentProps> = ({ user, userProfile, onViewProfile }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [orderStats, setOrderStats] = useState<OrderStats>(initialStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const stats = await orderService.getOrderStats();
        setOrderStats(stats);
      } catch (err) {
        console.error('Failed to fetch order statistics:', err);
        setError('Failed to fetch order statistics');
        toast.error('Failed to fetch order statistics');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const stats = [
    { 
      label: 'Total Orders', 
      value: loading ? 'Loading...' : orderStats.total.toString(), 
      icon: ShoppingBag, 
      color: 'text-blue-600', 
      bgColor: 'bg-blue-50' 
    },
    { 
      label: 'Completed', 
      value: loading ? 'Loading...' : orderStats.completed.toString(), 
      icon: FileText, 
      color: 'text-green-600', 
      bgColor: 'bg-green-50' 
    },
    { 
      label: 'Pending', 
      value: loading ? 'Loading...' : orderStats.pending.toString(), 
      icon: Clock, 
      color: 'text-orange-600', 
      bgColor: 'bg-orange-50' 
    },
    { 
      label: 'Total Revenue', 
      value: loading ? 'Loading...' : `৳${orderStats.totalRevenue.toLocaleString()}`, 
      icon: CreditCard, 
      color: 'text-green-600', 
      bgColor: 'bg-green-50' 
    },
  ];

  const recentOrders = [
    { id: 'ORD-001', service: 'Logo Design', status: 'completed', date: '2024-01-15', amount: '৳1,500' },
    { id: 'ORD-002', service: 'Website Development', status: 'in-progress', date: '2024-01-14', amount: '৳5,000' },
    { id: 'ORD-003', service: 'Assignment Writing', status: 'pending', date: '2024-01-13', amount: '৳300' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-border/50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={user.photoURL || ''} alt={userProfile?.displayName || 'User'} />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {(userProfile?.displayName || user.email || 'U').charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  Welcome back, {userProfile?.displayName || 'User'}!
                </h1>
                <p className="text-muted-foreground">
                  {userProfile?.email || user.email}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
              <Button onClick={onViewProfile} variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Profile
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-1">
                          {stat.label}
                        </p>
                        <p className="text-3xl font-bold text-foreground">
                          {stat.value}
                        </p>
                        {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
                      </div>
                      <div className={cn('p-3 rounded-full', stat.bgColor)}>
                        <IconComponent className={cn('h-6 w-6', stat.color)} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Content Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Orders */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Recent Orders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <ShoppingBag className="h-5 w-5 text-primary" />
                          </div>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{order.service}</p>
                          <p className="text-sm text-muted-foreground">{order.id} • {order.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground">{order.amount}</p>
                        <Badge 
                          variant={order.status === 'completed' ? 'default' : order.status === 'in-progress' ? 'secondary' : 'outline'}
                          className="text-xs"
                        >
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <Separator className="my-4" />
                <Button variant="outline" className="w-full">
                  View All Orders
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="h-5 w-5 mr-2" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full justify-start" variant="outline">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Browse Services
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    Track Orders
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Heart className="h-4 w-4 mr-2" />
                    My Favorites
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <UserIcon className="h-4 w-4 mr-2" />
                    Update Profile
                  </Button>
                </div>
                
                <Separator className="my-4" />                
                
                <div className="space-y-2">
                  <h4 className="font-medium text-sm text-muted-foreground">Account Info</h4>
                  <div className="text-sm space-y-1">
                    <p><span className="font-medium">Member since:</span> {userProfile?.createdAt ? new Date(userProfile.createdAt).toLocaleDateString() : 'N/A'}</p>
                    <p><span className="font-medium">Role:</span> {userProfile?.role || 'User'}</p>
                    <p><span className="font-medium">Status:</span> <Badge variant="secondary" className="text-xs">Active</Badge></p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default DashboardContent;
