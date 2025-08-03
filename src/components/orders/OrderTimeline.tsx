import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { OrderTimeline as OrderTimelineType } from '@/types/activity';
import { 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  XCircle, 
  User, 
  Shield, 
  Bot,
  ChevronDown,
  ChevronUp 
} from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface OrderTimelineProps {
  orderId: string;
  timeline?: OrderTimelineType[];
  isLoading?: boolean;
}

const statusIcons = {
  'pending': AlertCircle,
  'confirmed': CheckCircle,
  'in-progress': Clock,
  'completed': CheckCircle,
  'cancelled': XCircle,
  'refunded': XCircle
};

const statusColors = {
  'pending': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'confirmed': 'bg-blue-100 text-blue-800 border-blue-200',
  'in-progress': 'bg-orange-100 text-orange-800 border-orange-200',
  'completed': 'bg-green-100 text-green-800 border-green-200',
  'cancelled': 'bg-red-100 text-red-800 border-red-200',
  'refunded': 'bg-gray-100 text-gray-800 border-gray-200'
};

const roleIcons = {
  'user': User,
  'admin': Shield,
  'system': Bot
};

// Mock timeline data for demonstration
const mockTimeline: OrderTimelineType[] = [
  {
    id: '1',
    orderId: 'ORD-001',
    status: 'pending',
    description: 'Order placed successfully',
    performedBy: 'John Doe',
    performedByRole: 'user',
    metadata: { paymentMethod: 'bkash' },
    createdAt: new Date('2024-01-15T10:00:00Z')
  },
  {
    id: '2',
    orderId: 'ORD-001',
    status: 'confirmed',
    description: 'Order confirmed by admin',
    performedBy: 'Admin',
    performedByRole: 'admin',
    metadata: { estimatedDelivery: '2024-01-20' },
    createdAt: new Date('2024-01-15T11:30:00Z')
  },
  {
    id: '3',
    orderId: 'ORD-001',
    status: 'in-progress',
    description: 'Work started on your order',
    performedBy: 'System',
    performedByRole: 'system',
    createdAt: new Date('2024-01-16T09:00:00Z')
  },
  {
    id: '4',
    orderId: 'ORD-001',
    status: 'completed',
    description: 'Order completed and delivered',
    performedBy: 'Admin',
    performedByRole: 'admin',
    metadata: { deliverables: ['logo.png', 'logo.svg'] },
    createdAt: new Date('2024-01-18T15:45:00Z')
  }
];

const OrderTimeline: React.FC<OrderTimelineProps> = ({ 
  orderId, 
  timeline = mockTimeline, 
  isLoading = false 
}) => {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const sortedTimeline = [...timeline].sort((a, b) => {
    const comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  const toggleExpanded = (itemId: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  const getStatusIcon = (status: string) => {
    const IconComponent = statusIcons[status as keyof typeof statusIcons] || Clock;
    return <IconComponent className="h-4 w-4" />;
  };

  const getRoleIcon = (role: string) => {
    const IconComponent = roleIcons[role as keyof typeof roleIcons] || User;
    return <IconComponent className="h-3 w-3" />;
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Order Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5" />
            <span>Order Timeline</span>
          </CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
          >
            {sortOrder === 'asc' ? (
              <>
                <ChevronUp className="h-4 w-4 mr-1" />
                Oldest First
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4 mr-1" />
                Latest First
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border"></div>
          
          <div className="space-y-6">
            <AnimatePresence>
              {sortedTimeline.map((item, index) => {
                const isExpanded = expandedItems.has(item.id);
                const StatusIcon = statusIcons[item.status as keyof typeof statusIcons] || Clock;
                const RoleIcon = roleIcons[item.performedByRole] || User;
                
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="relative flex items-start space-x-4"
                  >
                    {/* Timeline node */}
                    <div className={`
                      relative z-10 flex items-center justify-center 
                      w-8 h-8 rounded-full border-2 border-background
                      ${statusColors[item.status as keyof typeof statusColors] || 'bg-gray-100 text-gray-800 border-gray-200'}
                    `}>
                      <StatusIcon className="h-4 w-4" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div 
                        className="cursor-pointer"
                        onClick={() => toggleExpanded(item.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Badge 
                              variant="outline" 
                              className={statusColors[item.status as keyof typeof statusColors]}
                            >
                              <span className="capitalize">{item.status.replace('-', ' ')}</span>
                            </Badge>
                            <span className="text-sm font-medium">{item.description}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                            <span>{format(new Date(item.createdAt), 'MMM dd, HH:mm')}</span>
                            {expandedItems.has(item.id) ? (
                              <ChevronUp className="h-3 w-3" />
                            ) : (
                              <ChevronDown className="h-3 w-3" />
                            )}
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 mt-1 text-xs text-muted-foreground">
                          <RoleIcon />
                          <span>by {item.performedBy}</span>
                          <Badge variant="secondary" className="text-xs">
                            {item.performedByRole}
                          </Badge>
                        </div>
                      </div>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                              <div className="text-sm">
                                <p className="font-medium mb-2">Details:</p>
                                <div className="space-y-1 text-muted-foreground">
                                  <p>Time: {format(new Date(item.createdAt), 'PPP p')}</p>
                                  <p>Performed by: {item.performedBy} ({item.performedByRole})</p>
                                  
                                  {item.metadata && Object.keys(item.metadata).length > 0 && (
                                    <div className="mt-2">
                                      <p className="font-medium text-foreground">Additional Information:</p>
                                      <div className="mt-1 space-y-1">
                                        {Object.entries(item.metadata).map(([key, value]) => (
                                          <div key={key} className="flex justify-between">
                                            <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                                            <span className="font-mono text-xs">
                                              {Array.isArray(value) ? value.join(', ') : String(value)}
                                            </span>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {timeline.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No timeline events found for this order.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default OrderTimeline;
