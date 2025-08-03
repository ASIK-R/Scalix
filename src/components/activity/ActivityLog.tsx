import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ActivityLog as ActivityLogType } from '@/types/activity';
import { 
  Activity,
  Search,
  Filter,
  RefreshCw,
  User,
  Download,
  MessageSquare,
  Settings,
  CreditCard,
  Bot,
  Calendar,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

interface ActivityLogProps {
  userId?: string;
  activities?: ActivityLogType[];
  isLoading?: boolean;
  onRefresh?: () => void;
}

// Mock activity log data
const mockActivityLog: ActivityLogType[] = [
  {
    id: '1',
    userId: 'user123',
    type: 'order',
    action: 'created',
    description: 'Order ORD-001 was created',
    metadata: { orderId: 'ORD-001', amount: 1500 },
    ipAddress: '192.168.1.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    createdAt: new Date('2024-01-15T10:00:00Z')
  },
  {
    id: '2',
    userId: 'user123',
    type: 'download',
    action: 'file_downloaded',
    description: 'Downloaded logo-final.zip',
    metadata: { fileName: 'logo-final.zip', fileSize: 2048576 },
    ipAddress: '192.168.1.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    createdAt: new Date('2024-01-18T16:30:00Z')
  },
  {
    id: '3',
    userId: 'user123',
    type: 'account',
    action: 'profile_updated',
    description: 'User profile information was updated',
    metadata: { fields: ['email', 'displayName'] },
    ipAddress: '192.168.1.2',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
    createdAt: new Date('2024-01-20T14:15:00Z')
  },
  {
    id: '4',
    userId: 'user123',
    type: 'payment',
    action: 'payment_completed',
    description: 'Payment for order ORD-002 completed',
    metadata: { orderId: 'ORD-002', amount: 25000, method: 'bkash' },
    ipAddress: '192.168.1.1',
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15',
    createdAt: new Date('2024-01-14T11:45:00Z')
  },
  {
    id: '5',
    userId: 'user123',
    type: 'message',
    action: 'ticket_created',
    description: 'Support ticket T-001 was created',
    metadata: { ticketId: 'T-001', subject: 'Issue with the website' },
    ipAddress: '192.168.1.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    createdAt: new Date('2024-01-01T09:55:00Z')
  }
];

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'order':
      return <User className="h-4 w-4" />;
    case 'download':
      return <Download className="h-4 w-4" />;
    case 'message':
      return <MessageSquare className="h-4 w-4" />;
    case 'account':
      return <Settings className="h-4 w-4" />;
    case 'payment':
      return <CreditCard className="h-4 w-4" />;
    case 'system':
      return <Bot className="h-4 w-4" />;
    default:
      return <Activity className="h-4 w-4" />;
  }
};

const getActivityColor = (type: string) => {
  switch (type) {
    case 'order':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'download':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'message':
      return 'bg-purple-100 text-purple-800 border-purple-200';
    case 'account':
      return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'payment':
      return 'bg-teal-100 text-teal-800 border-teal-200';
    case 'system':
      return 'bg-gray-100 text-gray-800 border-gray-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const formatUserAgent = (userAgent: string): string => {
  if (userAgent.includes('iPhone')) return 'iPhone';
  if (userAgent.includes('Android')) return 'Android';
  if (userAgent.includes('Macintosh')) return 'Mac';
  if (userAgent.includes('Windows')) return 'Windows';
  if (userAgent.includes('Linux')) return 'Linux';
  return 'Unknown Device';
};

const ActivityLog: React.FC<ActivityLogProps> = ({
  userId,
  activities = mockActivityLog,
  isLoading = false,
  onRefresh
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const filteredActivities = useMemo(() => {
    const filtered = activities.filter(activity => {
      const matchesSearch = activity.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           activity.action.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'all' || activity.type === typeFilter;
      return matchesSearch && matchesType;
    });

    // Sort activities
    filtered.sort((a, b) => {
      const comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [activities, searchTerm, typeFilter, sortOrder]);

  const activityTypes = Array.from(new Set(activities.map(a => a.type)));

  const toggleExpanded = (activityId: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(activityId)) {
      newExpanded.delete(activityId);
    } else {
      newExpanded.add(activityId);
    }
    setExpandedItems(newExpanded);
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Activity Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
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
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>Activity Log</span>
              <Badge variant="secondary">{activities.length} events</Badge>
            </CardTitle>
            <div className="flex items-center space-x-2">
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
              {onRefresh && (
                <Button variant="outline" size="sm" onClick={onRefresh}>
                  <RefreshCw className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search activities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Activity Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {activityTypes.map(type => (
                  <SelectItem key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Activity Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border"></div>
            
            <div className="space-y-6">
              <AnimatePresence>
                {filteredActivities.map((activity, index) => {
                  const isExpanded = expandedItems.has(activity.id);
                  
                  return (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="relative flex items-start space-x-4"
                    >
                      {/* Timeline node */}
                      <div className={`
                        relative z-10 flex items-center justify-center 
                        w-8 h-8 rounded-full border-2 border-background
                        ${getActivityColor(activity.type)}
                      `}>
                        {getActivityIcon(activity.type)}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div 
                          className="cursor-pointer"
                          onClick={() => toggleExpanded(activity.id)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Badge 
                                variant="outline" 
                                className={getActivityColor(activity.type)}
                              >
                                <span className="capitalize">{activity.type}</span>
                              </Badge>
                              <span className="text-sm font-medium">{activity.description}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                              <Calendar className="h-3 w-3" />
                              <span>{format(new Date(activity.createdAt), 'MMM dd, HH:mm')}</span>
                              {expandedItems.has(activity.id) ? (
                                <ChevronUp className="h-3 w-3" />
                              ) : (
                                <ChevronDown className="h-3 w-3" />
                              )}
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 mt-1 text-xs text-muted-foreground">
                            <span>Action: {activity.action.replace('_', ' ')}</span>
                            <span>•</span>
                            <span>{formatUserAgent(activity.userAgent || '')}</span>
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
                                    <p>Time: {format(new Date(activity.createdAt), 'PPP p')}</p>
                                    <p>IP Address: {activity.ipAddress}</p>
                                    <p>User Agent: {activity.userAgent}</p>
                                    
                                    {activity.metadata && Object.keys(activity.metadata).length > 0 && (
                                      <div className="mt-2">
                                        <p className="font-medium text-foreground">Additional Information:</p>
                                        <div className="mt-1 space-y-1">
                                          {Object.entries(activity.metadata).map(([key, value]) => (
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

          {filteredActivities.length === 0 && (
            <div className="text-center py-12">
              <Activity className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="font-medium text-lg mb-2">No activities found</h3>
              <p className="text-muted-foreground">
                {searchTerm || typeFilter !== 'all'
                  ? 'Try adjusting your filters to see more results.'
                  : 'No activity recorded yet.'}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ActivityLog;
