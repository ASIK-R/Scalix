import React from 'react';
import { X, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface FilterChip {
  id: string;
  label: string;
  count?: number;
  color?: string;
}

interface FilterChipsProps {
  title?: string;
  chips: FilterChip[];
  selectedChips: string[];
  onChipToggle: (chipId: string) => void;
  onClearAll?: () => void;
  allowMultiple?: boolean;
  className?: string;
  variant?: 'default' | 'colored' | 'outline';
}

const FilterChips: React.FC<FilterChipsProps> = ({
  title = "Filter by Category",
  chips,
  selectedChips,
  onChipToggle,
  onClearAll,
  allowMultiple = true,
  className,
  variant = 'default',
}) => {
  const getChipVariant = (chipId: string, chipColor?: string) => {
    const isSelected = selectedChips.includes(chipId);
    
    if (variant === 'colored' && chipColor) {
      return isSelected ? 'default' : 'outline';
    }
    
    return isSelected ? 'default' : 'outline';
  };

  const getChipStyle = (chipId: string, chipColor?: string) => {
    const isSelected = selectedChips.includes(chipId);
    
    if (variant === 'colored' && chipColor && isSelected) {
      return {
        backgroundColor: chipColor,
        borderColor: chipColor,
        color: 'white',
      };
    }
    
    return {};
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          {selectedChips.length > 0 && (
            <Badge variant="secondary" className="text-xs">
              {selectedChips.length} selected
            </Badge>
          )}
        </div>
        
        {selectedChips.length > 0 && onClearAll && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            className="text-xs h-7 px-2 hover:bg-destructive/10 hover:text-destructive"
          >
            Clear all
          </Button>
        )}
      </div>

      {/* Chips Grid */}
      <div className="flex flex-wrap gap-2">
        <AnimatePresence>
          {chips.map((chip) => {
            const isSelected = selectedChips.includes(chip.id);
            
            return (
              <motion.div
                key={chip.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant={getChipVariant(chip.id, chip.color)}
                  size="sm"
                  onClick={() => onChipToggle(chip.id)}
                  style={getChipStyle(chip.id, chip.color)}
                  className={cn(
                    "relative h-8 px-3 text-xs font-medium transition-all duration-200 border-2",
                    isSelected && "ring-2 ring-primary/20 shadow-md",
                    isSelected ? "bg-primary hover:bg-primary/90" : "hover:bg-muted",
                    "group"
                  )}
                >
                  <span className="flex items-center gap-1.5">
                    <span>{chip.label}</span>
                    {chip.count !== undefined && (
                      <Badge 
                        variant="secondary" 
                        className={cn(
                          "text-xs px-1.5 py-0 h-4 min-w-[16px]",
                          isSelected ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted-foreground/20"
                        )}
                      >
                        {chip.count}
                      </Badge>
                    )}
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ duration: 0.15 }}
                        className="ml-1"
                      >
                        <X className="h-3 w-3" />
                      </motion.div>
                    )}
                  </span>
                  
                  {/* Selection indicator */}
                  {isSelected && (
                    <motion.div
                      layoutId="selection-indicator"
                      className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full border-2 border-background"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </Button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Selected Summary */}
      {selectedChips.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="flex flex-wrap gap-1"
        >
          <span className="text-xs text-muted-foreground">Active filters:</span>
          {selectedChips.map((chipId) => {
            const chip = chips.find(c => c.id === chipId);
            if (!chip) return null;
            
            return (
              <Badge
                key={chipId}
                variant="secondary"
                className="text-xs px-2 py-0 h-5 cursor-pointer hover:bg-destructive/10 hover:text-destructive transition-colors"
                onClick={() => onChipToggle(chipId)}
              >
                {chip.label}
                <X className="h-2 w-2 ml-1" />
              </Badge>
            );
          })}
        </motion.div>
      )}
    </div>
  );
};

export default FilterChips;
