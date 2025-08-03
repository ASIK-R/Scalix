import React from 'react';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  ArrowRight, 
  Package, 
  Clock,
  Star,
  Heart,
  Tag,
  CreditCard,
  Zap,
  Shield
} from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

interface CartSidebarProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onOpenChange }) => {
  const { items, totalItems, totalPrice, updateQuantity, removeItem, clearCart } = useCart();

  const formatPrice = (price: number) => `৳${price.toLocaleString()}`;

  const estimatedDelivery = new Date();
  estimatedDelivery.setHours(estimatedDelivery.getHours() + 48);

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full max-w-lg p-0 flex flex-col">
        {/* Header */}
        <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-primary/5 to-blue-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <ShoppingCart className="h-5 w-5 text-primary" />
              </div>
              <div>
                <SheetTitle className="text-lg font-bold">Your Cart</SheetTitle>
                <SheetDescription className="text-sm">
                  {totalItems} {totalItems === 1 ? 'item' : 'items'} • {formatPrice(totalPrice)}
                </SheetDescription>
              </div>
            </div>
            {totalItems > 0 && (
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                {totalItems}
              </Badge>
            )}
          </div>
        </SheetHeader>

        {/* Cart Content */}
        <div className="flex-1 flex flex-col">
          {items.length === 0 ? (
            // Empty Cart State
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <div className="p-6 bg-muted/20 rounded-full mb-6">
                <Package className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Your cart is empty</h3>
              <p className="text-muted-foreground mb-6 max-w-sm leading-relaxed">
                Browse our services and add items to your cart to get started with your project.
              </p>
              <Button 
                onClick={() => onOpenChange(false)}
                className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
              >
                <ArrowRight className="mr-2 h-4 w-4" />
                Browse Services
              </Button>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <ScrollArea className="flex-1 px-6 py-4">
                <AnimatePresence>
                  <div className="space-y-4">
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="group relative bg-card border border-border rounded-xl p-4 hover:shadow-md transition-all duration-300"
                      >
                        <div className="flex space-x-4">
                          {/* Item Image */}
                          <div className="relative flex-shrink-0">
                            <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-blue-50 rounded-lg overflow-hidden">
                              {item.image ? (
                                <img 
                                  src={item.image} 
                                  alt={item.title}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                  <Package className="h-6 w-6 text-primary/60" />
                                </div>
                              )}
                            </div>
                            <Badge 
                              variant="secondary" 
                              className="absolute -top-2 -right-2 h-6 w-6 flex items-center justify-center p-0 text-xs bg-primary text-primary-foreground"
                            >
                              {item.quantity}
                            </Badge>
                          </div>

                          {/* Item Details */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1 min-w-0 pr-2">
                                <h4 className="font-semibold text-sm leading-5 truncate group-hover:text-primary transition-colors">
                                  {item.title}
                                </h4>
                                <p className="text-xs text-muted-foreground mt-1 capitalize">
                                  {item.category}
                                </p>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeItem(item.id)}
                                className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-all"
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>

                            {/* Price and Quantity Controls */}
                            <div className="flex items-center justify-between">
                              <div className="text-sm font-bold text-primary">
                                {item.price}
                              </div>
                              
                              <div className="flex items-center space-x-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="h-6 w-6 p-0 border-primary/20 hover:bg-primary/5"
                                  disabled={item.quantity <= 1}
                                >
                                  <Minus className="h-3 w-3" />
                                </Button>
                                <span className="text-sm font-medium w-6 text-center">
                                  {item.quantity}
                                </span>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="h-6 w-6 p-0 border-primary/20 hover:bg-primary/5"
                                >
                                  <Plus className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>

                            {/* Delivery Time */}
                            {item.deliveryTime && (
                              <div className="flex items-center mt-2 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3 mr-1" />
                                {item.deliveryTime}
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </AnimatePresence>

                {/* Delivery Info */}
                <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                  <div className="flex items-center mb-2">
                    <div className="p-1 bg-green-100 rounded-full mr-2">
                      <Zap className="h-3 w-3 text-green-600" />
                    </div>
                    <span className="text-sm font-semibold text-green-800">Fast Delivery</span>
                  </div>
                  <p className="text-xs text-green-700">
                    Estimated delivery: {estimatedDelivery.toLocaleDateString()} (24-48 hours)
                  </p>
                </div>

                {/* Trust Indicators */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Shield className="h-3 w-3 text-green-500" />
                    <span>Secure Payment</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Star className="h-3 w-3 text-yellow-500" />
                    <span>Quality Guaranteed</span>
                  </div>
                </div>
              </ScrollArea>

              {/* Footer */}
              <div className="border-t bg-card p-6 space-y-4">
                {/* Total */}
                <div className="flex items-center justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">{formatPrice(totalPrice)}</span>
                </div>

                {/* Actions */}
                <div className="space-y-3">
                  <Link to="/checkout" className="block" onClick={() => onOpenChange(false)}>
                    <Button className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-semibold py-3">
                      <CreditCard className="mr-2 h-4 w-4" />
                      Proceed to Checkout
                    </Button>
                  </Link>
                  
                  <div className="flex space-x-3">
                    <Button 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => onOpenChange(false)}
                    >
                      Continue Shopping
                    </Button>
                    <Button 
                      variant="ghost" 
                      onClick={clearCart}
                      className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="pt-3 border-t border-border/50">
                  <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <CreditCard className="h-3 w-3" />
                      <span>bKash</span>
                    </div>
                    <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
                    <div className="flex items-center space-x-1">
                      <Shield className="h-3 w-3" />
                      <span>Secure</span>
                    </div>
                    <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
                    <div className="flex items-center space-x-1">
                      <Zap className="h-3 w-3" />
                      <span>Fast</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CartSidebar;
