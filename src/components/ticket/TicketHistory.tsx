import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SupportTicket } from '@/types/activity';
import { 
  Mail,
  User,
  UserCheck,
  UserX,
  Tag,
  Filter,
  RefreshCw,
  MessageSquare,
  Flag
} from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

interface TicketHistoryProps {
  userId?: string;
  tickets?: SupportTicket[];
  isLoading?: boolean;
  onRefresh?: () => void;
}

// Mock support ticket data
const mockTickets: SupportTicket[] = [
  {
    id: '1',
    ticketNumber: 'T-001',
    userId: 'user123',
    subject: 'Issue with the website',
    description: 'Cannot access my profile.',
    status: 'open',
    priority: 'high',
    category: 'technical',
    messages: [
      {
        id: 'm1',
        ticketId: '1',
        userId: 'user123',
        userName: 'John Doe',
        userRole: 'user',
        message: 'Can you help me with my issue?',
        createdAt: new Date('2024-01-01T10:00:00Z')
      },
      {
        id: 'm2',
        ticketId: '1',
        userId: 'admin',
        userName: 'Support Agent',
        userRole: 'support',
        message: 'Sure, what seems to be the problem?',
        createdAt: new Date('2024-01-01T10:05:00Z')
      }
    ],
    createdAt: new Date('2024-01-01T09:55:00Z'),
    updatedAt: new Date('2024-01-01T10:05:00Z')
  },
  {
    id: '2',
    ticketNumber: 'T-002',
    userId: 'user123',
    subject: 'Billing question',
    description: 'Need information on billing.',
    status: 'resolved',
    priority: 'medium',
    category: 'billing',
    messages: [
      {
        id: 'm3',
        ticketId: '2',
        userId: 'user123',
        userName: 'John Doe',
        userRole: 'user',
        message: 'Can you explain the charges?',
        createdAt: new Date('2024-01-02T14:00:00Z')
      },
      {
        id: 'm4',
        ticketId: '2',
        userId: 'admin',
        userName: 'Billing Dept',
        userRole: 'support',
        message: 'Here is the breakdown...',
        createdAt: new Date('2024-01-02T14:10:00Z')
      }
    ],
    createdAt: new Date('2024-01-02T13:45:00Z'),
    updatedAt: new Date('2024-01-02T14:10:00Z')
  }
];

const TicketHistory: React.FC<TicketHistoryProps> = ({
  userId,
  tickets = mockTickets,
  isLoading = false,
  onRefresh
}) => {
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredTickets = useMemo(() => {
    return tickets.filter(ticket =>
      statusFilter === 'all' || ticket.status === statusFilter
    );
  }, [tickets, statusFilter]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Mail className="h-5 w-5" />
              <span>Support Tickets</span>
            </CardTitle>
            {onRefresh && (
              <Button variant="outline" size="sm" onClick={onRefresh}>
                <RefreshCw className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-6">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Tickets List */}
          <div className="space-y-4">
            {filteredTickets.map((ticket, index) => (
              <motion.div
                key={ticket.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                className="cursor-pointer hover:bg-muted/10 p-4 rounded-lg border"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <User className="h-6 w-6 text-primary" />
                    <div>
                      <div className="font-semibold text-lg">{ticket.subject}</div>
                      <div className="text-sm text-muted-foreground">{ticket.ticketNumber} - {format(new Date(ticket.createdAt), 'MMM dd, yyyy HH:mm')}</div>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
                    </Badge>
                  </div>
                  <UserCheck className="h-4 w-4 text-green-500" />
                </div>
                
                <div className="mt-2 text-muted-foreground">
                  {ticket.description}
                </div>

                <div className="flex items-center space-x-3 mt-2">
                  {ticket.category && (
                    <Tag className="h-4 w-4 text-muted-foreground" />
                  )}
                  <div className="flex items-center space-x-1">
                    <div className="bg-muted rounded p-1 text-xs">Category: {ticket.category}</div>
                    <div className="bg-muted rounded p-1 text-xs">Status: {ticket.status}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredTickets.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No tickets found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default TicketHistory;
