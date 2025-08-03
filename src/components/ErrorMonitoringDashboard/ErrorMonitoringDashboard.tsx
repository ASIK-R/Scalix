import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { RefreshCw, AlertTriangle, TrendingUp, TrendingDown, Activity, Clock, Target, Zap } from 'lucide-react';
import { logger, ErrorMetrics, ErrorLog } from '@/services/logger';
import { formatDistanceToNow, format } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

interface ErrorDashboardProps {
  className?: string;
}

type TimeRange = '1h' | '24h' | '7d' | '30d';

const ERROR_TYPE_COLORS = {
  NetworkError: '#ef4444',
  ValidationError: '#f59e0b',
  AuthenticationError: '#8b5cf6',
  UnknownError: '#6b7280',
};

export function ErrorMonitoringDashboard({ className }: ErrorDashboardProps) {
  const [metrics, setMetrics] = useState<ErrorMetrics | null>(null);
  const [recentErrors, setRecentErrors] = useState<ErrorLog[]>([]);
  const [timeRange, setTimeRange] = useState<TimeRange>('24h');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadDashboardData = async () => {
    try {
      setRefreshing(true);
      const [metricsData, errorsData] = await Promise.all([
        logger.getErrorMetrics(timeRange),
        logger.getRecentErrors(100)
      ]);
      
      setMetrics(metricsData);
      setRecentErrors(errorsData);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, [timeRange]);

  const errorTrendData = useMemo(() => {
    if (!metrics) return [];
    
    return metrics.hourlyTrends.map(trend => ({
      time: format(new Date(trend.hour), 'HH:mm'),
      errors: trend.count,
      resolved: trend.resolved || 0
    }));
  }, [metrics]);

  const errorTypeData = useMemo(() => {
    if (!metrics) return [];
    
    return Object.entries(metrics.errorsByType).map(([type, count]) => ({
      name: type,
      value: count,
      color: ERROR_TYPE_COLORS[type as keyof typeof ERROR_TYPE_COLORS] || ERROR_TYPE_COLORS.UnknownError
    }));
  }, [metrics]);

  const criticalErrors = useMemo(() => {
    return recentErrors.filter(error => error.level === 'error').slice(0, 10);
  }, [recentErrors]);

  const recoveryStats = useMemo(() => {
    if (!metrics) return { rate: 0, avgTime: 0 };
    
    const total = metrics.totalErrors;
    const resolved = metrics.resolvedErrors;
    const rate = total > 0 ? (resolved / total) * 100 : 0;
    
    return {
      rate: Math.round(rate),
      avgTime: metrics.averageResolutionTime || 0
    };
  }, [metrics]);

  if (loading) {
    return (
      <div className={`flex items-center justify-center h-96 ${className}`}>
        <div className="flex items-center space-x-2">
          <RefreshCw className="h-4 w-4 animate-spin" />
          <span>Loading error metrics...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${className}`}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Error Monitoring Dashboard</h1>
          <p className="text-muted-foreground">
            Monitor application errors, recovery metrics, and system health
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={timeRange} onValueChange={(value: TimeRange) => setTimeRange(value)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1h">Last Hour</SelectItem>
              <SelectItem value="24h">Last 24h</SelectItem>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
            </SelectContent>
          </Select>
          <Button
            onClick={loadDashboardData}
            disabled={refreshing}
            size="sm"
            variant="outline"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Errors</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">
              {metrics?.totalErrors || 0}
            </div>
            <p className="text-xs text-muted-foreground">
              {metrics?.errorRate && (
                <span className={`inline-flex items-center ${metrics.errorRate > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {metrics.errorRate > 0 ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                  {Math.abs(metrics.errorRate)}% from last period
                </span>
              )}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recovery Rate</CardTitle>
            <Target className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {recoveryStats.rate}%
            </div>
            <Progress value={recoveryStats.rate} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {metrics?.resolvedErrors || 0} of {metrics?.totalErrors || 0} resolved
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Resolution Time</CardTitle>
            <Clock className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {recoveryStats.avgTime > 0 ? `${Math.round(recoveryStats.avgTime / 60)}m` : 'N/A'}
            </div>
            <p className="text-xs text-muted-foreground">
              Average time to resolve errors
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
            <Activity className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">
              {metrics?.systemHealth || 'Good'}
            </div>
            <p className="text-xs text-muted-foreground">
              Overall system status
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Details */}
      <Tabs defaultValue="trends" className="space-y-4">
        <TabsList>
          <TabsTrigger value="trends">Error Trends</TabsTrigger>
          <TabsTrigger value="types">Error Types</TabsTrigger>
          <TabsTrigger value="recent">Recent Errors</TabsTrigger>
          <TabsTrigger value="recovery">Recovery Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Error Trends Over Time</CardTitle>
              <CardDescription>
                Track error frequency and resolution patterns
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={errorTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="errors" 
                      stroke="#ef4444" 
                      strokeWidth={2}
                      name="Errors"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="resolved" 
                      stroke="#22c55e" 
                      strokeWidth={2}
                      name="Resolved"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="types" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Error Distribution</CardTitle>
                <CardDescription>
                  Breakdown of errors by type
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={errorTypeData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {errorTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Error Frequency</CardTitle>
                <CardDescription>
                  Number of errors by type
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={errorTypeData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#8884d8">
                        {errorTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="recent" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Critical Errors</CardTitle>
              <CardDescription>
                Latest high-priority errors requiring attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-4">
                  {criticalErrors.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Zap className="h-8 w-8 mx-auto mb-2" />
                      <p>No critical errors found</p>
                    </div>
                  ) : (
                    criticalErrors.map((error, index) => (
                      <div key={index} className="flex items-start space-x-3 p-4 border rounded-lg">
                        <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">{error.message}</h4>
                            <div className="flex items-center space-x-2">
                              <Badge variant={error.level === 'error' ? 'destructive' : 'secondary'}>
                                {error.level}
                              </Badge>
                              <span className="text-sm text-muted-foreground">
                                {formatDistanceToNow(new Date(error.timestamp), { addSuffix: true })}
                              </span>
                            </div>
                          </div>
                          {error.context && (
                            <div className="text-sm text-muted-foreground">
                              <span className="font-medium">Context:</span> {error.context.component || 'Unknown'} - {error.context.action || 'Unknown action'}
                            </div>
                          )}
                          {error.error && (
                            <div className="text-sm font-mono bg-muted p-2 rounded">
                              {error.error.name}: {error.error.message}
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recovery" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recovery Metrics</CardTitle>
                <CardDescription>
                  Error recovery and retry success rates
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Auto-Recovery Rate</span>
                    <span className="font-medium">{metrics?.autoRecoveryRate || 0}%</span>
                  </div>
                  <Progress value={metrics?.autoRecoveryRate || 0} />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Retry Success Rate</span>
                    <span className="font-medium">{metrics?.retrySuccessRate || 0}%</span>
                  </div>
                  <Progress value={metrics?.retrySuccessRate || 0} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Circuit Breaker Efficiency</span>
                    <span className="font-medium">{metrics?.circuitBreakerEfficiency || 0}%</span>
                  </div>
                  <Progress value={metrics?.circuitBreakerEfficiency || 0} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Impact</CardTitle>
                <CardDescription>
                  How errors affect system performance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Error Impact Score</span>
                  <Badge variant={
                    (metrics?.errorImpactScore || 0) > 70 ? 'destructive' :
                    (metrics?.errorImpactScore || 0) > 40 ? 'default' : 'secondary'
                  }>
                    {metrics?.errorImpactScore || 0}/100
                  </Badge>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm">Avg Response Delay</span>
                  <span className="font-medium">
                    {metrics?.averageResponseDelay ? `+${metrics.averageResponseDelay}ms` : 'N/A'}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm">Failed Requests</span>
                  <span className="font-medium">{metrics?.failedRequests || 0}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm">Uptime</span>
                  <span className="font-medium text-green-600">
                    {metrics?.uptime ? `${metrics.uptime.toFixed(2)}%` : '99.9%'}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
