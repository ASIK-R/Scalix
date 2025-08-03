import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  onSnapshot,
  Timestamp,
  DocumentSnapshot,
  QueryDocumentSnapshot
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, storage } from '../lib/firebase';

// Types for your data models
export interface Order {
  id: string;
  orderNumber: string;
  customer: string;
  email: string;
  amount: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  date: Date;
  items: string[];
  screenshot?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  imageUrl?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'moderator';
  isBlocked: boolean;
  avatar?: string;
  createdAt: Date;
  lastLogin?: Date;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied';
  createdAt: Date;
  updatedAt: Date;
}

export interface Settings {
  id: string;
  siteName: string;
  siteDescription: string;
  contactEmail: string;
  maintenanceMode: boolean;
  allowRegistration: boolean;
  updatedAt: Date;
}

// Collection names
const COLLECTIONS = {
  ORDERS: 'orders',
  SERVICES: 'services',
  PRODUCTS: 'products',
  USERS: 'users',
  MESSAGES: 'messages',
  SETTINGS: 'settings'
};

// Helper function to convert Firestore timestamp to Date
const convertTimestamp = (timestamp: Timestamp | Date | string | number | unknown): Date => {
  if (timestamp && typeof timestamp === 'object' && 'toDate' in timestamp) {
    return (timestamp as Timestamp).toDate();
  }
  return new Date(timestamp as string | number | Date);
};

// Helper function to convert data from Firestore
const convertDocumentData = (doc: QueryDocumentSnapshot | DocumentSnapshot) => {
  const data = doc.data();
  if (!data) return null;
  
  // Convert all Timestamp fields to Date objects
  const convertedData = { ...data };
  Object.keys(convertedData).forEach(key => {
    if (convertedData[key] instanceof Timestamp) {
      convertedData[key] = convertedData[key].toDate();
    }
  });
  
  return {
    id: doc.id,
    ...convertedData
  };
};

// Orders Service
export const ordersService = {
  // Get all orders with pagination
  async getOrders(pageSize = 10, lastDoc?: QueryDocumentSnapshot) {
    try {
      let q = query(
        collection(db, COLLECTIONS.ORDERS),
        orderBy('createdAt', 'desc'),
        limit(pageSize)
      );
      
      if (lastDoc) {
        q = query(q, startAfter(lastDoc));
      }
      
      const snapshot = await getDocs(q);
      const orders = snapshot.docs.map(doc => convertDocumentData(doc) as Order);
      const lastVisible = snapshot.docs[snapshot.docs.length - 1];
      
      return { orders, lastVisible };
    } catch (error) {
      console.error('Error fetching orders:', error);
      throw error;
    }
  },

  // Get orders by status
  async getOrdersByStatus(status: string, pageSize = 10) {
    try {
      const q = query(
        collection(db, COLLECTIONS.ORDERS),
        where('status', '==', status),
        orderBy('createdAt', 'desc'),
        limit(pageSize)
      );
      
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => convertDocumentData(doc) as Order);
    } catch (error) {
      console.error('Error fetching orders by status:', error);
      throw error;
    }
  },

  // Search orders
  async searchOrders(searchTerm: string) {
    try {
      // Note: Firestore doesn't support full-text search natively
      // This is a basic implementation - for production, consider Algolia or similar
      const q = query(collection(db, COLLECTIONS.ORDERS));
      const snapshot = await getDocs(q);
      
      const orders = snapshot.docs.map(doc => convertDocumentData(doc) as Order);
      return orders.filter(order => 
        order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
    } catch (error) {
      console.error('Error searching orders:', error);
      throw error;
    }
  },

  // Update order status
  async updateOrderStatus(orderId: string, status: Order['status']) {
    try {
      const orderRef = doc(db, COLLECTIONS.ORDERS, orderId);
      await updateDoc(orderRef, {
        status,
        updatedAt: new Date()
      });
    } catch (error) {
      console.error('Error updating order status:', error);
      throw error;
    }
  },

  // Bulk update order status
  async bulkUpdateOrderStatus(orderIds: string[], status: Order['status']) {
    try {
      const promises = orderIds.map(id => 
        updateDoc(doc(db, COLLECTIONS.ORDERS, id), {
          status,
          updatedAt: new Date()
        })
      );
      await Promise.all(promises);
    } catch (error) {
      console.error('Error bulk updating orders:', error);
      throw error;
    }
  },

  // Upload order screenshot
  async uploadScreenshot(orderId: string, file: File) {
    try {
      const storageRef = ref(storage, `orders/${orderId}/${file.name}`);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      
      // Update order with screenshot URL
      const orderRef = doc(db, COLLECTIONS.ORDERS, orderId);
      await updateDoc(orderRef, {
        screenshot: downloadURL,
        updatedAt: new Date()
      });
      
      return downloadURL;
    } catch (error) {
      console.error('Error uploading screenshot:', error);
      throw error;
    }
  },

  // Real-time orders listener
  onOrdersSnapshot(callback: (orders: Order[]) => void) {
    const q = query(
      collection(db, COLLECTIONS.ORDERS),
      orderBy('createdAt', 'desc')
    );
    
    return onSnapshot(q, (snapshot) => {
      const orders = snapshot.docs.map(doc => convertDocumentData(doc) as Order);
      callback(orders);
    });
  }
};

// Services Service
export const servicesService = {
  async getServices() {
    try {
      const q = query(collection(db, COLLECTIONS.SERVICES), orderBy('name'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => convertDocumentData(doc) as Service);
    } catch (error) {
      console.error('Error fetching services:', error);
      throw error;
    }
  },

  async addService(service: Omit<Service, 'id' | 'createdAt' | 'updatedAt'>) {
    try {
      const now = new Date();
      const docRef = await addDoc(collection(db, COLLECTIONS.SERVICES), {
        ...service,
        createdAt: now,
        updatedAt: now
      });
      return docRef.id;
    } catch (error) {
      console.error('Error adding service:', error);
      throw error;
    }
  },

  async updateService(serviceId: string, updates: Partial<Service>) {
    try {
      const serviceRef = doc(db, COLLECTIONS.SERVICES, serviceId);
      await updateDoc(serviceRef, {
        ...updates,
        updatedAt: new Date()
      });
    } catch (error) {
      console.error('Error updating service:', error);
      throw error;
    }
  },

  async deleteService(serviceId: string) {
    try {
      await deleteDoc(doc(db, COLLECTIONS.SERVICES, serviceId));
    } catch (error) {
      console.error('Error deleting service:', error);
      throw error;
    }
  }
};

// Products Service
export const productsService = {
  async getProducts() {
    try {
      const q = query(collection(db, COLLECTIONS.PRODUCTS), orderBy('name'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => convertDocumentData(doc) as Product);
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  async addProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) {
    try {
      const now = new Date();
      const docRef = await addDoc(collection(db, COLLECTIONS.PRODUCTS), {
        ...product,
        createdAt: now,
        updatedAt: now
      });
      return docRef.id;
    } catch (error) {
      console.error('Error adding product:', error);
      throw error;
    }
  },

  async updateProduct(productId: string, updates: Partial<Product>) {
    try {
      const productRef = doc(db, COLLECTIONS.PRODUCTS, productId);
      await updateDoc(productRef, {
        ...updates,
        updatedAt: new Date()
      });
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  },

  async deleteProduct(productId: string) {
    try {
      await deleteDoc(doc(db, COLLECTIONS.PRODUCTS, productId));
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  },

  async uploadProductImage(productId: string, file: File) {
    try {
      const storageRef = ref(storage, `products/${productId}/${file.name}`);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      
      // Update product with image URL
      const productRef = doc(db, COLLECTIONS.PRODUCTS, productId);
      await updateDoc(productRef, {
        imageUrl: downloadURL,
        updatedAt: new Date()
      });
      
      return downloadURL;
    } catch (error) {
      console.error('Error uploading product image:', error);
      throw error;
    }
  }
};

// Users Service
export const usersService = {
  async getUsers() {
    try {
      const q = query(collection(db, COLLECTIONS.USERS), orderBy('name'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => convertDocumentData(doc) as User);
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  },

  async updateUser(userId: string, updates: Partial<User>) {
    try {
      const userRef = doc(db, COLLECTIONS.USERS, userId);
      await updateDoc(userRef, updates);
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  },

  async toggleUserBlock(userId: string, isBlocked: boolean) {
    try {
      const userRef = doc(db, COLLECTIONS.USERS, userId);
      await updateDoc(userRef, { isBlocked });
    } catch (error) {
      console.error('Error toggling user block:', error);
      throw error;
    }
  }
};

// Messages Service
export const messagesService = {
  async getMessages() {
    try {
      const q = query(collection(db, COLLECTIONS.MESSAGES), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => convertDocumentData(doc) as Message);
    } catch (error) {
      console.error('Error fetching messages:', error);
      throw error;
    }
  },

  async updateMessageStatus(messageId: string, status: Message['status']) {
    try {
      const messageRef = doc(db, COLLECTIONS.MESSAGES, messageId);
      await updateDoc(messageRef, {
        status,
        updatedAt: new Date()
      });
    } catch (error) {
      console.error('Error updating message status:', error);
      throw error;
    }
  },

  async deleteMessage(messageId: string) {
    try {
      await deleteDoc(doc(db, COLLECTIONS.MESSAGES, messageId));
    } catch (error) {
      console.error('Error deleting message:', error);
      throw error;
    }
  }
};

// Settings Service
export const settingsService = {
  async getSettings() {
    try {
      const snapshot = await getDocs(collection(db, COLLECTIONS.SETTINGS));
      if (snapshot.empty) {
        // Create default settings if none exist
        const defaultSettings = {
          siteName: 'Digital Pink Splash',
          siteDescription: 'Your awesome SaaS platform',
          contactEmail: 'admin@digitalpinksplash.com',
          maintenanceMode: false,
          allowRegistration: true,
          updatedAt: new Date()
        };
        const docRef = await addDoc(collection(db, COLLECTIONS.SETTINGS), defaultSettings);
        return { id: docRef.id, ...defaultSettings };
      }
      
      const doc = snapshot.docs[0];
      return convertDocumentData(doc) as Settings;
    } catch (error) {
      console.error('Error fetching settings:', error);
      throw error;
    }
  },

  async updateSettings(settingsId: string, updates: Partial<Settings>) {
    try {
      const settingsRef = doc(db, COLLECTIONS.SETTINGS, settingsId);
      await updateDoc(settingsRef, {
        ...updates,
        updatedAt: new Date()
      });
    } catch (error) {
      console.error('Error updating settings:', error);
      throw error;
    }
  }
};

export default {
  orders: ordersService,
  services: servicesService,
  products: productsService,
  users: usersService,
  messages: messagesService,
  settings: settingsService
};
