import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { toast } from 'sonner';

export interface CartItem {
  id: string;
  title: string;
  price: string;
  image: string;
  category: string;
  quantity: number;
  customizations?: {
    [key: string]: string;
  };
  deliveryTime?: string;
  description?: string;
}

interface CartContextType {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  isItemInCart: (id: string) => boolean;
  getItemQuantity: (id: string) => number;
  // Enhanced methods
  getCartSummary: () => { totalItems: number; totalPrice: number; formattedPrice: string };
  validateCart: () => boolean;
  getItemsByCategory: (category: string) => CartItem[];
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('scalix-cart');
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem('scalix-cart', JSON.stringify(items));
  }, [items]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  
  const totalPrice = items.reduce((sum, item) => {
    try {
      // Enhanced price parsing to handle different formats
      let priceStr = item.price.replace(/৳|,/g, '').trim();
      
      // Handle range prices by taking the first number
      const rangeMatch = priceStr.match(/^(\d+)/);
      if (rangeMatch) {
        priceStr = rangeMatch[1];
      }
      
      const price = parseFloat(priceStr) || 0;
      return sum + (price * item.quantity);
    } catch (error) {
      console.warn('Error parsing price for item:', item.title, error);
      return sum; // Skip items with invalid prices
    }
  }, 0);

  const addItem = (newItem: Omit<CartItem, 'quantity'>) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === newItem.id);
      
      if (existingItem) {
        toast.success(`Updated ${newItem.title} quantity in cart`);
        return prevItems.map(item =>
          item.id === newItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        toast.success(`Added ${newItem.title} to cart`);
        return [...prevItems, { ...newItem, quantity: 1 }];
      }
    });
  };

  const removeItem = (id: string) => {
    setItems(prevItems => {
      const itemToRemove = prevItems.find(item => item.id === id);
      if (itemToRemove) {
        toast.success(`Removed ${itemToRemove.title} from cart`);
      }
      return prevItems.filter(item => item.id !== id);
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }

    setItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    toast.success('Cart cleared');
  };

  const isItemInCart = (id: string) => {
    return items.some(item => item.id === id);
  };

  const getItemQuantity = (id: string) => {
    const item = items.find(item => item.id === id);
    return item ? item.quantity : 0;
  };

  // Enhanced methods
  const getCartSummary = () => {
    return {
      totalItems,
      totalPrice,
      formattedPrice: `৳${totalPrice.toLocaleString()}`
    };
  };

  const validateCart = (): boolean => {
    // Check if all items have valid data
    return items.every(item => {
      return item.id && 
             item.title && 
             item.price && 
             item.quantity > 0 &&
             !isNaN(parseFloat(item.price.replace(/৳|,/g, '')));
    });
  };

  const getItemsByCategory = (category: string): CartItem[] => {
    return items.filter(item => 
      item.category.toLowerCase() === category.toLowerCase()
    );
  };

  const value: CartContextType = {
    items,
    totalItems,
    totalPrice,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    isItemInCart,
    getItemQuantity,
    getCartSummary,
    validateCart,
    getItemsByCategory,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
