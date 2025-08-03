import React from 'react';
import { ChevronDown, ArrowUpDown, TrendingUp, DollarSign, Star, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export type SortOption = 'popularity' | 'price-low' | 'price-high' | 'rating' | 'newest';

interface SortItem {
  value: SortOption;
  label: string;
  description?: string;
  icon: React.ReactNode;
}

interface SortDropdownProps {
  currentSort: SortOption;
  onSortChange: (sort: SortOption) => void;
  className?: string;
  variant?: 'default' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

const sortOptions: SortItem[] = [
  {
    value: 'popularity',
    label: 'Most Popular',
    description: 'Based on orders and reviews',
    icon: <TrendingUp className="h-4 w-4" />,
  },
  {
    value: 'rating',
    label: 'Highest Rated',
    description: 'Best customer reviews',
    icon: <Star className="h-4 w-4" />,
  },
  {
    value: 'price-low',
    label: 'Price: Low to High',
    description: 'Most affordable first',
    icon: <DollarSign className="h-4 w-4" />,
  },
  {
    value: 'price-high',
    label: 'Price: High to Low',
    description: 'Premium services first',
    icon: <DollarSign className="h-4 w-4" />,
  },
  {
    value: 'newest',
    label: 'Newest First',
    description: 'Latest additions',
    icon: <Clock className="h-4 w-4" />,
  },
];

const SortDropdown: React.FC<SortDropdownProps> = ({
  currentSort,
  onSortChange,
  className,
  variant = 'outline',
  size = 'md',
}) => {
  const currentSortItem = sortOptions.find(option => option.value === currentSort);

  const sizeClasses = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-10 px-4 text-sm',
    lg: 'h-12 px-6 text-base',
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={variant}
          className={cn(
            sizeClasses[size],
            "justify-between min-w-[160px] border-2 hover:border-primary/50 transition-all duration-200",
            className
          )}
        >
          <div className="flex items-center gap-2">
            <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">
              {currentSortItem ? currentSortItem.label : 'Sort by'}
            </span>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent 
        className="w-[240px] p-2" 
        align="end"
        sideOffset={8}
      >
        <DropdownMenuLabel className="flex items-center gap-2 px-2 py-1 text-xs font-semibold text-muted-foreground">
          <ArrowUpDown className="h-3 w-3" />
          Sort Options
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {sortOptions.map((option, index) => (
          <motion.div
            key={option.value}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <DropdownMenuItem
              onClick={() => onSortChange(option.value)}
              className={cn(
                "flex items-start gap-3 p-3 cursor-pointer rounded-lg transition-all duration-200",
                "hover:bg-accent/50 focus:bg-accent/50",
                currentSort === option.value && "bg-primary/10 text-primary border border-primary/20"
              )}
            >
              <div className={cn(
                "mt-0.5 p-1.5 rounded-md transition-colors duration-200",
                currentSort === option.value 
                  ? "bg-primary/20 text-primary" 
                  : "bg-muted text-muted-foreground"
              )}>
                {option.icon}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className={cn(
                    "font-medium text-sm",
                    currentSort === option.value && "text-primary"
                  )}>
                    {option.label}
                  </span>
                  {currentSort === option.value && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-2 h-2 bg-primary rounded-full"
                    />
                  )}
                </div>
                {option.description && (
                  <p className="text-xs text-muted-foreground mt-0.5 leading-tight">
                    {option.description}
                  </p>
                )}
              </div>
            </DropdownMenuItem>
          </motion.div>
        ))}
        
        {/* Quick reset option */}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => onSortChange('popularity')}
          className="flex items-center gap-2 p-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <TrendingUp className="h-3 w-3" />
          Reset to Popular
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default SortDropdown;
