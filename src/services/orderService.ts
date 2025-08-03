import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  getDocs, 
  getDoc,
  query, 
  where, 
  orderBy, 
  limit,
  onSnapshot,
  Timestamp
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { toast } from 'sonner';

export interface OrderItem {
  id: string;
  name: string;
  type: 'service' | 'product';
  price: number;
  quantity: number;
  customizations?: Record<string, any>;
  requirements?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  userEmail: string;
  userName: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  paymentMethod: 'bkash' | 'nagad' | 'rocket' | 'bank' | 'cash';
  paymentReference?: string;
  screenshot?: string;
  deliverables?: string[];
  notes?: string;
  adminNotes?: string;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  cancelled: number;
  totalRevenue: number;
}

class OrderService {
  private collection = collection(db, 'orders');

  // Create a new order
  async createOrder(orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const orderNumber = this.generateOrderNumber();
      const now = new Date();
      
      const order: Omit<Order, 'id'> = {
        ...orderData,
        orderNumber,
        createdAt: now,
        updatedAt: now
      };

      const docRef = await addDoc(this.collection, order);
      
      toast.success(`Order ${orderNumber} created successfully!`);
      return docRef.id;
    } catch (error) {
      console.error('Error creating order:', error);
      toast.error('Failed to create order');
      throw error;
    }
  }

  // Get all orders with pagination and filtering
  async getOrders(filters: {
    status?: string;
    userId?: string;
    limit?: number;
    orderBy?: 'createdAt' | 'updatedAt' | 'totalAmount';
    orderDirection?: 'asc' | 'desc';
  } = {}): Promise<Order[]> {
    try {
      let q = query(this.collection);

      // Apply filters
      if (filters.status && filters.status !== 'all') {
        q = query(q, where('status', '==', filters.status));
      }
      
      if (filters.userId) {
        q = query(q, where('userId', '==', filters.userId));
      }

      // Apply ordering
      const orderField = filters.orderBy || 'createdAt';
      const orderDirection = filters.orderDirection || 'desc';
      q = query(q, orderBy(orderField, orderDirection));

      // Apply limit
      if (filters.limit) {
        q = query(q, limit(filters.limit));
      }

      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date(),
        dueDate: doc.data().dueDate?.toDate() || undefined
      })) as Order[];
    } catch (error) {
      console.error('Error fetching orders:', error);
      throw error;
    }
  }

  // Get single order by ID
  async getOrderById(orderId: string): Promise<Order | null> {
    try {
      const docRef = doc(this.collection, orderId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          ...data,
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date(),
          dueDate: data.dueDate?.toDate() || undefined
        } as Order;
      }
      
      return null;
    } catch (error) {
      console.error('Error fetching order:', error);
      throw error;
    }
  }

  // Update order status
  async updateOrderStatus(orderId: string, status: Order['status'], adminNotes?: string): Promise<void> {
    try {
      const docRef = doc(this.collection, orderId);
      const updateData: any = {
        status,
        updatedAt: new Date()
      };

      if (adminNotes) {
        updateData.adminNotes = adminNotes;
      }

      await updateDoc(docRef, updateData);
      toast.success(`Order status updated to ${status}`);
    } catch (error) {
      console.error('Error updating order status:', error);
      toast.error('Failed to update order status');
      throw error;
    }
  }

  // Update payment status
  async updatePaymentStatus(orderId: string, paymentStatus: Order['paymentStatus'], paymentReference?: string): Promise<void> {
    try {
      const docRef = doc(this.collection, orderId);
      const updateData: any = {
        paymentStatus,
        updatedAt: new Date()
      };

      if (paymentReference) {
        updateData.paymentReference = paymentReference;
      }

      await updateDoc(docRef, updateData);
      toast.success(`Payment status updated to ${paymentStatus}`);
    } catch (error) {
      console.error('Error updating payment status:', error);
      toast.error('Failed to update payment status');
      throw error;
    }
  }

  // Add deliverables to order
  async addDeliverables(orderId: string, deliverables: string[]): Promise<void> {
    try {
      const docRef = doc(this.collection, orderId);
      await updateDoc(docRef, {
        deliverables,
        updatedAt: new Date()
      });
      toast.success('Deliverables added successfully');
    } catch (error) {
      console.error('Error adding deliverables:', error);
      toast.error('Failed to add deliverables');
      throw error;
    }
  }

  // Cancel order
  async cancelOrder(orderId: string, reason?: string): Promise<void> {
    try {
      const docRef = doc(this.collection, orderId);
      const updateData: any = {
        status: 'cancelled' as const,
        updatedAt: new Date()
      };

      if (reason) {
        updateData.adminNotes = reason;
      }

      await updateDoc(docRef, updateData);
      toast.success('Order cancelled successfully');
    } catch (error) {
      console.error('Error cancelling order:', error);
      toast.error('Failed to cancel order');
      throw error;
    }
  }

  // Get order statistics
  async getOrderStats(): Promise<OrderStats> {
    try {
      const orders = await this.getOrders();
      
      const stats: OrderStats = {
        total: orders.length,
        pending: orders.filter(o => o.status === 'pending').length,
        inProgress: orders.filter(o => o.status === 'in-progress').length,
        completed: orders.filter(o => o.status === 'completed').length,
        cancelled: orders.filter(o => o.status === 'cancelled').length,
        totalRevenue: orders
          .filter(o => o.paymentStatus === 'paid')
          .reduce((sum, o) => sum + o.totalAmount, 0)
      };

      return stats;
    } catch (error) {
      console.error('Error fetching order stats:', error);
      throw error;
    }
  }

  // Search orders
  async searchOrders(searchTerm: string): Promise<Order[]> {
    try {
      const orders = await this.getOrders();
      const term = searchTerm.toLowerCase();
      
      return orders.filter(order => 
        order.orderNumber.toLowerCase().includes(term) ||
        order.userName.toLowerCase().includes(term) ||
        order.userEmail.toLowerCase().includes(term) ||
        order.items.some(item => item.name.toLowerCase().includes(term))
      );
    } catch (error) {
      console.error('Error searching orders:', error);
      throw error;
    }
  }

  // Real-time orders subscription
  subscribeToOrders(callback: (orders: Order[]) => void, filters: { status?: string; userId?: string } = {}): () => void {
    try {
      let q = query(this.collection, orderBy('createdAt', 'desc'));

      if (filters.status && filters.status !== 'all') {
        q = query(q, where('status', '==', filters.status));
      }
      
      if (filters.userId) {
        q = query(q, where('userId', '==', filters.userId));
      }

      return onSnapshot(q, (snapshot) => {
        const orders = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate() || new Date(),
          updatedAt: doc.data().updatedAt?.toDate() || new Date(),
          dueDate: doc.data().dueDate?.toDate() || undefined
        })) as Order[];
        
        callback(orders);
      });
    } catch (error) {
      console.error('Error subscribing to orders:', error);
      return () => {};
    }
  }

  // Generate unique order number
  private generateOrderNumber(): string {
    const prefix = 'ORD';
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.random().toString(36).substring(2, 5).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
  }

  // Bulk update orders
  async bulkUpdateStatus(orderIds: string[], status: Order['status']): Promise<void> {
    try {
      const promises = orderIds.map(id => 
        updateDoc(doc(this.collection, id), {
          status,
          updatedAt: new Date()
        })
      );
      
      await Promise.all(promises);
      toast.success(`${orderIds.length} orders updated to ${status}`);
    } catch (error) {
      console.error('Error bulk updating orders:', error);
      toast.error('Failed to update orders');
      throw error;
    }
  }

  // Get orders by date range
  async getOrdersByDateRange(startDate: Date, endDate: Date): Promise<Order[]> {
    try {
      const q = query(
        this.collection,
        where('createdAt', '>=', Timestamp.fromDate(startDate)),
        where('createdAt', '<=', Timestamp.fromDate(endDate)),
        orderBy('createdAt', 'desc')
      );

      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date(),
        dueDate: doc.data().dueDate?.toDate() || undefined
      })) as Order[];
    } catch (error) {
      console.error('Error fetching orders by date range:', error);
      throw error;
    }
  }

  // Delete order (admin only)
  async deleteOrder(orderId: string): Promise<void> {
    try {
      await deleteDoc(doc(this.collection, orderId));
      toast.success('Order deleted successfully');
    } catch (error) {
      console.error('Error deleting order:', error);
      toast.error('Failed to delete order');
      throw error;
    }
  }
}

export const orderService = new OrderService();
export default orderService;
