import { useState, useEffect, useCallback } from 'react';
import {
  ordersService,
  servicesService,
  productsService,
  usersService,
  messagesService,
  settingsService,
  Order,
  Service,
  Product,
  User,
  Message,
  Settings
} from '../services/firebaseService';
import { safeAsync, handleFirebaseError, withRetry } from '@/utils/errorHandling';
import { logger } from '@/services/logger';

// Generic hook for loading state management
export function useAsyncState<T>(initialValue: T) {
  const [data, setData] = useState<T>(initialValue);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async (asyncFunction: () => Promise<T>) => {
    try {
      setLoading(true);
      setError(null);
      const result = await asyncFunction();
      setData(result);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, execute, setData };
}

// Orders hook with comprehensive error handling
export function useOrders() {
  const { data: orders, loading, error, execute, setData } = useAsyncState<Order[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const loadOrders = useCallback(async () => {
    const ordersResult = await safeAsync(() => ordersService.getOrders(50), handleFirebaseError);

    if (ordersResult.success) {
      return ordersResult.data.orders;
    } else {
      logger.error('Error loading orders', {
        component: 'useOrders',
        action: 'loadOrders'
      }, ordersResult.error);
      throw ordersResult.error;
    }
  }, []);

  // Search orders
  const searchOrders = useCallback(async (term: string) => {
    const ordersResult = await safeAsync(() => ordersService.searchOrders(term), handleFirebaseError);

    if (ordersResult.success) {
      return ordersResult.data.orders;
    } else {
      logger.error('Error searching orders', {
        component: 'useOrders',
        action: 'searchOrders',
        term
      }, ordersResult.error);
      throw ordersResult.error;
    }
  }, []);

  // Filter orders by status
  const filterByStatus = useCallback(async (status: string) => {
    const ordersResult = await safeAsync(() => ordersService.getOrdersByStatus(status), handleFirebaseError);

    if (ordersResult.success) {
      return ordersResult.data.orders;
    } else {
      logger.error('Error filtering orders by status', {
        component: 'useOrders',
        action: 'filterByStatus',
        status
      }, ordersResult.error);
      throw ordersResult.error;
    }
  }, []);

  // Update order status
  const updateOrderStatus = useCallback(async (orderId: string, status: Order['status']) => {
    const updateResult = await safeAsync(() => ordersService.updateOrderStatus(orderId, status), handleFirebaseError);
    
    if (updateResult.success) {
      // Update local state
      setData(prevOrders => 
        prevOrders.map(order => 
          order.id === orderId 
            ? { ...order, status, updatedAt: new Date() }
            : order
        )
      );
      logger.info('Order status updated successfully', {
        component: 'useOrders',
        action: 'updateOrderStatus',
        orderId,
        status
      });
    } else {
      logger.error('Error updating order status', {
        component: 'useOrders',
        action: 'updateOrderStatus',
        orderId,
        status
      }, updateResult.error);
      throw updateResult.error;
    }
  }, [setData]);

  // Initialize orders on mount
  useEffect(() => {
    execute(loadOrders).then(() => {
      logger.info('Orders loaded successfully', {
        component: 'useOrders',
        action: 'initialize'
      });
    }).catch(error => {
      logger.error('Error loading orders on mount', {
        component: 'useOrders',
        action: 'initialize'
      }, error);
    });
  }, [execute, loadOrders]);

  // Filter orders based on current filters
  const filteredOrders = orders.filter(order => {
    const matchesSearch = !searchTerm || 
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return {
    orders: filteredOrders,
    allOrders: orders,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    searchOrders,
    filterByStatus,
    updateOrderStatus,
    refreshOrders: () => execute(loadOrders)
  };
}

// Services hook
export function useServices() {
  const { data: services, loading, error, execute, setData } = useAsyncState<Service[]>([]);

  const loadServices = useCallback(async () => {
    const servicesResult = await safeAsync(() => servicesService.getServices(), handleFirebaseError);
    
    if (servicesResult.success) {
      return servicesResult.data.services;
    } else {
      logger.error('Error loading services', {
        component: 'useServices',
        action: 'loadServices'
      }, servicesResult.error);
      throw servicesResult.error;
    }
  }, []);

  const addService = useCallback(async (service: Omit<Service, 'id' | 'createdAt' | 'updatedAt'>) => {
    const addResult = await safeAsync(() => servicesService.addService(service), handleFirebaseError);
    
    if (addResult.success) {
      const newService: Service = {
        ...service,
        id: addResult.data.serviceId,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      setData(prev => [...prev, newService]);
      logger.info('Service added successfully', {
        component: 'useServices',
        action: 'addService',
        serviceId: newService.id
      });
      return newService;
    } else {
      logger.error('Error adding service', {
        component: 'useServices',
        action: 'addService'
      }, addResult.error);
      throw addResult.error;
    }
  }, [setData]);

  const updateService = useCallback(async (serviceId: string, updates: Partial<Service>) => {
    const updateResult = await safeAsync(() => servicesService.updateService(serviceId, updates), handleFirebaseError);
    
    if (updateResult.success) {
      setData(prev => 
        prev.map(service => 
          service.id === serviceId 
            ? { ...service, ...updates, updatedAt: new Date() }
            : service
        )
      );
      logger.info('Service updated successfully', {
        component: 'useServices',
        action: 'updateService',
        serviceId
      });
    } else {
      logger.error('Error updating service', {
        component: 'useServices',
        action: 'updateService',
        serviceId
      }, updateResult.error);
      throw updateResult.error;
    }
  }, [setData]);

  const deleteService = useCallback(async (serviceId: string) => {
    const deleteResult = await safeAsync(() => servicesService.deleteService(serviceId), handleFirebaseError);
    
    if (deleteResult.success) {
      setData(prev => prev.filter(service => service.id !== serviceId));
      logger.info('Service deleted successfully', {
        component: 'useServices',
        action: 'deleteService',
        serviceId
      });
    } else {
      logger.error('Error deleting service', {
        component: 'useServices',
        action: 'deleteService',
        serviceId
      }, deleteResult.error);
      throw deleteResult.error;
    }
  }, [setData]);

  useEffect(() => {
    execute(loadServices);
  }, [execute, loadServices]);

  return {
    services,
    loading,
    error,
    addService,
    updateService,
    deleteService,
    refreshServices: () => execute(loadServices)
  };
}

// Products hook
export function useProducts() {
  const { data: products, loading, error, execute, setData } = useAsyncState<Product[]>([]);

  const loadProducts = useCallback(async () => {
    const productsResult = await safeAsync(() => productsService.getProducts(), handleFirebaseError);
    
    if (productsResult.success) {
      return productsResult.data.products;
    } else {
      logger.error('Error loading products', {
        component: 'useProducts',
        action: 'loadProducts'
      }, productsResult.error);
      throw productsResult.error;
    }
  }, []);

  const addProduct = useCallback(async (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    const addResult = await safeAsync(() => productsService.addProduct(product), handleFirebaseError);
    
    if (addResult.success) {
      const newProduct: Product = {
        ...product,
        id: addResult.data.productId,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      setData(prev => [...prev, newProduct]);
      logger.info('Product added successfully', {
        component: 'useProducts',
        action: 'addProduct',
        productId: newProduct.id
      });
      return newProduct;
    } else {
      logger.error('Error adding product', {
        component: 'useProducts',
        action: 'addProduct'
      }, addResult.error);
      throw addResult.error;
    }
  }, [setData]);

  const updateProduct = useCallback(async (productId: string, updates: Partial<Product>) => {
    const updateResult = await safeAsync(() => productsService.updateProduct(productId, updates), handleFirebaseError);
    
    if (updateResult.success) {
      setData(prev => 
        prev.map(product => 
          product.id === productId 
            ? { ...product, ...updates, updatedAt: new Date() }
            : product
        )
      );
      logger.info('Product updated successfully', {
        component: 'useProducts',
        action: 'updateProduct',
        productId
      });
    } else {
      logger.error('Error updating product', {
        component: 'useProducts',
        action: 'updateProduct',
        productId
      }, updateResult.error);
      throw updateResult.error;
    }
  }, [setData]);

  const deleteProduct = useCallback(async (productId: string) => {
    const deleteResult = await safeAsync(() => productsService.deleteProduct(productId), handleFirebaseError);
    
    if (deleteResult.success) {
      setData(prev => prev.filter(product => product.id !== productId));
      logger.info('Product deleted successfully', {
        component: 'useProducts',
        action: 'deleteProduct',
        productId
      });
    } else {
      logger.error('Error deleting product', {
        component: 'useProducts',
        action: 'deleteProduct',
        productId
      }, deleteResult.error);
      throw deleteResult.error;
    }
  }, [setData]);

  useEffect(() => {
    execute(loadProducts);
  }, [execute, loadProducts]);

  return {
    products,
    loading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
    refreshProducts: () => execute(loadProducts)
  };
}

// Users hook
export function useUsers() {
  const { data: users, loading, error, execute, setData } = useAsyncState<User[]>([]);

  const loadUsers = useCallback(async () => {
    const usersResult = await safeAsync(() => usersService.getUsers(), handleFirebaseError);
    
    if (usersResult.success) {
      return usersResult.data.users;
    } else {
      logger.error('Error loading users', {
        component: 'useUsers',
        action: 'loadUsers'
      }, usersResult.error);
      throw usersResult.error;
    }
  }, []);

  const addUser = useCallback(async (user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => {
    const addResult = await safeAsync(() => usersService.addUser(user), handleFirebaseError);
    
    if (addResult.success) {
      const newUser: User = {
        ...user,
        id: addResult.data.userId,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      setData(prev => [...prev, newUser]);
      logger.info('User added successfully', {
        component: 'useUsers',
        action: 'addUser',
        userId: newUser.id
      });
      return newUser;
    } else {
      logger.error('Error adding user', {
        component: 'useUsers',
        action: 'addUser'
      }, addResult.error);
      throw addResult.error;
    }
  }, [setData]);

  const updateUser = useCallback(async (userId: string, updates: Partial<User>) => {
    const updateResult = await safeAsync(() => usersService.updateUser(userId, updates), handleFirebaseError);
    
    if (updateResult.success) {
      setData(prev => 
        prev.map(user => 
          user.id === userId 
            ? { ...user, ...updates, updatedAt: new Date() }
            : user
        )
      );
      logger.info('User updated successfully', {
        component: 'useUsers',
        action: 'updateUser',
        userId
      });
    } else {
      logger.error('Error updating user', {
        component: 'useUsers',
        action: 'updateUser',
        userId
      }, updateResult.error);
      throw updateResult.error;
    }
  }, [setData]);

  const deleteUser = useCallback(async (userId: string) => {
    const deleteResult = await safeAsync(() => usersService.deleteUser(userId), handleFirebaseError);
    
    if (deleteResult.success) {
      setData(prev => prev.filter(user => user.id !== userId));
      logger.info('User deleted successfully', {
        component: 'useUsers',
        action: 'deleteUser',
        userId
      });
    } else {
      logger.error('Error deleting user', {
        component: 'useUsers',
        action: 'deleteUser',
        userId
      }, deleteResult.error);
      throw deleteResult.error;
    }
  }, [setData]);

  useEffect(() => {
    execute(loadUsers);
  }, [execute, loadUsers]);

  return {
    users,
    loading,
    error,
    addUser,
    updateUser,
    deleteUser,
    refreshUsers: () => execute(loadUsers)
  };
}

// Messages hook
export function useMessages() {
  const { data: messages, loading, error, execute, setData } = useAsyncState<Message[]>([]);

  const loadMessages = useCallback(async () => {
    const messagesResult = await safeAsync(() => messagesService.getMessages(), handleFirebaseError);
    
    if (messagesResult.success) {
      return messagesResult.data.messages;
    } else {
      logger.error('Error loading messages', {
        component: 'useMessages',
        action: 'loadMessages'
      }, messagesResult.error);
      throw messagesResult.error;
    }
  }, []);

  const addMessage = useCallback(async (message: Omit<Message, 'id' | 'createdAt' | 'updatedAt'>) => {
    const addResult = await safeAsync(() => messagesService.addMessage(message), handleFirebaseError);
    
    if (addResult.success) {
      const newMessage: Message = {
        ...message,
        id: addResult.data.messageId,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      setData(prev => [...prev, newMessage]);
      logger.info('Message added successfully', {
        component: 'useMessages',
        action: 'addMessage',
        messageId: newMessage.id
      });
      return newMessage;
    } else {
      logger.error('Error adding message', {
        component: 'useMessages',
        action: 'addMessage'
      }, addResult.error);
      throw addResult.error;
    }
  }, [setData]);

  const markAsRead = useCallback(async (messageId: string, isRead: boolean = true) => {
    const updateResult = await safeAsync(() => messagesService.markAsRead(messageId, isRead), handleFirebaseError);
    
    if (updateResult.success) {
      setData(prev => 
        prev.map(message => 
          message.id === messageId 
            ? { ...message, isRead, updatedAt: new Date() }
            : message
        )
      );
      logger.info('Message marked as read', {
        component: 'useMessages',
        action: 'markAsRead',
        messageId,
        isRead
      });
    } else {
      logger.error('Error marking message as read', {
        component: 'useMessages',
        action: 'markAsRead',
        messageId,
        isRead
      }, updateResult.error);
      throw updateResult.error;
    }
  }, [setData]);

  const deleteMessage = useCallback(async (messageId: string) => {
    const deleteResult = await safeAsync(() => messagesService.deleteMessage(messageId), handleFirebaseError);
    
    if (deleteResult.success) {
      setData(prev => prev.filter(message => message.id !== messageId));
      logger.info('Message deleted successfully', {
        component: 'useMessages',
        action: 'deleteMessage',
        messageId
      });
    } else {
      logger.error('Error deleting message', {
        component: 'useMessages',
        action: 'deleteMessage',
        messageId
      }, deleteResult.error);
      throw deleteResult.error;
    }
  }, [setData]);

  useEffect(() => {
    execute(loadMessages);
  }, [execute, loadMessages]);

  return {
    messages,
    loading,
    error,
    addMessage,
    markAsRead,
    deleteMessage,
    refreshMessages: () => execute(loadMessages)
  };
}

// Settings hook
export function useSettings() {
  const { data: settings, loading, error, execute, setData } = useAsyncState<Settings | null>(null);

  const loadSettings = useCallback(async () => {
    const settingsResult = await safeAsync(() => settingsService.getSettings(), handleFirebaseError);
    
    if (settingsResult.success) {
      return settingsResult.data.settings;
    } else {
      logger.error('Error loading settings', {
        component: 'useSettings',
        action: 'loadSettings'
      }, settingsResult.error);
      throw settingsResult.error;
    }
  }, []);

  const updateSettings = useCallback(async (updates: Partial<Settings>) => {
    const updateResult = await safeAsync(() => settingsService.updateSettings(updates), handleFirebaseError);
    
    if (updateResult.success) {
      setData(prev => prev ? { ...prev, ...updates, updatedAt: new Date() } : null);
      logger.info('Settings updated successfully', {
        component: 'useSettings',
        action: 'updateSettings'
      });
    } else {
      logger.error('Error updating settings', {
        component: 'useSettings',
        action: 'updateSettings'
      }, updateResult.error);
      throw updateResult.error;
    }
  }, [setData]);

  useEffect(() => {
    execute(loadSettings);
  }, [execute, loadSettings]);

  return {
    settings,
    loading,
    error,
    updateSettings,
    refreshSettings: () => execute(loadSettings)
  };
}
