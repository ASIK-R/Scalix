import React, { createContext, useContext, useState, ReactNode } from 'react';

export type SortOption = 'popularity' | 'price-low' | 'price-high' | 'rating' | 'newest';
export type PriceRange = 'all' | 'under-500' | '500-2000' | '2000-5000' | 'above-5000';

interface ServiceFilters {
  category: string;
  priceRange: PriceRange;
  searchQuery: string;
  sortBy: SortOption;
  selectedCategories: string[];
}

interface ServiceContextType {
  filters: ServiceFilters;
  updateFilter: (key: keyof ServiceFilters, value: string | PriceRange | SortOption | string[]) => void;
  clearFilters: () => void;
  toggleCategory: (category: string) => void;
  setSearchQuery: (query: string) => void;
  setSortBy: (sort: SortOption) => void;
}

const defaultFilters: ServiceFilters = {
  category: 'All',
  priceRange: 'all',
  searchQuery: '',
  sortBy: 'popularity',
  selectedCategories: [],
};

const ServiceContext = createContext<ServiceContextType | undefined>(undefined);

export const ServiceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [filters, setFilters] = useState<ServiceFilters>(defaultFilters);

  const updateFilter = (key: keyof ServiceFilters, value: string | PriceRange | SortOption | string[]) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setFilters(defaultFilters);
  };

  const toggleCategory = (category: string) => {
    setFilters(prev => ({
      ...prev,
      selectedCategories: prev.selectedCategories.includes(category)
        ? prev.selectedCategories.filter(cat => cat !== category)
        : [...prev.selectedCategories, category],
    }));
  };

  const setSearchQuery = (query: string) => {
    updateFilter('searchQuery', query);
  };

  const setSortBy = (sort: SortOption) => {
    updateFilter('sortBy', sort);
  };

  const value: ServiceContextType = {
    filters,
    updateFilter,
    clearFilters,
    toggleCategory,
    setSearchQuery,
    setSortBy,
  };

  return (
    <ServiceContext.Provider value={value}>
      {children}
    </ServiceContext.Provider>
  );
};

export const useServiceContext = (): ServiceContextType => {
  const context = useContext(ServiceContext);
  if (!context) {
    throw new Error('useServiceContext must be used within a ServiceProvider');
  }
  return context;
};

// Service interface for type safety
interface Service {
  id: string;
  title: string;
  description: string;
  category: string;
  price: string;
  popular?: boolean;
  reviewCount: number;
  rating: number;
  features: string[];
}

// Enhanced utility function to extract price from service price string
export const extractPrice = (priceString: string): number => {
  // Handle range prices (e.g., "৳500-2000", "৳3000-8000")
  const rangeMatch = priceString.match(/৳?(\d+)-?(\d+)/);
  if (rangeMatch && rangeMatch[2]) {
    // Return the average of the range for sorting purposes
    const min = parseInt(rangeMatch[1]);
    const max = parseInt(rangeMatch[2]);
    return (min + max) / 2;
  }
  
  // Handle single prices (e.g., "৳250", "250")
  const singleMatch = priceString.replace(/৳|,/g, '').match(/\d+/);
  return singleMatch ? parseInt(singleMatch[0]) : 0;
};

// Enhanced utility functions for filtering and sorting
export const applyFilters = (services: Service[], filters: ServiceFilters) => {
  let filtered = [...services];

  // Apply category filter (single category)
  if (filters.category !== 'All') {
    filtered = filtered.filter(service => 
      service.category === filters.category
    );
  }

  // Apply multi-select category filter (takes precedence over single category)
  if (filters.selectedCategories.length > 0 && !filters.selectedCategories.includes('All')) {
    filtered = filtered.filter(service => 
      filters.selectedCategories.includes(service.category)
    );
  }

  // Apply price range filter with improved logic
  if (filters.priceRange !== 'all') {
    filtered = filtered.filter(service => {
      const price = extractPrice(service.price);
      
      switch (filters.priceRange) {
        case 'under-500':
          return price < 500;
        case '500-2000':
          return price >= 500 && price <= 2000;
        case '2000-5000':
          return price >= 2000 && price <= 5000;
        case 'above-5000':
          return price > 5000;
        default:
          return true;
      }
    });
  }

  // Apply search query filter with enhanced search
  if (filters.searchQuery.trim()) {
    const query = filters.searchQuery.toLowerCase().trim();
    filtered = filtered.filter(service => {
      const searchableFields = [
        service.title,
        service.description,
        service.category,
        ...(service.features || []),
        service.price
      ].map(field => field.toLowerCase());
      
      // Split search query for multi-word search
      const queryWords = query.split(' ').filter(word => word.length > 0);
      
      return queryWords.every(word => 
        searchableFields.some(field => field.includes(word))
      );
    });
  }

  // Apply sorting with improved logic
  filtered.sort((a, b) => {
    switch (filters.sortBy) {
      case 'popularity': {
        // First sort by popular flag, then by review count, then by rating
        const aPopular = a.popular ? 1 : 0;
        const bPopular = b.popular ? 1 : 0;
        if (aPopular !== bPopular) return bPopular - aPopular;
        
        const aReviews = a.reviewCount || 0;
        const bReviews = b.reviewCount || 0;
        if (aReviews !== bReviews) return bReviews - aReviews;
        
        const aRating = a.rating || 0;
        const bRating = b.rating || 0;
        return bRating - aRating;
      }
      case 'price-low': {
        const priceA = extractPrice(a.price);
        const priceB = extractPrice(b.price);
        return priceA - priceB;
      }
      case 'price-high': {
        const priceA = extractPrice(a.price);
        const priceB = extractPrice(b.price);
        return priceB - priceA;
      }
      case 'rating': {
        const aRating = a.rating || 0;
        const bRating = b.rating || 0;
        if (aRating !== bRating) return bRating - aRating;
        // Secondary sort by review count
        const aReviews = a.reviewCount || 0;
        const bReviews = b.reviewCount || 0;
        return bReviews - aReviews;
      }
      case 'newest':
        // Assuming newer services have lexicographically later IDs or newer timestamps
        return b.id.localeCompare(a.id);
      default:
        return 0;
    }
  });

  return filtered;
};

// Helper function to get available categories from services
export const getAvailableCategories = (services: Service[]): string[] => {
  const categories = [...new Set(services.map(service => service.category))];
  return ['All', ...categories.sort()];
};

// Helper function to get price range statistics
export const getPriceRangeStats = (services: Service[]) => {
  const prices = services.map(service => extractPrice(service.price));
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
    average: prices.reduce((sum, price) => sum + price, 0) / prices.length
  };
};
