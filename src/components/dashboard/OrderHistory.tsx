import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { 
  Search,
  Filter,
  Download,
  Eye,
  Calendar as CalendarIcon,
  FileText,
  ShoppingBag,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  MoreHorizontal
} from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

interface Order {
  id: string;
  serviceTitle: string;
  category: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled' | 'refunded';
  date: string;
  amount: number;
  currency: string;
  description?: string;
  attachments?: string[];
  estimatedDelivery?: string;
  actualDelivery?: string;
  rating?: number;
  review?: string;
}

interface OrderHistoryProps {
  orders?: Order[];
}

// Mock data for demonstration
const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    serviceTitle: 'Professional Logo Design',
    category: 'Design',
    status: 'completed',
    date: '2024-01-15',
    amount: 1500,
    currency: '৳',
    description: 'Modern minimalist logo for tech startup',
    estimatedDelivery: '2024-01-20',
    actualDelivery: '2024-01-18',
    rating: 5,
    review: 'Excellent work! Very professional and delivered on time.'
  },
  {
    id: 'ORD-002',
    serviceTitle: 'E-commerce Website Development',
    category: 'Development',
    status: 'in-progress',
    date: '2024-01-14',
    amount: 25000,
    currency: '৳',
    description: 'Full-stack e-commerce platform with payment integration',
    estimatedDelivery: '2024-02-15'
  },
  {
    id: 'ORD-003',
    serviceTitle: 'Academic Assignment Writing',
    category: 'Writing',
    status: 'pending',
    date: '2024-01-13',
    amount: 800,
    currency: '৳',
    description: 'Research paper on artificial intelligence',
    estimatedDelivery: '2024-01-20'
  },
  {
    id: 'ORD-004',
    serviceTitle: 'Social Media Marketing Campaign',
    category: 'Marketing',
    status: 'completed',
    date: '2024-01-10',
    amount: 3500,
    currency: '৳',
    description: 'Instagram and Facebook marketing for 30 days',
    estimatedDelivery: '2024-01-25',
    actualDelivery: '2024-01-24',
    rating: 4
  },
  {
    id: 'ORD-005',
    serviceTitle: 'Mobile App UI/UX Design',
    category: 'Design',
    status: 'cancelled',
    date: '2024-01-08',
    amount: 2200,
    currency: '৳',
    description: 'Mobile app interface design for iOS and Android'
  }
];

const OrderHistory: React.FC<OrderHistoryProps> = ({ orders = mockOrders }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({});
  const [sortBy, setSortBy] = useState<'date' | 'amount' | 'status'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const handleExportCSV = () => {
    // Logic to export orders as CSV
  };

  const handleExportPDF = () => {
    // Logic to export orders as PDF
  };
  // Filter and sort orders
  const filteredOrders = useMemo(() => {
    const filtered = orders.filter(order => {
      const matchesSearch = order.serviceTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           order.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
      const matchesCategory = categoryFilter === 'all' || order.category === categoryFilter;
      
      let matchesDate = true;
      if (dateRange.from) {
        const orderDate = new Date(order.date);
        matchesDate = orderDate >= dateRange.from;
        if (dateRange.to) {
          matchesDate = matchesDate && orderDate <= dateRange.to;
        }
      }

      return matchesSearch && matchesStatus && matchesCategory && matchesDate;
    });

    // Sort orders
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'date':
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'amount':
          comparison = a.amount - b.amount;
          break;
        case 'status':
          comparison = a.status.localeCompare(b.status);
          break;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [orders, searchTerm, statusFilter, categoryFilter, dateRange, sortBy, sortOrder]);

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'in-progress':
        return <Clock className="h-4 w-4 text-orange-600" />;
      case 'pending':
        return <AlertCircle className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      case 'refunded':
        return <XCircle className="h-4 w-4 text-gray-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'in-progress':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'refunded':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const categories = Array.from(new Set(orders.map(order => order.category)));

  const toggleOrderExpansion = (orderId: string) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <FileText className="h-6 w-6" />
          <h2 className="text-2xl font-bold">Order History</h2>
          <Badge variant="secondary" className="ml-2">
            {filteredOrders.length} orders
          </Badge>
        </div>
        <div className="flex items-center space-x-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm">
                <CalendarIcon className="h-4 w-4 mr-2" />
                Date Range
              </Button>
            </PopoverTrigger>
            <PopoverContent>
              <Calendar
                mode="range"
                selected={{ from: dateRange.from, to: dateRange.to }}
                onSelect={(range) => setDateRange(range || {})}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
          <Button variant="outline" size="sm" onClick={handleExportCSV}>
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
          <Button variant="outline" size="sm" onClick={handleExportPDF}>
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <Filter className="h-5 w-5 mr-2" />
            Filters & Search
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search orders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Status Filter */}
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
                <SelectItem value="refunded">Refunded</SelectItem>
              </SelectContent>
            </Select>

            {/* Category Filter */}
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Date Range */}
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="justify-start text-left">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {dateRange.from ? (
                    dateRange.to ? (
                      `${format(dateRange.from, 'MMM dd')} - ${format(dateRange.to, 'MMM dd')}`
                    ) : (
                      format(dateRange.from, 'MMM dd, yyyy')
                    )
                  ) : (
                    'Pick dates'
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="range"
                  selected={{ from: dateRange.from, to: dateRange.to }}
                  onSelect={(range) => setDateRange(range || {})}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Sort Options */}
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium">Sort by:</span>
            <div className="flex items-center space-x-2">
              <Select value={sortBy} onValueChange={(value: 'date' | 'amount' | 'status') => setSortBy(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Date</SelectItem>
                  <SelectItem value="amount">Amount</SelectItem>
                  <SelectItem value="status">Status</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              >
                {sortOrder === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredOrders.map((order) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="hover:shadow-md transition-shadow duration-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 flex-1">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <ShoppingBag className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold text-foreground truncate">
                            {order.serviceTitle}
                          </h3>
                          <Badge variant="outline" className="text-xs">
                            {order.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {order.id} • {format(new Date(order.date), 'PPP')}
                        </p>
                        <div className="flex items-center space-x-4">
                          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs border ${getStatusColor(order.status)}`}>
                            {getStatusIcon(order.status)}
                            <span className="capitalize">{order.status.replace('-', ' ')}</span>
                          </div>
                          {order.estimatedDelivery && (
                            <span className="text-xs text-muted-foreground">
                              Est. delivery: {format(new Date(order.estimatedDelivery), 'MMM dd')}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-lg font-bold text-foreground">
                          {order.currency}{order.amount.toLocaleString()}
                        </div>
                        {order.rating && (
                          <div className="flex items-center text-xs text-muted-foreground">
                            {'★'.repeat(order.rating)}{'☆'.repeat(5 - order.rating)}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 ml-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleOrderExpansion(order.id)}
                      >
                        {expandedOrder === order.id ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  <AnimatePresence>
                    {expandedOrder === order.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <Separator className="my-4" />
                        <div className="space-y-4">
                          {order.description && (
                            <div>
                              <h4 className="font-medium text-sm mb-1">Description</h4>
                              <p className="text-sm text-muted-foreground">{order.description}</p>
                            </div>
                          )}
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-medium text-sm mb-2">Timeline</h4>
                              <div className="space-y-1 text-sm">
                                <div>Order placed: {format(new Date(order.date), 'PPP')}</div>
                                {order.estimatedDelivery && (
                                  <div>Estimated delivery: {format(new Date(order.estimatedDelivery), 'PPP')}</div>
                                )}
                                {order.actualDelivery && (
                                  <div>Delivered: {format(new Date(order.actualDelivery), 'PPP')}</div>
                                )}
                              </div>
                            </div>
                            
                            {order.review && (
                              <div>
                                <h4 className="font-medium text-sm mb-2">Review</h4>
                                <p className="text-sm text-muted-foreground">{order.review}</p>
                              </div>
                            )}
                          </div>

                          <div className="flex justify-end space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </Button>
                            {order.status === 'completed' && !order.review && (
                              <Button size="sm">
                                Rate & Review
                              </Button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredOrders.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium text-lg mb-2">No orders found</h3>
              <p className="text-muted-foreground">
                {searchTerm || statusFilter !== 'all' || categoryFilter !== 'all' 
                  ? 'Try adjusting your filters to see more results.'
                  : "You haven't placed any orders yet. Browse our services to get started!"
                }
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
