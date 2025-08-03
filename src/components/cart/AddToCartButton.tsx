import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Plus, Check, Minus, Zap } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

interface Service {
  id: string;
  title: string;
  price: string;
  image?: string;
  category: string;
  description?: string;
  deliveryTime?: string;
}

interface AddToCartButtonProps {
  service: Service;
  variant?: 'default' | 'compact' | 'floating' | 'card';
  className?: string;
  showQuantity?: boolean;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({
  service,
  variant = 'default',
  className = '',
  showQuantity = true,
}) => {
  const { addItem, isItemInCart, getItemQuantity, updateQuantity, removeItem } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const quantity = getItemQuantity(service.id);
  const inCart = isItemInCart(service.id);

  const handleAddToCart = async () => {
    setIsAdding(true);
    
    // Add item to cart
    addItem({
      id: service.id,
      title: service.title,
      price: service.price,
      image: service.image || '',
      category: service.category,
      description: service.description,
      deliveryTime: service.deliveryTime || '24-48 hours',
    });

    // Show success animation
    setShowSuccess(true);
    
    setTimeout(() => {
      setIsAdding(false);
      setShowSuccess(false);
    }, 1500);
  };

  const handleIncrement = () => {
    updateQuantity(service.id, quantity + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      updateQuantity(service.id, quantity - 1);
    } else {
      removeItem(service.id);
    }
  };

  // Compact variant for service cards
  if (variant === 'compact') {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        {inCart && showQuantity ? (
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDecrement}
              className="h-8 w-8 p-0 border-primary/20 hover:bg-primary/5"
            >
              <Minus className="h-3 w-3" />
            </Button>
            <Badge variant="secondary" className="bg-primary/10 text-primary font-semibold px-2">
              {quantity}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={handleIncrement}
              className="h-8 w-8 p-0 border-primary/20 hover:bg-primary/5"
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
        ) : (
          <Button
            onClick={handleAddToCart}
            disabled={isAdding}
            size="sm"
            className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-medium"
          >
            <AnimatePresence mode="wait">
              {showSuccess ? (
                <motion.div
                  key="success"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="flex items-center"
                >
                  <Check className="h-4 w-4 mr-1" />
                  Added!
                </motion.div>
              ) : (
                <motion.div
                  key="add"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="flex items-center"
                >
                  <ShoppingCart className="h-4 w-4 mr-1" />
                  Add to Cart
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        )}
      </div>
    );
  }

  // Card variant for service grid
  if (variant === 'card') {
    return (
      <div className={`w-full ${className}`}>
        {inCart && showQuantity ? (
          <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg border border-primary/20">
            <span className="text-sm font-medium text-primary">In Cart</span>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleDecrement}
                className="h-7 w-7 p-0 border-primary/20 hover:bg-primary/5"
              >
                <Minus className="h-3 w-3" />
              </Button>
              <Badge variant="secondary" className="bg-primary text-primary-foreground font-semibold min-w-[2rem] justify-center">
                {quantity}
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={handleIncrement}
                className="h-7 w-7 p-0 border-primary/20 hover:bg-primary/5"
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          </div>
        ) : (
          <Button
            onClick={handleAddToCart}
            disabled={isAdding}
            className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-semibold py-2.5"
          >
            <AnimatePresence mode="wait">
              {showSuccess ? (
                <motion.div
                  key="success"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="flex items-center"
                >
                  <Check className="h-4 w-4 mr-2" />
                  Added to Cart!
                </motion.div>
              ) : isAdding ? (
                <motion.div
                  key="adding"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="flex items-center"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                  </motion.div>
                  Adding...
                </motion.div>
              ) : (
                <motion.div
                  key="add"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="flex items-center"
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Add to Cart
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        )}
      </div>
    );
  }

  // Floating variant
  if (variant === 'floating') {
    return (
      <motion.div
        className={`fixed bottom-20 right-6 z-40 ${className}`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Button
          onClick={handleAddToCart}
          disabled={isAdding}
          className="h-12 px-6 rounded-full shadow-xl bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-semibold border-2 border-white/20"
        >
          <AnimatePresence mode="wait">
            {showSuccess ? (
              <motion.div
                key="success"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="flex items-center"
              >
                <Check className="h-5 w-5 mr-2" />
                Added!
              </motion.div>
            ) : (
              <motion.div
                key="add"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="flex items-center"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </motion.div>
            )}
          </AnimatePresence>
        </Button>
      </motion.div>
    );
  }

  // Default variant
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {inCart && showQuantity ? (
        <div className="flex items-center space-x-3 p-2 bg-primary/5 rounded-lg border border-primary/20">
          <span className="text-sm font-medium text-primary">In Cart:</span>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDecrement}
              className="h-8 w-8 p-0 border-primary/20 hover:bg-primary/5"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <Badge variant="secondary" className="bg-primary text-primary-foreground font-semibold px-3">
              {quantity}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={handleIncrement}
              className="h-8 w-8 p-0 border-primary/20 hover:bg-primary/5"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ) : (
        <Button
          onClick={handleAddToCart}
          disabled={isAdding}
          className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-semibold px-6"
        >
          <AnimatePresence mode="wait">
            {showSuccess ? (
              <motion.div
                key="success"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="flex items-center"
              >
                <Check className="h-4 w-4 mr-2" />
                Added to Cart!
              </motion.div>
            ) : isAdding ? (
              <motion.div
                key="adding"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="flex items-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                </motion.div>
                Adding to Cart...
              </motion.div>
            ) : (
              <motion.div
                key="add"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="flex items-center"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add to Cart
              </motion.div>
            )}
          </AnimatePresence>
        </Button>
      )}
    </div>
  );
};

export default AddToCartButton;
