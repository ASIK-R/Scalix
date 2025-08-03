import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { ShoppingCart, Plus, Zap } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import CartSidebar from './CartSidebar';

interface CartButtonProps {
  variant?: 'header' | 'floating' | 'compact';
  className?: string;
}

const CartButton: React.FC<CartButtonProps> = ({ 
  variant = 'header', 
  className = '' 
}) => {
  const { totalItems, totalPrice } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const formatPrice = (price: number) => `৳${price.toLocaleString()}`;

  const getButtonContent = () => {
    switch (variant) {
      case 'floating':
        return (
          <motion.div
            className={`fixed bottom-6 right-6 z-50 ${className}`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    onClick={() => setIsCartOpen(true)}
                    className="h-14 w-14 rounded-full shadow-2xl bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 border-2 border-white/20"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                  >
                    <div className="relative">
                      <ShoppingCart className="h-6 w-6" />
                      <AnimatePresence>
                        {totalItems > 0 && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            className="absolute -top-2 -right-2"
                          >
                            <Badge className="h-5 w-5 flex items-center justify-center p-0 text-xs bg-red-500 hover:bg-red-500 border-2 border-white">
                              {totalItems > 99 ? '99+' : totalItems}
                            </Badge>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="left" className="bg-popover border border-border">
                  <div className="text-center">
                    <div className="font-semibold">Cart</div>
                    <div className="text-sm text-muted-foreground">
                      {totalItems} items • {formatPrice(totalPrice)}
                    </div>
                  </div>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </motion.div>
        );

      case 'compact':
        return (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCartOpen(true)}
            className={`relative hover:bg-primary/5 transition-all duration-300 ${className}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="relative">
              <ShoppingCart className="h-4 w-4" />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1"
                  >
                    <Badge className="h-4 w-4 flex items-center justify-center p-0 text-xs bg-primary hover:bg-primary">
                      {totalItems > 9 ? '9+' : totalItems}
                    </Badge>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Button>
        );

      default: // header variant
        return (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsCartOpen(true)}
                  className={`relative hover:bg-primary/5 transition-all duration-300 ${className}`}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <motion.div
                        animate={isHovered && totalItems > 0 ? { rotate: [0, -10, 10, 0] } : {}}
                        transition={{ duration: 0.3 }}
                      >
                        <ShoppingCart className="h-4 w-4" />
                      </motion.div>
                      <AnimatePresence>
                        {totalItems > 0 && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            className="absolute -top-1 -right-1"
                          >
                            <Badge className="h-5 w-5 flex items-center justify-center p-0 text-xs bg-primary hover:bg-primary animate-pulse">
                              {totalItems > 99 ? '99+' : totalItems}
                            </Badge>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    
                    {/* Desktop price display */}
                    <AnimatePresence>
                      {totalItems > 0 && (
                        <motion.div
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: 'auto' }}
                          exit={{ opacity: 0, width: 0 }}
                          className="hidden lg:block overflow-hidden"
                        >
                          <span className="text-xs font-medium text-primary whitespace-nowrap">
                            {formatPrice(totalPrice)}
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="bg-popover border border-border">
                <div className="text-center">
                  <div className="font-semibold flex items-center space-x-1">
                    <ShoppingCart className="h-3 w-3" />
                    <span>Shopping Cart</span>
                  </div>
                  {totalItems > 0 ? (
                    <div className="text-sm text-muted-foreground mt-1">
                      {totalItems} {totalItems === 1 ? 'item' : 'items'} • {formatPrice(totalPrice)}
                    </div>
                  ) : (
                    <div className="text-sm text-muted-foreground mt-1">
                      Cart is empty
                    </div>
                  )}
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
    }
  };

  return (
    <>
      {getButtonContent()}
      <CartSidebar isOpen={isCartOpen} onOpenChange={setIsCartOpen} />
    </>
  );
};

export default CartButton;
