import { useQuery } from '@tanstack/react-query';

export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  category: string;
  deliveryTime: string;
  features: string[];
  popular: boolean;
  image: string;
  rating: number;
  reviewCount: number;
}

// Simulate API delay for realistic loading experience
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API function to fetch services
export const fetchServices = async (): Promise<Service[]> => {
  await delay(500); // Simulate network delay
  
  // In a real application, this would be an actual API call
  // For now, we're importing the JSON data
  const servicesModule = await import('@/data/services.json');
  return servicesModule.default;
};

// React Query hook to fetch all services
export const useServices = () => {
  return useQuery({
    queryKey: ['services'],
    queryFn: fetchServices,
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });
};

// React Query hook to fetch top/featured services
export const useTopServices = () => {
  return useQuery({
    queryKey: ['services', 'top'],
    queryFn: async () => {
      const services = await fetchServices();
      return services.filter(service => service.popular).slice(0, 3);
    },
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
  });
};

// React Query hook to fetch services by category
export const useServicesByCategory = (category: string) => {
  return useQuery({
    queryKey: ['services', 'category', category],
    queryFn: async () => {
      const services = await fetchServices();
      return category === 'All' 
        ? services 
        : services.filter(service => service.category === category);
    },
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
    enabled: !!category,
  });
};

// React Query hook to search services
export const useSearchServices = (query: string) => {
  return useQuery({
    queryKey: ['services', 'search', query],
    queryFn: async () => {
      const services = await fetchServices();
      if (!query.trim()) return services;
      
      const searchTerm = query.toLowerCase();
      return services.filter(service => 
        service.title.toLowerCase().includes(searchTerm) ||
        service.description.toLowerCase().includes(searchTerm) ||
        service.category.toLowerCase().includes(searchTerm) ||
        service.features.some(feature => feature.toLowerCase().includes(searchTerm))
      );
    },
    staleTime: 2 * 60 * 1000, // 2 minutes for search results
    cacheTime: 5 * 60 * 1000,
    enabled: !!query,
  });
};
