export interface ActivityLog {
  id: string;
  userId: string;
  type: 'order' | 'download' | 'message' | 'account' | 'payment' | 'system';
  action: string;
  description: string;
  metadata?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
}

export interface DownloadHistory {
  id: string;
  userId: string;
  orderId: string;
  fileName: string;
  fileUrl: string;
  fileSize: number;
  fileType: string;
  downloadedAt: Date;
  expiresAt?: Date;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  userId: string;
  orderId?: string;
  subject: string;
  description: string;
  status: 'open' | 'pending' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: 'technical' | 'billing' | 'general' | 'feature-request';
  messages: TicketMessage[];
  assignedTo?: string;
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
  closedAt?: Date;
}

export interface TicketMessage {
  id: string;
  ticketId: string;
  userId: string;
  userName: string;
  userRole: 'user' | 'admin' | 'support';
  message: string;
  attachments?: string[];
  isInternal?: boolean;
  createdAt: Date;
}

export interface OrderTimeline {
  id: string;
  orderId: string;
  status: string;
  description: string;
  performedBy: string;
  performedByRole: 'user' | 'admin' | 'system';
  metadata?: Record<string, any>;
  createdAt: Date;
}

export interface ExportRequest {
  id: string;
  userId: string;
  type: 'orders' | 'activity' | 'downloads' | 'tickets' | 'all';
  format: 'csv' | 'json' | 'pdf';
  filters?: Record<string, any>;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  downloadUrl?: string;
  expiresAt?: Date;
  createdAt: Date;
  completedAt?: Date;
}

export interface FilterOptions {
  dateRange?: {
    from?: Date;
    to?: Date;
  };
  status?: string[];
  category?: string[];
  searchTerm?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}
