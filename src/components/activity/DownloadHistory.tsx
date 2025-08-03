import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DownloadHistory as DownloadHistoryType } from '@/types/activity';
import { 
  Download, 
  File, 
  Search, 
  Calendar,
  Filter,
  RefreshCw,
  FileText,
  FileImage,
  FileVideo,
  FileAudio,
  Archive,
  Eye,
  ExternalLink
} from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

interface DownloadHistoryProps {
  userId?: string;
  downloads?: DownloadHistoryType[];
  isLoading?: boolean;
  onRefresh?: () => void;
}

// Mock download history data
const mockDownloadHistory: DownloadHistoryType[] = [
  {
    id: '1',
    userId: 'user123',
    orderId: 'ORD-001',
    fileName: 'logo-final.zip',
    fileUrl: '/downloads/logo-final.zip',
    fileSize: 2048576, // 2MB in bytes
    fileType: 'application/zip',
    downloadedAt: new Date('2024-01-18T16:30:00Z'),
    expiresAt: new Date('2024-02-18T16:30:00Z')
  },
  {
    id: '2',
    userId: 'user123',
    orderId: 'ORD-001',
    fileName: 'brand-guidelines.pdf',
    fileUrl: '/downloads/brand-guidelines.pdf',
    fileSize: 5242880, // 5MB
    fileType: 'application/pdf',
    downloadedAt: new Date('2024-01-18T16:45:00Z'),
    expiresAt: new Date('2024-02-18T16:45:00Z')
  },
  {
    id: '3',
    userId: 'user123',
    orderId: 'ORD-004',
    fileName: 'social-media-assets.zip',
    fileUrl: '/downloads/social-media-assets.zip',
    fileSize: 15728640, // 15MB
    fileType: 'application/zip',
    downloadedAt: new Date('2024-01-24T14:20:00Z'),
    expiresAt: new Date('2024-02-24T14:20:00Z')
  },
  {
    id: '4',
    userId: 'user123',
    orderId: 'ORD-004',
    fileName: 'campaign-report.pdf',
    fileUrl: '/downloads/campaign-report.pdf',
    fileSize: 3145728, // 3MB
    fileType: 'application/pdf',
    downloadedAt: new Date('2024-01-25T10:15:00Z'),
    expiresAt: new Date('2024-02-25T10:15:00Z')
  }
];

const getFileIcon = (fileType: string) => {
  if (fileType.includes('pdf') || fileType.includes('document')) {
    return <FileText className="h-4 w-4" />;
  } else if (fileType.includes('image')) {
    return <FileImage className="h-4 w-4" />;
  } else if (fileType.includes('video')) {
    return <FileVideo className="h-4 w-4" />;
  } else if (fileType.includes('audio')) {
    return <FileAudio className="h-4 w-4" />;
  } else if (fileType.includes('zip') || fileType.includes('archive')) {
    return <Archive className="h-4 w-4" />;
  }
  return <File className="h-4 w-4" />;
};

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const getFileTypeCategory = (fileType: string): string => {
  if (fileType.includes('pdf') || fileType.includes('document')) return 'Document';
  if (fileType.includes('image')) return 'Image';
  if (fileType.includes('video')) return 'Video';
  if (fileType.includes('audio')) return 'Audio';
  if (fileType.includes('zip') || fileType.includes('archive')) return 'Archive';
  return 'Other';
};

const DownloadHistory: React.FC<DownloadHistoryProps> = ({
  userId,
  downloads = mockDownloadHistory,
  isLoading = false,
  onRefresh
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [fileTypeFilter, setFileTypeFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'size'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const filteredDownloads = useMemo(() => {
    const filtered = downloads.filter(download => {
      const matchesSearch = download.fileName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = fileTypeFilter === 'all' || getFileTypeCategory(download.fileType).toLowerCase() === fileTypeFilter;
      return matchesSearch && matchesType;
    });

    // Sort downloads
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'date':
          comparison = new Date(a.downloadedAt).getTime() - new Date(b.downloadedAt).getTime();
          break;
        case 'name':
          comparison = a.fileName.localeCompare(b.fileName);
          break;
        case 'size':
          comparison = a.fileSize - b.fileSize;
          break;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [downloads, searchTerm, fileTypeFilter, sortBy, sortOrder]);

  const fileTypes = Array.from(new Set(downloads.map(d => getFileTypeCategory(d.fileType))));
  const totalSize = downloads.reduce((sum, download) => sum + download.fileSize, 0);

  const handleDownload = (download: DownloadHistoryType) => {
    // In a real app, this would handle the download
    console.log('Downloading:', download.fileName);
    // You could open the file URL or trigger a download
    window.open(download.fileUrl, '_blank');
  };

  const isExpired = (expiresAt?: Date) => {
    if (!expiresAt) return false;
    return new Date() > expiresAt;
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Download History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-200 rounded"></div>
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
              <Download className="h-5 w-5" />
              <span>Download History</span>
              <Badge variant="secondary">{downloads.length} files</Badge>
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="text-xs">
                Total: {formatFileSize(totalSize)}
              </Badge>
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
                  placeholder="Search files..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={fileTypeFilter} onValueChange={setFileTypeFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="File Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {fileTypes.map(type => (
                  <SelectItem key={type} value={type.toLowerCase()}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={(value: 'date' | 'name' | 'size') => setSortBy(value)}>
              <SelectTrigger className="w-[120px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Date</SelectItem>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="size">Size</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            >
              {sortOrder === 'asc' ? '↑' : '↓'}
            </Button>
          </div>

          {/* Downloads Table */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]"></TableHead>
                  <TableHead>File Name</TableHead>
                  <TableHead>Order</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Downloaded</TableHead>
                  <TableHead>Expires</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDownloads.map((download, index) => (
                  <motion.tr
                    key={download.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                    className="hover:bg-muted/50 transition-colors"
                  >
                    <TableCell>
                      <div className="flex items-center justify-center w-8 h-8 bg-muted/50 rounded">
                        {getFileIcon(download.fileType)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <p className="font-medium">{download.fileName}</p>
                        <Badge variant="outline" className="text-xs">
                          {getFileTypeCategory(download.fileType)}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <code className="text-xs bg-muted px-2 py-1 rounded">
                        {download.orderId}
                      </code>
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {formatFileSize(download.fileSize)}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {format(new Date(download.downloadedAt), 'MMM dd, yyyy HH:mm')}
                    </TableCell>
                    <TableCell className="text-sm">
                      {download.expiresAt ? (
                        <span className={isExpired(download.expiresAt) ? 'text-red-600' : 'text-muted-foreground'}>
                          {isExpired(download.expiresAt) ? 'Expired' : format(new Date(download.expiresAt), 'MMM dd, yyyy')}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">No expiry</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDownload(download)}
                          disabled={isExpired(download.expiresAt)}
                          title={isExpired(download.expiresAt) ? 'File has expired' : 'Download file'}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => window.open(download.fileUrl, '_blank')}
                          title="View file details"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredDownloads.length === 0 && (
            <div className="text-center py-12">
              <Download className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="font-medium text-lg mb-2">No downloads found</h3>
              <p className="text-muted-foreground">
                {searchTerm || fileTypeFilter !== 'all'
                  ? 'Try adjusting your filters to see more results.'
                  : 'You haven\'t downloaded any files yet.'}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default DownloadHistory;
