import React, { useState, useMemo, useEffect } from 'react';
import { Order } from '@/services/orderService';
import { OrderTimeline, FilterOptions } from '@/types/activity';
import { Table, TableHeader, TableRow, TableCell, TableBody, TableFooter } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { ExportToCsv } from 'export-to-csv';

interface OrderHistoryTableProps {
  orders: Order[];
  fetchOrders: (filters: FilterOptions) => Promise<void>;
}

const OrderHistoryTable: React.FC<OrderHistoryTableProps> = ({ orders, fetchOrders }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortOption, setSortOption] = useState({ sortBy: 'date', sortOrder: 'desc' });

  const filteredOrders = useMemo(() => {
    return orders.filter(order =>
      (statusFilter ? order.status === statusFilter : true) &&
      (searchTerm ? (order.items?.[0]?.name || order.orderNumber).toLowerCase().includes(searchTerm.toLowerCase()) : true)
    );
  }, [orders, searchTerm, statusFilter]);

  const handleExport = () => {
    const options = { 
      filename: 'order-history', 
      fieldSeparator: ',',
      quoteStrings: '"',
      decimalSeparator: '.',
      showLabels: true, 
      showTitle: false, 
      useTextFile: false,
      useBom: true,
      headers: ['Order Number', 'Service Title', 'Status', 'Amount', 'Date']
    };

    const csvExporter = new ExportToCsv(options);

    csvExporter.generateCsv(filteredOrders.map(order => ({
      orderNumber: order.orderNumber,
      serviceTitle: order.items?.[0]?.name || 'Service',
      status: order.status,
      amount: order.totalAmount,
      date: order.createdAt.toLocaleDateString(),
    })));
  };

  useEffect(() => {
    fetchOrders({
      searchTerm,
      status: statusFilter,
      sortBy: sortOption.sortBy,
      sortOrder: sortOption.sortOrder
    });
  }, [searchTerm, statusFilter, sortOption, fetchOrders]);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <Input
          placeholder="Search orders..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-1/3"
        />
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-1/4">
            <SelectValue placeholder="All Statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="in-progress">In-Progress</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sortOption.sortBy} onValueChange={(value) => setSortOption({ ...sortOption, sortBy: value })}>
          <SelectTrigger className="w-1/4">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date">Date</SelectItem>
            <SelectItem value="amount">Amount</SelectItem>
            <SelectItem value="status">Status</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={handleExport} className="w-1/4">Export to CSV</Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableCell>Order Number</TableCell>
            <TableCell>Service Title</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Date</TableCell>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredOrders.map(order => (
            <TableRow key={order.id}>
              <TableCell>{order.orderNumber}</TableCell>
              <TableCell>{order.items?.[0]?.name || 'Service'}</TableCell>
              <TableCell>{order.status}</TableCell>
              <TableCell>{order.totalAmount}</TableCell>
              <TableCell>{order.createdAt.toLocaleDateString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={5} className="text-right">
              Total Orders: {filteredOrders.length}
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
};

export default OrderHistoryTable;
