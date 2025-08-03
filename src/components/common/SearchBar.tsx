import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SearchBarProps {
  placeholder?: string;
  onSearch: (query: string) => void;
  debounceMs?: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showClearButton?: boolean;
  initialValue?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search services...",
  onSearch,
  debounceMs = 500,
  className,
  size = 'md',
  showClearButton = true,
  initialValue = '',
}) => {
  const [query, setQuery] = useState(initialValue);
  const [debouncedQuery, setDebouncedQuery] = useState(initialValue);

  // Debounce the search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [query, debounceMs]);

  // Call onSearch when debounced query changes
  useEffect(() => {
    onSearch(debouncedQuery);
  }, [debouncedQuery, onSearch]);

  const handleClear = () => {
    setQuery('');
    setDebouncedQuery('');
  };

  const sizeClasses = {
    sm: 'h-9 text-sm',
    md: 'h-12 text-base',
    lg: 'h-14 text-lg',
  };

  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  };

  const paddingClasses = {
    sm: 'pl-10 pr-8',
    md: 'pl-12 pr-10',
    lg: 'pl-14 pr-12',
  };

  return (
    <div className={cn("relative max-w-2xl", className)}>
      <div className="relative">
        <Search className={cn(
          iconSizes[size],
          "absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
        )} />
        
        <Input
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={cn(
            sizeClasses[size],
            paddingClasses[size],
            "border-2 border-muted rounded-2xl focus:border-primary focus:ring-2 focus:ring-primary/20 bg-background/80 backdrop-blur-sm shadow-lg transition-all duration-300 hover:shadow-xl"
          )}
        />
        
        {/* Loading indicator */}
        {query !== debouncedQuery && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <div className={cn(
              iconSizes[size],
              "border-2 border-primary border-t-transparent rounded-full animate-spin"
            )} />
          </div>
        )}
        
        {/* Clear button */}
        {showClearButton && query && query === debouncedQuery && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClear}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 rounded-full hover:bg-muted p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
      
      {/* Search suggestions or recent searches could go here */}
      {query && query !== debouncedQuery && (
        <div className="absolute top-full left-0 right-0 mt-2 text-sm text-muted-foreground bg-background/95 backdrop-blur-sm border border-muted rounded-lg px-3 py-2 shadow-lg">
          Searching for "{query}"...
        </div>
      )}
    </div>
  );
};

export default SearchBar;
