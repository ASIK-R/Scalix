import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Plus, Minus, Check } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

export interface AddToCartButtonProps {
  service: {
    id: string;
    title: string;
    price: string;
    image: string;
    description?: string;
  };
  variant?: 'default' | 'compact' | 'full-width';
  showQuantityControls?: boolean;
  className?: string;
  onAddToCart?: () => void;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({
  service,
  variant = 'default',
  showQuantityControls = true,
  className = '',
  onAddToCart,
}) => {
  const { addToCart, removeFromCart, updateQuantity, isInCart, getItemQuantity } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const isItemInCart = isInCart(service.id);
  const itemQuantity = getItemQuantity(service.id);

  const handleAddToCart = async () => {
    setIsAdding(true);
    
    try {
      addToCart({
        id: service.id,
        title: service.title,
        price: service.price,
        image: service.image,
        description: service.description,
      });

      // Show success animation
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 1500);
      
      onAddToCart?.();
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setIsAdding(false);
    }
  };

  const handleIncrement = () => {
    if (isItemInCart) {
      updateQuantity(service.id, itemQuantity + 1);
    } else {
      handleAddToCart();
    }
  };

  const handleDecrement = () => {
    if (itemQuantity > 1) {
      updateQuantity(service.id, itemQuantity - 1);
    } else {
      removeFromCart(service.id);
    }
  };

  const getButtonText = () => {
    if (isAdding) return 'Adding...';
    if (showSuccess) return 'Added!';
    if (isItemInCart && variant !== 'compact') return `In Cart (${itemQuantity})`;
    return 'Add to Cart';
  };

  const getButtonIcon = () => {
    if (isAdding) return <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><ShoppingCart className="h-4 w-4" /></motion.div>;
    if (showSuccess) return <Check className="h-4 w-4 text-green-500" />;
    return <ShoppingCart className="h-4 w-4" />;
  };

  // Compact variant for space-constrained areas
  if (variant === 'compact') {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        {isItemInCart && showQuantityControls ? (
          <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDecrement}
              className="h-8 w-8 p-0 hover:bg-destructive hover:text-destructive-foreground"
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="min-w-[2rem] text-center text-sm font-medium">
              {itemQuantity}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleIncrement}
              className="h-8 w-8 p-0 hover:bg-primary hover:text-primary-foreground"
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={handleAddToCart}
            disabled={isAdding}
            className="min-w-[100px]"
          >
            {getButtonIcon()}
            {variant !== 'compact' && <span className="ml-2">{getButtonText()}</span>}
          </Button>
        )}
      </div>
    );
  }

  // Full-width variant for service cards
  if (variant === 'full-width') {
    return (
      <div className={`space-y-2 ${className}`}>
        <AnimatePresence mode="wait">
          {!isItemInCart ? (
            <motion.div
              key="add-button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Button
                variant="pink"
                className="w-full group-hover:shadow-button transition-all duration-300 font-semibold relative overflow-hidden"
                onClick={handleAddToCart}
                disabled={isAdding}
              >
                <span className="relative z-10 flex items-center justify-center">
                  {getButtonIcon()}
                  <span className="ml-2">{getButtonText()}</span>
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="quantity-controls"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-between bg-muted rounded-lg p-2"
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDecrement}
                className="h-10 w-10 rounded-full hover:bg-destructive hover:text-destructive-foreground"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <div className="flex flex-col items-center">
                <span className="text-lg font-bold">{itemQuantity}</span>
                <span className="text-xs text-muted-foreground">in cart</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleIncrement}
                className="h-10 w-10 rounded-full hover:bg-primary hover:text-primary-foreground"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
        
        {showQuantityControls && isItemInCart && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="text-center"
          >
            <Button
              variant="outline"
              size="sm"
              onClick={() => removeFromCart(service.id)}
              className="text-xs text-destructive hover:text-destructive-foreground hover:bg-destructive"
            >
              Remove from Cart
            </Button>
          </motion.div>
        )}
      </div>
    );
  }

  // Default variant
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {!isItemInCart ? (
        <Button
          variant="default"
          onClick={handleAddToCart}
          disabled={isAdding}
          className="flex-1"
        >
          {getButtonIcon()}
          <span className="ml-2">{getButtonText()}</span>
        </Button>
      ) : (
        showQuantityControls && (
          <div className="flex items-center space-x-2 flex-1">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDecrement}
              className="hover:bg-destructive hover:text-destructive-foreground"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="flex-1 text-center font-medium">
              {itemQuantity} in cart
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleIncrement}
              className="hover:bg-primary hover:text-primary-foreground"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        )
      )}
    </div>
  );
};

export default AddToCartButton;
