import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ExportRequest } from '@/types/activity';
import { 
  Download,
  FileText,
  Database,
  CheckCircle,
  Clock,
  XCircle,
  RefreshCw,
  Calendar,
  Filter
} from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

interface DataExportProps {
  userId?: string;
  onExport?: (request: Partial<ExportRequest>) => Promise<void>;
  exports?: ExportRequest[];
  isLoading?: boolean;
}

// Mock export requests
const mockExports: ExportRequest[] = [
  {
    id: '1',
    userId: 'user123',
    type: 'orders',
    format: 'csv',
    status: 'completed',
    downloadUrl: '/exports/orders-2024-01.csv',
    createdAt: new Date('2024-01-20T10:00:00Z'),
    completedAt: new Date('2024-01-20T10:02:00Z'),
    expiresAt: new Date('2024-01-27T10:02:00Z')
  },
  {
    id: '2',
    userId: 'user123',
    type: 'activity',
    format: 'json',
    status: 'processing',
    createdAt: new Date('2024-01-21T14:30:00Z')
  },
  {
    id: '3',
    userId: 'user123',
    type: 'all',
    format: 'pdf',
    status: 'failed',
    createdAt: new Date('2024-01-19T09:15:00Z')
  }
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
      return <CheckCircle className="h-4 w-4 text-green-600" />;
    case 'processing':
      return <Clock className="h-4 w-4 text-orange-600" />;
    case 'failed':
      return <XCircle className="h-4 w-4 text-red-600" />;
    case 'pending':
      return <RefreshCw className="h-4 w-4 text-blue-600" />;
    default:
      return <Clock className="h-4 w-4 text-gray-600" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'processing':
      return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'failed':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'pending':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const DataExport: React.FC<DataExportProps> = ({
  userId,
  onExport,
  exports = mockExports,
  isLoading = false
}) => {
  const [selectedDataTypes, setSelectedDataTypes] = useState<string[]>(['orders']);
  const [exportFormat, setExportFormat] = useState<'csv' | 'json' | 'pdf'>('csv');
  const [isExporting, setIsExporting] = useState(false);

  const dataTypes = [
    { id: 'orders', label: 'Order History', description: 'All your orders and related information' },
    { id: 'activity', label: 'Activity Log', description: 'Complete activity and action history' },
    { id: 'downloads', label: 'Download History', description: 'Files downloaded and their details' },
    { id: 'tickets', label: 'Support Tickets', description: 'Support tickets and messages' },
    { id: 'profile', label: 'Profile Data', description: 'Account and profile information' }
  ];

  const handleDataTypeToggle = (dataType: string) => {
    setSelectedDataTypes(prev => 
      prev.includes(dataType)
        ? prev.filter(type => type !== dataType)
        : [...prev, dataType]
    );
  };

  const handleExport = async () => {
    if (selectedDataTypes.length === 0) return;

    setIsExporting(true);
    try {
      const exportRequest: Partial<ExportRequest> = {
        type: selectedDataTypes.length === 1 ? selectedDataTypes[0] as ExportRequest['type'] : 'all',
        format: exportFormat,
        filters: {
          dataTypes: selectedDataTypes
        }
      };

      if (onExport) {
        await onExport(exportRequest);
      }
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownload = (exportItem: ExportRequest) => {
    if (exportItem.downloadUrl && exportItem.status === 'completed') {
      // In a real app, this would trigger the download
      window.open(exportItem.downloadUrl, '_blank');
    }
  };

  const isExpired = (expiresAt?: Date) => {
    if (!expiresAt) return false;
    return new Date() > expiresAt;
  };

  return (
    <div className="space-y-6">
      {/* Export Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Download className="h-5 w-5" />
            <span>Export Your Data</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Data Type Selection */}
          <div>
            <h3 className="font-medium mb-3">Select Data to Export</h3>
            <div className="space-y-3">
              {dataTypes.map((dataType) => (
                <div key={dataType.id} className="flex items-start space-x-3">
                  <Checkbox
                    id={dataType.id}
                    checked={selectedDataTypes.includes(dataType.id)}
                    onCheckedChange={() => handleDataTypeToggle(dataType.id)}
                  />
                  <div className="flex-1">
                    <label 
                      htmlFor={dataType.id}
                      className="font-medium cursor-pointer"
                    >
                      {dataType.label}
                    </label>
                    <p className="text-sm text-muted-foreground">
                      {dataType.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Format Selection */}
          <div>
            <h3 className="font-medium mb-3">Export Format</h3>
            <Select value={exportFormat} onValueChange={(value: 'csv' | 'json' | 'pdf') => setExportFormat(value)}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="csv">CSV - Spreadsheet format</SelectItem>
                <SelectItem value="json">JSON - Machine readable format</SelectItem>
                <SelectItem value="pdf">PDF - Human readable report</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Export Button */}
          <Button 
            onClick={handleExport}
            disabled={selectedDataTypes.length === 0 || isExporting}
            className="w-full"
          >
            {isExporting ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Preparing Export...
              </>
            ) : (
              <>
                <Download className="h-4 w-4 mr-2" />
                Export Selected Data
              </>
            )}
          </Button>

          {selectedDataTypes.length === 0 && (
            <p className="text-sm text-muted-foreground text-center">
              Please select at least one data type to export.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Export History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Database className="h-5 w-5" />
            <span>Export History</span>
            <Badge variant="secondary">{exports.length} exports</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {exports.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No exports yet. Create your first export above!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {exports.map((exportItem, index) => (
                <motion.div
                  key={exportItem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className="border rounded-lg p-4 hover:bg-muted/20 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="flex-shrink-0">
                        {getStatusIcon(exportItem.status)}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium capitalize">
                            {exportItem.type === 'all' ? 'Complete Data Export' : `${exportItem.type} Export`}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {exportItem.format.toUpperCase()}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {format(new Date(exportItem.createdAt), 'MMM dd, yyyy HH:mm')}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant="outline" 
                        className={getStatusColor(exportItem.status)}
                      >
                        <span className="capitalize">{exportItem.status}</span>
                      </Badge>
                      
                      {exportItem.status === 'completed' && exportItem.downloadUrl && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDownload(exportItem)}
                          disabled={isExpired(exportItem.expiresAt)}
                        >
                          <Download className="h-4 w-4 mr-1" />
                          {isExpired(exportItem.expiresAt) ? 'Expired' : 'Download'}
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Additional Info */}
                  {exportItem.status === 'processing' && (
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-1">
                        <span>Processing...</span>
                        <span>This may take a few minutes</span>
                      </div>
                      <Progress value={45} className="h-2" />
                    </div>
                  )}

                  {exportItem.completedAt && exportItem.expiresAt && (
                    <div className="mt-2 text-xs text-muted-foreground">
                      Completed: {format(new Date(exportItem.completedAt), 'MMM dd, HH:mm')} • 
                      Expires: {format(new Date(exportItem.expiresAt), 'MMM dd, HH:mm')}
                      {isExpired(exportItem.expiresAt) && (
                        <span className="text-red-600 ml-2">(Expired)</span>
                      )}
                    </div>
                  )}

                  {exportItem.status === 'failed' && (
                    <div className="mt-2 text-xs text-red-600">
                      Export failed. Please try again or contact support if the issue persists.
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Privacy Notice */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-sm text-muted-foreground">
            <h4 className="font-medium text-foreground mb-2">Privacy & Security</h4>
            <ul className="space-y-1">
              <li>• Exported files are encrypted and secure</li>
              <li>• Download links expire after 7 days for security</li>
              <li>• Only you can access your exported data</li>
              <li>• Data exports may take a few minutes to process</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DataExport;
