import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, limit, where, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  featured: boolean;
  githubStars?: number;
  downloads?: number;
  createdAt: Date;
  updatedAt: Date;
}

interface Offer {
  id: string;
  title: string;
  description: string;
  discountPercent: number;
  validUntil: Date;
  active: boolean;
  featured: boolean;
}

interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  featured: boolean;
  createdBy: string;
}

// Hook for featured tools/services
export const useFeaturedTools = () => {
  const [tools, setTools] = useState<Tool[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeaturedTools = async () => {
      try {
        // Mock data since Firebase might not have this collection yet
        const mockTools: Tool[] = [
          {
            id: '1',
            name: 'React Component Generator',
            description: 'Generate boilerplate React components with TypeScript',
            category: 'Development',
            icon: '⚛️',
            featured: true,
            githubStars: 1250,
            downloads: 5430,
            createdAt: new Date(),
            updatedAt: new Date()
          },
          {
            id: '2',
            name: 'API Documentation Builder',
            description: 'Automatically generate beautiful API docs from your code',
            category: 'Documentation',
            icon: '📚',
            featured: true,
            githubStars: 890,
            downloads: 3200,
            createdAt: new Date(),
            updatedAt: new Date()
          },
          {
            id: '3',
            name: 'Database Schema Designer',
            description: 'Visual tool for designing and exporting database schemas',
            category: 'Database',
            icon: '🗄️',
            featured: true,
            githubStars: 2100,
            downloads: 7800,
            createdAt: new Date(),
            updatedAt: new Date()
          },
          {
            id: '4',
            name: 'CSS Animation Studio',
            description: 'Create stunning CSS animations with visual editor',
            category: 'Design',
            icon: '🎨',
            featured: true,
            githubStars: 1680,
            downloads: 4500,
            createdAt: new Date(),
            updatedAt: new Date()
          }
        ];

        setTools(mockTools);
        setLoading(false);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
        setLoading(false);
      }
    };

    fetchFeaturedTools();
  }, []);

  return { tools, loading, error };
};

// Hook for current offers
export const useCurrentOffers = () => {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        // Mock data
        const mockOffers: Offer[] = [
          {
            id: '1',
            title: '🚀 Early Bird Special',
            description: 'Get 50% off on all development tools for new users',
            discountPercent: 50,
            validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
            active: true,
            featured: true
          },
          {
            id: '2',
            title: '⚡ Flash Sale',
            description: 'Limited time: Free premium templates with any purchase',
            discountPercent: 100,
            validUntil: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
            active: true,
            featured: true
          }
        ];

        setOffers(mockOffers);
        setLoading(false);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
        setLoading(false);
      }
    };

    fetchOffers();
  }, []);

  return { offers, loading, error };
};

// Hook for featured projects
export const useFeaturedProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        // Mock data
        const mockProjects: Project[] = [
          {
            id: '1',
            name: 'E-commerce Dashboard',
            description: 'Modern React dashboard with real-time analytics',
            techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase'],
            githubUrl: 'https://github.com/example/ecommerce-dashboard',
            liveUrl: 'https://dashboard-demo.com',
            featured: true,
            createdBy: 'DevTeam'
          },
          {
            id: '2',
            name: 'AI Chat Assistant',
            description: 'Intelligent chatbot with natural language processing',
            techStack: ['Python', 'FastAPI', 'OpenAI', 'React'],
            githubUrl: 'https://github.com/example/ai-chat',
            liveUrl: 'https://chat-demo.com',
            featured: true,
            createdBy: 'AITeam'
          },
          {
            id: '3',
            name: 'Mobile Banking App',
            description: 'Secure mobile banking solution with biometric auth',
            techStack: ['React Native', 'Node.js', 'PostgreSQL', 'Stripe'],
            githubUrl: 'https://github.com/example/mobile-banking',
            featured: true,
            createdBy: 'FinTechTeam'
          }
        ];

        setProjects(mockProjects);
        setLoading(false);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return { projects, loading, error };
};

// Hook for live search suggestions
export const useSearchSuggestions = (query: string) => {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }

    setLoading(true);
    
    // Mock search suggestions
    const mockSuggestions = [
      'React Components',
      'Vue.js Templates',
      'Node.js APIs',
      'Database Design',
      'UI/UX Mockups',
      'Authentication Systems',
      'Payment Integration',
      'Real-time Chat',
      'Dashboard Templates',
      'Mobile App UI'
    ];

    const filtered = mockSuggestions.filter(item => 
      item.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);

    setTimeout(() => {
      setSuggestions(filtered);
      setLoading(false);
    }, 300); // Simulate API delay

  }, [query]);

  return { suggestions, loading };
};
