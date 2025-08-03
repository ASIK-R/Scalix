import React, { Suspense, lazy, useState, useEffect, useRef } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  useOrders, 
  useServices, 
  useProducts, 
  useUsers, 
  useMessages, 
  useSettings 
} from "@/hooks/useFirebaseData";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TooltipProvider } from "@/components/ui/tooltip";

// Lazy load admin sections to reduce initial bundle size
const LazyDashboardOverview = lazy(() => import('@/components/admin/DashboardOverview'));
const LazyServiceManagement = lazy(() => import('@/components/admin/ServiceManagement'));
const LazyProductManagement = lazy(() => import('@/components/admin/ProductManagement'));
const LazyUserManagement = lazy(() => import('@/components/admin/UserManagement'));
const LazyContentManagement = lazy(() => import('@/components/admin/ContentManagement'));
const LazySettingsPanel = lazy(() => import('@/components/admin/SettingsPanel'));
const LazyContactMessages = lazy(() => import('@/components/admin/ContactMessages'));
import { 
  Sun, 
  Moon, 
  LogOut, 
  Home, 
  ShoppingBag, 
  Box, 
  FileText, 
  Users, 
  Wrench, 
  Settings, 
  Mail, 
  BarChart2,
  Search,
  Filter,
  Upload,
  X,
  Check,
  TrendingUp,
  RefreshCw,
  DollarSign,
  Bell,
  Activity,
  Globe
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";


const navItems = [
  { label: "Dashboard", icon: Home },
  { label: "Manage Services", icon: ShoppingBag },
  { label: "Manage Products", icon: Box },
  { label: "Orders & Uploads", icon: FileText },
  { label: "Users", icon: Users },
  { label: "Website Content", icon: Wrench },
  { label: "Settings", icon: Settings },
  { label: "Contact Messages", icon: Mail },
  { label: "Analytics", icon: BarChart2 },
];

const mockSummary = [
  {
    label: "Total Orders",
    value: 1280,
    change: "+8.5%",
    changeType: "positive",
    icon: <FileText className="w-6 h-6 text-white" />,
    bgColor: "bg-gradient-to-br from-blue-500 to-blue-600",
    iconBg: "bg-blue-500"
  },
  {
    label: "Pending Uploads",
    value: 17,
    change: "-12.3%",
    changeType: "negative",
    icon: <Upload className="w-6 h-6 text-white" />,
    bgColor: "bg-gradient-to-br from-amber-500 to-orange-500",
    iconBg: "bg-amber-500"
  },
  {
    label: "Total Earnings",
    value: "৳52,400",
    change: "+15.2%",
    changeType: "positive",
    icon: <DollarSign className="w-6 h-6 text-white" />,
    bgColor: "bg-gradient-to-br from-green-500 to-emerald-600",
    iconBg: "bg-green-500"
  },
  {
    label: "Active Users",
    value: 342,
    change: "+23.1%",
    changeType: "positive",
    icon: <Activity className="w-6 h-6 text-white" />,
    bgColor: "bg-gradient-to-br from-purple-500 to-indigo-600",
    iconBg: "bg-purple-500"
  },
];

const mockOrders = [
  { id: "ORD-1001", name: "Sarah Ahmed", item: "Assignment Writing", status: "Pending", date: "2024-06-01", amount: "৳200", screenshot: null, download: null, bkash: "017XXXXXXXX" },
  { id: "ORD-1000", name: "Karim Hassan", item: "Poster Design", status: "Complete", date: "2024-05-31", amount: "৳350", screenshot: null, download: null, bkash: "018XXXXXXXX" },
  { id: "ORD-0999", name: "Nadia Rahman", item: "Web Development", status: "Processing", date: "2024-05-30", amount: "৳3,000", screenshot: null, download: null, bkash: null },
  { id: "ORD-0998", name: "Rafiul Islam", item: "Assignment Writing", status: "Pending", date: "2024-05-30", amount: "৳200", screenshot: null, download: null, bkash: null },
];

const mockServices = [
  {
    id: "spz01",
    title: "Assignment Copy Print (100 pcs)",
    description: "Bulk assignment printing, PDF to paper with professional binding",
    price: "৳250",
    originalPrice: "৳300",
    category: "Academic",
    visible: true,
    deliveryTime: "Same day",
    rating: 4.9,
    reviews: 342,
    image: "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=80&q=80",
    features: ["High-quality printing", "Professional binding", "100 copies included", "Same-day service"],
    detailed_features: {
      "Print Quality": "300 DPI high-resolution printing on premium paper",
      "Binding Options": "Spiral, comb, or thermal binding available",
      "Paper Quality": "80GSM premium white paper with smooth finish",
      "Delivery": "Same-day pickup or delivery within Dhaka"
    },
    process: [
      { step: 1, title: "Upload Document", description: "Send us your PDF file via email or upload link" },
      { step: 2, title: "Quality Check", description: "We review formatting and optimize for printing" },
      { step: 3, title: "Professional Printing", description: "High-quality printing with premium materials" },
      { step: 4, title: "Binding & Finishing", description: "Professional binding and quality inspection" },
      { step: 5, title: "Delivery", description: "Same-day pickup or delivery to your location" }
    ],
    portfolio: [
      { title: "University Thesis", description: "500+ page thesis with professional binding" },
      { title: "Research Papers", description: "Academic papers with proper formatting" },
      { title: "Project Reports", description: "Corporate project documentation" }
    ],
    faqs: [
      { q: "What file formats do you accept?", a: "We accept PDF, DOC, DOCX files. PDF is preferred for best results." },
      { q: "Can I get same-day delivery?", a: "Yes! Orders placed before 2 PM can be delivered same day in Dhaka." },
      { q: "What binding options are available?", a: "We offer spiral, comb, and thermal binding. Spiral is most popular for assignments." },
      { q: "Do you check for quality before printing?", a: "Yes, we review all documents for formatting issues and contact you if adjustments are needed." }
    ]
  },
  {
    id: "spz02",
    title: "Academic Poster PDF (A3)",
    description: "Professional A3/A2 academic poster design for presentations",
    price: "৳300",
    originalPrice: "৳400",
    category: "Design",
    visible: true,
    deliveryTime: "1-2 days",
    rating: 4.8,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=80&q=80",
    features: ["A3/A2 size options", "High-resolution PDF", "Academic layout", "Print-ready format"],
    detailed_features: {
      "Design Quality": "Professional academic poster design with proper layout",
      "Size Options": "A3 (297×420mm) or A2 (420×594mm) formats available",
      "File Formats": "High-resolution PDF, PNG, and source files included",
      "Revisions": "Up to 2 free revisions included in the package"
    },
    process: [
      { step: 1, title: "Content Submission", description: "Provide your research content, images, and requirements" },
      { step: 2, title: "Design Concept", description: "We create initial design concept and layout" },
      { step: 3, title: "Content Integration", description: "Professional integration of text, charts, and images" },
      { step: 4, title: "Review & Revision", description: "You review and request any necessary changes" },
      { step: 5, title: "Final Delivery", description: "Print-ready files delivered in multiple formats" }
    ],
    portfolio: [
      { title: "Medical Research Poster", description: "Clinical study results presentation" },
      { title: "Engineering Project", description: "Technical project showcase poster" },
      { title: "Business Case Study", description: "MBA case study presentation" }
    ],
    faqs: [
      { q: "What content do I need to provide?", a: "Please provide your research content, any images/charts, and specific requirements or preferences." },
      { q: "Can you help with content organization?", a: "Yes! We can help organize your content for maximum visual impact and readability." },
      { q: "What if I need changes after the first draft?", a: "You get 2 free revisions. We'll work with you until you're completely satisfied." },
      { q: "Do you provide printing services?", a: "We provide print-ready files. We can recommend reliable printing partners if needed." }
    ]
  },
  {
    id: "des01",
    title: "Logo Design Package",
    description: "Professional logo design with multiple concepts and variations",
    price: "৳1500",
    originalPrice: "৳2500",
    category: "Design",
    visible: true,
    deliveryTime: "3-5 days",
    rating: 4.9,
    reviews: 489,
    image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=80&q=80",
    features: ["3-5 logo concepts", "Vector files (AI, EPS)", "Multiple formats (PNG, JPG, SVG)", "Brand guidelines"],
    detailed_features: {
      "Design Concepts": "3-5 unique logo concepts based on your brand personality",
      "File Formats": "Vector files (AI, EPS) and raster files (PNG, JPG, SVG)",
      "Brand Package": "Brand guidelines, color palette, and typography recommendations",
      "Commercial Rights": "Full commercial usage rights and ownership transfer"
    },
    process: [
      { step: 1, title: "Brand Discovery", description: "Understanding your brand, values, and target audience" },
      { step: 2, title: "Concept Development", description: "Creating 3-5 unique logo concepts and variations" },
      { step: 3, title: "Design Refinement", description: "Refining chosen concept based on your feedback" },
      { step: 4, title: "Finalization", description: "Finalizing design and preparing all file formats" },
      { step: 5, title: "Brand Package", description: "Delivering complete brand package with guidelines" }
    ],
    portfolio: [
      { title: "Tech Startup Logo", description: "Modern, minimalist logo for SaaS company" },
      { title: "Restaurant Branding", description: "Elegant logo design for fine dining establishment" },
      { title: "Healthcare Brand", description: "Professional medical practice logo" }
    ],
    faqs: [
      { q: "How many logo concepts will I receive?", a: "You'll receive 3-5 unique logo concepts to choose from, each exploring different design directions." },
      { q: "What file formats are included?", a: "You'll get vector files (AI, EPS), high-res raster files (PNG, JPG), and web-optimized SVG files." },
      { q: "Can I request revisions?", a: "Yes! We include revisions in our process to ensure you're completely satisfied with the final result." },
      { q: "Do I own the rights to my logo?", a: "Absolutely! You'll receive full commercial usage rights and complete ownership of your logo design." }
    ]
  },
  {
    id: "web01",
    title: "Portfolio Website",
    description: "Professional portfolio website with modern design",
    price: "৳5000",
    originalPrice: "৳8000",
    category: "Web Development",
    visible: true,
    deliveryTime: "5-10 days",
    rating: 4.8,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=80&q=80",
    features: ["Responsive design", "Contact forms", "SEO optimized", "Admin panel"],
    detailed_features: {
      "Responsive Design": "Mobile-first design that works perfectly on all devices",
      "CMS Integration": "Easy-to-use admin panel for content management",
      "SEO Optimization": "Built-in SEO features for better search engine visibility",
      "Performance": "Fast loading times with optimized code and images"
    },
    process: [
      { step: 1, title: "Requirements Analysis", description: "Understanding your portfolio needs and target audience" },
      { step: 2, title: "Design Mockup", description: "Creating visual mockups and getting your approval" },
      { step: 3, title: "Development", description: "Building responsive website with modern technologies" },
      { step: 4, title: "Content Integration", description: "Adding your portfolio content and optimizing for SEO" },
      { step: 5, title: "Testing & Launch", description: "Thorough testing and deployment to live server" }
    ],
    portfolio: [
      { title: "Designer Portfolio", description: "Creative portfolio with interactive galleries" },
      { title: "Developer Showcase", description: "Technical portfolio with project demonstrations" },
      { title: "Photographer Website", description: "Image-focused portfolio with elegant galleries" }
    ],
    faqs: [
      { q: "What technologies do you use?", a: "We use modern technologies like React, Next.js, and Tailwind CSS for optimal performance and maintainability." },
      { q: "Will my website be mobile-friendly?", a: "Absolutely! All our websites are built with mobile-first responsive design principles." },
      { q: "Can I update the content myself?", a: "Yes! We provide an easy-to-use admin panel where you can update your portfolio content." },
      { q: "Do you provide hosting?", a: "We can recommend reliable hosting solutions and help with deployment, but hosting is separate from the development cost." }
    ]
  }
];

const mockProducts = [
  {
    id: "prd-1",
    title: "Acrylic Keychain",
    price: "৳120",
    stock: 12,
    available: true,
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=80&q=80"
  },
  {
    id: "prd-2",
    title: "Custom Mug",
    price: "৳250",
    stock: 0,
    available: false,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=80&q=80"
  },
  {
    id: "prd-3",
    title: "Poster Print",
    price: "৳80",
    stock: 34,
    available: true,
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=80&q=80"
  },
];

const outOfStock = true;

function SimpleRichTextEditor({ value, onChange }) {
  return (
    <div
      className="w-full min-h-[80px] border rounded px-3 py-2 bg-gray-50 text-gray-700 focus:outline-none"
      contentEditable
      suppressContentEditableWarning
      onInput={e => onChange(e.currentTarget.innerHTML)}
      dangerouslySetInnerHTML={{ __html: value }}
      style={{ outline: 'none' }}
    />
  );
}

// Pagination and sorting helpers
function usePaginatedSortedData(data, columns, defaultSort, pageSize = 5) {
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState(defaultSort);
  const [sortDir, setSortDir] = useState('asc');
  const totalPages = Math.ceil(data.length / pageSize) || 1;
  const sorted = [...data].sort((a, b) => {
    if (!sort) return 0;
    if (a[sort] < b[sort]) return sortDir === 'asc' ? -1 : 1;
    if (a[sort] > b[sort]) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });
  const paged = sorted.slice((page - 1) * pageSize, page * pageSize);
  const handleSort = (col) => {
    if (sort === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSort(col); setSortDir('asc'); }
    setPage(1);
  };
  return { page, setPage, totalPages, paged, sort, sortDir, handleSort };
}

const AdminDashboard = () => {
  // Authentication
  const { userProfile, loading: authLoading, logout } = useAuth();
  
  // Firebase hooks with fallback data
  const { 
    orders, 
    loading: ordersLoading, 
    error: ordersError, 
    searchOrders, 
    updateOrderStatus, 
    bulkUpdateOrderStatus,
    uploadScreenshot
  } = useOrders();
  
  const { 
    services, 
    loading: servicesLoading, 
    error: servicesError, 
    addService, 
    updateService, 
    deleteService 
  } = useServices();
  
  const { 
    products, 
    loading: productsLoading, 
    error: productsError, 
    addProduct, 
    updateProduct, 
    deleteProduct 
  } = useProducts();
  
  const { 
    users, 
    loading: usersLoading, 
    error: usersError, 
    updateUser,
    toggleUserBlock 
  } = useUsers();
  
  const { 
    messages, 
    loading: messagesLoading, 
    error: messagesError, 
    updateMessageStatus 
  } = useMessages();
  
  const { 
    settings, 
    loading: settingsLoading, 
    error: settingsError, 
    updateSettings 
  } = useSettings();

  // Use fallback data if Firebase data is not loaded
  const ordersData = orders.length > 0 ? orders : mockOrders;
  const servicesData = services.length > 0 ? services : mockServices;
  const productsData = products.length > 0 ? products : mockProducts;
  const usersData = users.length > 0 ? users : [];
  const settingsData = settings || {
    siteName: 'Scalix Creative',
    siteDescription: 'Creative Solutions for Digital World',
    contactEmail: 'info@scalixcreative.com',
    maintenanceMode: false,
    allowRegistration: true,
    agencyName: 'Scalix Creative',
    tagline: 'Creative Solutions for Digital World',
    agencyDescription: 'We are a creative digital agency specializing in web development, design, and digital marketing solutions.',
    supportEmail: 'support@scalixcreative.com',
    phoneNumber: '+880 1234-567890',
    whatsappNumber: '+880 1234-567890',
    officeAddress: 'Dhaka, Bangladesh',
    facebook: '',
    instagram: '',
    linkedin: '',
    twitter: '',
    youtube: '',
    behance: '',
    bkashNumber: '',
    nagadNumber: '',
    rocketNumber: '',
    bankAccount: '',
    paypalEmail: '',
    enableBkash: true,
    enableNagad: true,
    enableRocket: true,
    enablePaypal: false,
    emailNotifications: true,
    smsNotifications: false,
    orderNotifications: true,
    messageNotifications: true,
    announcement: false,
    announcementText: '',
    maintenanceScheduled: false,
    maintenanceDate: '',
    maintenanceMessage: ''
  };

  console.log('🔥 AdminDashboard: Render state', {
    authLoading,
    userProfile: userProfile?.email,
    role: userProfile?.role,
    ordersLoading,
    ordersCount: orders.length,
    servicesCount: services.length
  });

  const [darkMode, setDarkMode] = useState(false);
  const [active, setActive] = useState(0);
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [editService, setEditService] = useState(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [svcForm, setSvcForm] = useState({
    title: "",
    price: "",
    category: "",
    description: "",
    visible: true,
    image: "",
  });
  const [svcImagePreview, setSvcImagePreview] = useState("");
  const svcDescRef = useRef();

  const [prdForm, setPrdForm] = useState({
    title: "",
    price: "",
    stock: "",
    available: true,
    image: "",
  });
  const [prdImagePreview, setPrdImagePreview] = useState("");
  const openAddService = () => {
    setEditService(null);
    setSvcForm({ title: "", price: "", category: "", description: "", visible: true, image: "" });
    setSvcImagePreview("");
    setShowServiceModal(true);
  };
  const openEditService = (svc) => {
    setEditService(svc);
    setSvcForm({
      title: svc.title,
      price: svc.price,
      category: svc.category,
      description: svc.description || "",
      visible: svc.visible,
      image: svc.image || "",
    });
    setSvcImagePreview(svc.image || "");
    setShowServiceModal(true);
  };
  const handleSvcFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSvcForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };
  const handleSvcImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setSvcImagePreview(ev.target.result);
        setSvcForm(f => ({ ...f, image: ev.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };
  const handleSvcSubmit = (e) => {
    e.preventDefault();
    if (editService) {
      const prev = services.find(s => s.id === editService.id);
      setServices((svcs) =>
        svcs.map((s) =>
          s.id === editService.id
            ? { ...s, ...svcForm, description: svcForm.description, image: svcForm.image || svcImagePreview }
            : s
        )
      );
      pushUndo({ type: 'editService', item: { ...editService, ...svcForm }, prev });
    } else {
      const newSvc = {
        id: `svc-${Date.now()}`,
        image: svcForm.image || svcImagePreview || "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=80&q=80",
        ...svcForm,
      };
      setServices((svcs) => [
        ...svcs,
        newSvc,
      ]);
      pushUndo({ type: 'addService', item: newSvc });
    }
    setShowServiceModal(false);
    toast({ title: editService ? 'Service updated' : 'Service added', description: svcForm.title });
  };
  // Add undo logic for delete (services/products)
  const handleSvcDelete = (id) => {
    const svc = services.find(s => s.id === id);
    setServices((svcs) => svcs.filter((s) => s.id !== id));
    pushUndo({ type: 'deleteService', item: svc });
    toast({
      title: 'Service deleted',
      description: svc.title,
      action: <Button aria-label="Undo delete service" onClick={() => {
        // Restore service using addService if available
        if (addService) {
          addService(svc);
        }
      }}>Undo</Button>,
      variant: 'destructive',
      duration: 6000,
    });
  };

  const openAddProduct = () => {
    setEditProduct(null);
    setPrdForm({ title: "", price: "", stock: "", available: true, image: "" });
    setPrdImagePreview("");
    setShowProductModal(true);
  };
  const openEditProduct = (prd) => {
    setEditProduct(prd);
    setPrdForm({
      title: prd.title,
      price: prd.price,
      stock: prd.stock,
      available: prd.available,
      image: prd.image || "",
    });
    setPrdImagePreview(prd.image || "");
    setShowProductModal(true);
  };
  const handlePrdFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPrdForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };
  const handlePrdImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setPrdImagePreview(ev.target.result);
        setPrdForm(f => ({ ...f, image: ev.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };
  const handlePrdSubmit = (e) => {
    e.preventDefault();
    if (editProduct) {
      const prev = products.find(p => p.id === editProduct.id);
      setProducts((prds) =>
        prds.map((p) =>
          p.id === editProduct.id
            ? { ...p, ...prdForm, image: prdForm.image || prdImagePreview }
            : p
        )
      );
      pushUndo({ type: 'editProduct', item: { ...editProduct, ...prdForm }, prev });
    } else {
      const newPrd = {
        id: `prd-${Date.now()}`,
        image: prdForm.image || prdImagePreview || "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=80&q=80",
        ...prdForm,
      };
      setProducts((prds) => [
        ...prds,
        newPrd,
      ]);
      pushUndo({ type: 'addProduct', item: newPrd });
    }
    setShowProductModal(false);
    toast({ title: editProduct ? 'Product updated' : 'Product added', description: prdForm.title });
  };
  const handlePrdDelete = (id) => {
    const prd = products.find(p => p.id === id);
    setProducts((prds) => prds.filter((p) => p.id !== id));
    pushUndo({ type: 'deleteProduct', item: prd });
    toast({
      title: 'Product deleted',
      description: prd.title,
      action: <Button aria-label="Undo delete product" onClick={() => {
        // Restore product using addProduct if available
        if (addProduct) {
          addProduct(prd);
        }
      }}>Undo</Button>,
      variant: 'destructive',
      duration: 6000,
    });
  };


// Orders: add search/filter and screenshot upload
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("All");
  const [selectedOrders, setSelectedOrders] = useState([]);
  const orderStatuses = ["Pending", "Processing", "Complete"];
  
  const handleOrderStatusChange = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      toast({ title: 'Order status updated', description: status });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to update order status', variant: 'destructive' });
    }
  };
  
  const handleOrderScreenshotChange = async (id, e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        await uploadScreenshot(id, file);
        toast({ title: 'Screenshot uploaded', description: 'Screenshot uploaded successfully' });
      } catch (error) {
        toast({ title: 'Error', description: 'Failed to upload screenshot', variant: 'destructive' });
      }
    }
  };
  
  const handleBulkStatusChange = async (status) => {
    try {
      await bulkUpdateOrderStatus(selectedOrders, status);
      setSelectedOrders([]);
      toast({ title: 'Bulk status update', description: `${selectedOrders.length} orders updated to ${status}` });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to update orders', variant: 'destructive' });
    }
  };
  
  const toggleOrderSelection = (id) => {
    setSelectedOrders(prev => 
      prev.includes(id) ? prev.filter(oid => oid !== id) : [...prev, id]
    );
  };
  
  const toggleAllOrders = () => {
    const currentPageIds = orderPagSort.paged.map(o => o.id);
    setSelectedOrders(prev => 
      prev.length === currentPageIds.length ? [] : currentPageIds
    );
  };
  
  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
      order.name.toLowerCase().includes(orderSearch.toLowerCase()) ||
      order.item.toLowerCase().includes(orderSearch.toLowerCase());
    const matchesStatus = orderStatusFilter === "All" || order.status === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });
  const handleBlockUser = async (id) => {
    try {
      const user = users.find(u => u.id === id);
      if (!user) return;
      
      if (toggleUserBlock) {
        await toggleUserBlock(id);
        toast({ 
          title: user.blocked ? 'User unblocked' : 'User blocked', 
          description: user.name 
        });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to update user status', variant: 'destructive' });
    }
  };
  // Website Content section mock data
  const [contentPages, setContentPages] = useState([
    { key: "about", title: "About Us", content: "<p>About us content...</p>" },
    { key: "privacy", title: "Privacy Policy", content: "<p>Privacy policy content...</p>" },
    { key: "terms", title: "Terms & Conditions", content: "<p>Terms & conditions content...</p>" },
  ]);
  const [showContentModal, setShowContentModal] = useState(false);
  const [editContent, setEditContent] = useState(null);
  const [contentForm, setContentForm] = useState({ title: "", content: "" });
  const openEditContent = (page) => {
    setEditContent(page);
    setContentForm({ title: page.title, content: page.content });
    setShowContentModal(true);
  };
  const handleContentFormChange = (val) => {
    setContentForm(f => ({ ...f, content: val }));
  };
  const handleContentSubmit = (e) => {
    e.preventDefault();
    setContentPages(pgs => pgs.map(p => p.key === editContent.key ? { ...p, content: contentForm.content } : p));
    setShowContentModal(false);
    toast({ title: 'Content saved', description: contentForm.title });
  };

  // Products
  const prodColumns = [
    { key: 'title', label: 'Title' },
    { key: 'price', label: 'Price' },
    { key: 'stock', label: 'Stock' },
  ];
  const prodPagSort = usePaginatedSortedData(products, prodColumns, 'title');
  // Users
  const userColumns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'registered', label: 'Registered' },
    { key: 'orders', label: 'Total Orders' },
  ];
  const userPagSort = usePaginatedSortedData(users, userColumns, 'name');
  // Orders
  const orderColumns = [
    { key: 'id', label: 'Order ID' },
    { key: 'name', label: 'Customer' },
    { key: 'item', label: 'Service/Product' },
    { key: 'status', label: 'Status' },
    { key: 'date', label: 'Date' },
    { key: 'amount', label: 'Amount' },
  ];
  const orderPagSort = usePaginatedSortedData(filteredOrders, orderColumns, 'date');

  // Analytics mock data
  const analyticsData = {
    visitors: [120, 150, 180, 200, 170, 220, 210],
    orders: [5, 8, 6, 10, 7, 12, 9],
    topServices: [
      { name: "Assignment Writing", count: 32 },
      { name: "Poster Design", count: 18 },
      { name: "Web Development", count: 12 },
    ],
  };
  
  const handleSettingsChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    updateSettings({ [name]: newValue });
  };
  
  const handleSettingsSave = async () => {
    try {
      // Settings are already updated via handleSettingsChange
      toast({ 
        title: 'Settings saved', 
        description: 'Your settings have been updated successfully.',
        variant: 'default'
      });
    } catch (error) {
      toast({ 
        title: 'Error', 
        description: 'Failed to save settings', 
        variant: 'destructive' 
      });
    }
  };
  
  const toggleMessage = async (id, key) => {
    try {
      if (updateMessageStatus) {
        await updateMessageStatus(id, { [key]: true });
        toast({ 
          title: key === 'replied' ? 'Message marked as replied' : 'Message importance updated'
        });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to update message', variant: 'destructive' });
    }
  };

  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  // Undo/Redo stack logic
  const [undoStack, setUndoStack] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  function pushUndo(action) {
    setUndoStack(stack => [...stack, action]);
    setRedoStack([]);
  }
  function handleUndo() {
    const last = undoStack[undoStack.length - 1];
    if (!last) return;
    setUndoStack(stack => stack.slice(0, -1));
    setRedoStack(stack => [...stack, last]);
    if (last.type === 'deleteService') setServices(svcs => [...svcs, last.item]);
    if (last.type === 'addService') setServices(svcs => svcs.filter(s => s.id !== last.item.id));
    if (last.type === 'editService') setServices(svcs => svcs.map(s => s.id === last.prev.id ? last.prev : s));
    if (last.type === 'deleteProduct') setProducts(prds => [...prds, last.item]);
    if (last.type === 'addProduct') setProducts(prds => prds.filter(p => p.id !== last.item.id));
    if (last.type === 'editProduct') setProducts(prds => prds.map(p => p.id === last.prev.id ? last.prev : p));
  }
  function handleRedo() {
    const last = redoStack[redoStack.length - 1];
    if (!last) return;
    setRedoStack(stack => stack.slice(0, -1));
    setUndoStack(stack => [...stack, last]);
    if (last.type === 'deleteService') setServices(svcs => svcs.filter(s => s.id !== last.item.id));
    if (last.type === 'addService') setServices(svcs => [...svcs, last.item]);
    if (last.type === 'editService') setServices(svcs => svcs.map(s => s.id === last.item.id ? last.item : s));
    if (last.type === 'deleteProduct') setProducts(prds => prds.filter(p => p.id !== last.item.id));
    if (last.type === 'addProduct') setProducts(prds => [...prds, last.item]);
    if (last.type === 'editProduct') setProducts(prds => prds.map(p => p.id === last.item.id ? last.item : p));
  }
  // Keyboard shortcuts for undo/redo
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); handleUndo(); }
      if ((e.ctrlKey || e.metaKey) && e.key === 'y') { e.preventDefault(); handleRedo(); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [undoStack, redoStack]);

  // Show loading spinner while authentication is being checked
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <Skeleton className="h-8 w-48 mx-auto animate-pulse" />
          <Skeleton className="h-4 w-32 mx-auto animate-pulse" />
          <div className="text-sm text-muted-foreground">Loading admin dashboard...</div>
        </div>
      </div>
    );
  }

  // Check if user is authenticated and has admin role
  if (!userProfile || userProfile.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
          <p className="text-muted-foreground">
            You don't have the required permissions to access this page.
          </p>
          <p className="text-sm text-muted-foreground">
            Required role: admin
          </p>
          {userProfile ? (
            <p className="text-sm text-muted-foreground">
              Your role: {userProfile.role || 'Unknown'}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              Your role: Unknown
            </p>
          )}
          <div className="space-y-2">
            <button className="text-[#E2136E] hover:underline">
              Go Back
            </button>
            <br />
            <button className="text-[#E2136E] hover:underline">
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("min-h-screen flex bg-muted", darkMode && "dark")}>
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-900 border-r border-muted/30 flex flex-col py-6 px-4 min-h-screen">
        <div className="mb-8 space-y-4">
          <div className="flex items-center gap-2">
            <span className="bg-[#E2136E] text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg">S</span>
            <span className="font-bold text-xl text-gray-900 dark:text-white">Scalix Admin</span>
          </div>
          {/* Display authenticated admin user info */}
          <div className="px-2 py-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <p className="text-xs text-gray-600 dark:text-gray-400">Logged in as:</p>
            <p className="text-sm font-medium text-gray-900 dark:text-white truncate" title={userProfile.email}>
              {userProfile.displayName || userProfile.email}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{userProfile.email}</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1">
          {navItems.map((item, i) => (
            <button
              key={item.label}
              className={cn(
                "flex items-center w-full px-4 py-2 rounded-lg text-base font-medium transition-colors",
                active === i
                  ? "bg-[#E2136E]/10 text-[#E2136E]"
                  : "text-gray-700 dark:text-gray-200 hover:bg-[#E2136E]/5 hover:text-[#E2136E]"
              )}
              onClick={() => setActive(i)}
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="mt-8 flex gap-2">
          <Button variant="ghost" size="icon" aria-label="Toggle dark mode" onClick={() => setDarkMode((d) => !d)}>
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>
          <Button 
            variant="destructive" 
            size="icon" 
            aria-label="Logout"
            onClick={logout}
          >
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </aside>
      {/* Main Content */}
      <main className="flex-1 p-6 bg-background min-h-screen overflow-y-auto">
        {loading ? (
          <Skeleton className="h-8 w-full mb-2 animate-pulse" />
        ) : active === 3 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <div className="text-2xl font-bold">Orders & Uploads</div>
            </div>
            <div className="mb-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="relative flex-1 sm:max-w-sm">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    className="pl-10"
                    placeholder="Search orders by ID, customer, or item..."
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                  />
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-gray-500" />
                    <select
                      className="border rounded px-3 py-1 text-sm bg-white dark:bg-gray-800"
                      value={orderStatusFilter}
                      onChange={(e) => setOrderStatusFilter(e.target.value)}
                    >
                      <option value="All">All Status</option>
                      {orderStatuses.map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {filteredOrders.length} of {orders.length} orders
                  </Badge>
                  {(orderSearch || orderStatusFilter !== "All") && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setOrderSearch('');
                        setOrderStatusFilter("All");
                      }}
                      className="h-8 px-2"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>
              {selectedOrders.length > 0 && (
                <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <span className="text-sm font-medium">
                    {selectedOrders.length} order{selectedOrders.length > 1 ? 's' : ''} selected:
                  </span>
                  <div className="flex gap-2">
                    {orderStatuses.map(status => (
                      <Button
                        key={status}
                        size="sm"
                        variant="outline"
                        onClick={() => handleBulkStatusChange(status)}
                        className="h-7 px-2 text-xs"
                      >
                        Update to {status}
                      </Button>
                    ))}
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setSelectedOrders([])}
                    className="h-7 px-2 ml-auto"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
            <div className="rounded-xl bg-white dark:bg-gray-900 shadow p-4 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-600 dark:text-gray-300 border-b">
                    <th className="py-2 pr-4">Order ID</th>
                    <th className="py-2 pr-4">Customer</th>
                    <th className="py-2 pr-4">Service/Product</th>
                    <th className="py-2 pr-4">Status</th>
                    <th className="py-2 pr-4">Screenshot</th>
                    <th className="py-2 pr-4">Download</th>
                    <th className="py-2 pr-4">bKash Ref</th>
                    <th className="py-2 pr-4">Date</th>
                    <th className="py-2 pr-4">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {orderPagSort.paged.map((order) => (
                    <tr key={order.id} className="border-b last:border-0">
                      <td className="py-2 pr-4 font-mono">{order.id}</td>
                      <td className="py-2 pr-4">{order.name}</td>
                      <td className="py-2 pr-4">{order.item}</td>
                      <td className="py-2 pr-4">
                        <select
                          className="border rounded px-2 py-1 text-xs bg-white dark:bg-gray-800"
                          value={order.status}
                          onChange={e => handleOrderStatusChange(order.id, e.target.value)}
                        >
                          {orderStatuses.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                      <td className="py-2 pr-4">
                        {/* Screenshot upload/preview */}
                        <div className="flex items-center gap-2">
                          <input type="file" accept="image/*" onChange={e => handleOrderScreenshotChange(order.id, e)} />
                          {order.screenshot && order.screenshot.type.startsWith('image') && (
                            <img src={order.screenshot.url} alt="Screenshot" className="w-12 h-8 rounded object-cover" />
                          )}
                          {order.screenshot && !order.screenshot.type.startsWith('image') && (
                            <span className="text-xs text-gray-500">{order.screenshot.name}</span>
                          )}
                        </div>
                      </td>
                      <td className="py-2 pr-4">
                        {/* Download link placeholder */}
                        <a href="#" className="text-[#E2136E] underline text-xs cursor-not-allowed opacity-60" tabIndex={-1}>Download</a>
                      </td>
                      <td className="py-2 pr-4 font-mono text-xs">{order.bkash || <span className="text-gray-400">—</span>}</td>
                      <td className="py-2 pr-4">{order.date}</td>
                      <td className="py-2 pr-4">{order.amount}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={9} className="pt-2">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="outline" disabled={orderPagSort.page === 1} onClick={() => orderPagSort.setPage(p => p - 1)}>Prev</Button>
                        <span className="text-xs">Page {orderPagSort.page} of {orderPagSort.totalPages}</span>
                        <Button size="sm" variant="outline" disabled={orderPagSort.page === orderPagSort.totalPages} onClick={() => orderPagSort.setPage(p => p + 1)}>Next</Button>
                      </div>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </>
        ) : active === 4 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <div className="text-2xl font-bold">Users</div>
            </div>
            <div className="rounded-xl bg-white dark:bg-gray-900 shadow p-4 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-600 dark:text-gray-300 border-b">
                    <th className="py-2 pr-4">Name</th>
                    <th className="py-2 pr-4">Email</th>
                    <th className="py-2 pr-4">Registered</th>
                    <th className="py-2 pr-4">Total Orders</th>
                    <th className="py-2 pr-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {userPagSort.paged.map((user) => (
                    <tr key={user.id} className="border-b last:border-0">
                      <td className="py-2 pr-4 font-medium">{user.name}</td>
                      <td className="py-2 pr-4">{user.email}</td>
                      <td className="py-2 pr-4">{user.registered}</td>
                      <td className="py-2 pr-4">{user.orders}</td>
                      <td className="py-2 pr-4">
                        <Button size="sm" variant={user.blocked ? "outline" : "destructive"} onClick={() => handleBlockUser(user.id)}>
                          {user.blocked ? "Unblock" : "Block"}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={5} className="pt-2">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="outline" disabled={userPagSort.page === 1} onClick={() => userPagSort.setPage(p => p - 1)}>Prev</Button>
                        <span className="text-xs">Page {userPagSort.page} of {userPagSort.totalPages}</span>
                        <Button size="sm" variant="outline" disabled={userPagSort.page === userPagSort.totalPages} onClick={() => userPagSort.setPage(p => p + 1)}>Next</Button>
                      </div>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </>
        ) : active === 5 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <div className="text-2xl font-bold">Website Content</div>
            </div>
            <div className="grid gap-4">
              {contentPages.map(page => (
                <div key={page.key} className="rounded-xl bg-white dark:bg-gray-900 shadow p-4 flex items-center justify-between">
                  <div className="font-semibold">{page.title}</div>
                  <Button size="sm" variant="outline" onClick={() => openEditContent(page)}>Edit</Button>
                </div>
              ))}
            </div>
            {/* Modal for editing content */}
            {showContentModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 transition-opacity duration-300">
                <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 w-full max-w-lg relative transition-transform duration-300">
                  <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-700" onClick={() => setShowContentModal(false)}>&times;</button>
                  <div className="text-xl font-bold mb-4">Edit {contentForm.title}</div>
                  <form className="space-y-4" onSubmit={handleContentSubmit}>
                    <SimpleRichTextEditor value={contentForm.content} onChange={handleContentFormChange} />
                    <div className="flex justify-end gap-2 pt-2">
                      <Button type="button" variant="outline" onClick={() => setShowContentModal(false)}>Cancel</Button>
                      <Button type="submit" variant="pink">Save</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </>
        ) : active === 2 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <div className="text-2xl font-bold">Manage Products</div>
              <Button variant="pink" onClick={openAddProduct}>
                ➕ Add New Product
              </Button>
            </div>
            <div className="rounded-xl bg-white dark:bg-gray-900 shadow p-4 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-600 dark:text-gray-300 border-b">
                    <th className="py-2 pr-4">Thumbnail</th>
                    <th className="py-2 pr-4">Title</th>
                    <th className="py-2 pr-4">Price</th>
                    <th className="py-2 pr-4">Stock</th>
                    <th className="py-2 pr-4">Available</th>
                    <th className="py-2 pr-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {prodPagSort.paged.map((prd) => (
                    <tr key={prd.id} className="border-b last:border-0">
                      <td className="py-2 pr-4">
                        <img src={prd.image} alt={prd.title} className="w-12 h-12 rounded-lg object-cover" />
                      </td>
                      <td className="py-2 pr-4 font-medium">{prd.title}</td>
                      <td className="py-2 pr-4">{prd.price}</td>
                      <td className="py-2 pr-4">{prd.stock}</td>
                      <td className="py-2 pr-4">
                        <input type="checkbox" checked={prd.available} readOnly className="accent-[#E2136E] w-5 h-5 rounded" />
                      </td>
                      <td className="py-2 pr-4 flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => openEditProduct(prd)}>Edit</Button>
                        <Button size="sm" variant="destructive" aria-label="Delete Product" onClick={() => handlePrdDelete(prd.id)} className="focus-visible:ring-2 focus-visible:ring-[#E2136E]">Delete</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={6} className="pt-2">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="outline" disabled={prodPagSort.page === 1} onClick={() => prodPagSort.setPage(p => p - 1)}>Prev</Button>
                        <span className="text-xs">Page {prodPagSort.page} of {prodPagSort.totalPages}</span>
                        <Button size="sm" variant="outline" disabled={prodPagSort.page === prodPagSort.totalPages} onClick={() => prodPagSort.setPage(p => p + 1)}>Next</Button>
                      </div>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
            {/* Modal for Add/Edit Product */}
            {showProductModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 transition-opacity duration-300">
                <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 w-full max-w-lg relative transition-transform duration-300">
                  <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-700" onClick={() => setShowProductModal(false)}>&times;</button>
                  <div className="text-xl font-bold mb-4">{editProduct ? 'Edit Product' : 'Add New Product'}</div>
                  <form className="space-y-4" onSubmit={handlePrdSubmit}>
                    <div>
                      <label className="block text-sm font-medium mb-1">Title</label>
                      <input className="w-full border rounded px-3 py-2" name="title" value={prdForm.title} onChange={handlePrdFormChange} required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Price</label>
                      <input className="w-full border rounded px-3 py-2" name="price" value={prdForm.price} onChange={handlePrdFormChange} required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Stock</label>
                      <input className="w-full border rounded px-3 py-2" name="stock" value={prdForm.stock} onChange={handlePrdFormChange} required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Image</label>
                      <input type="file" accept="image/*" onChange={handlePrdImageChange} />
                      {prdImagePreview && <img src={prdImagePreview} alt="Preview" className="w-16 h-16 rounded mt-2 object-cover" />}
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" name="available" className="accent-[#E2136E] w-5 h-5 rounded" checked={prdForm.available} onChange={handlePrdFormChange} />
                      <span>Available</span>
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                      <Button type="button" variant="outline" onClick={() => setShowProductModal(false)}>Cancel</Button>
                      <Button type="submit" variant="pink">{editProduct ? 'Update' : 'Add'} Product</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </>
        ) : active === 1 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <div className="text-2xl font-bold">Manage Services</div>
              <Button variant="pink" onClick={openAddService}>
                ➕ Add New Service
              </Button>
            </div>
            <div className="rounded-xl bg-white dark:bg-gray-900 shadow p-4 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-600 dark:text-gray-300 border-b">
                    <th className="py-2 pr-4">Thumbnail</th>
                    <th className="py-2 pr-4">Title</th>
                    <th className="py-2 pr-4">Price</th>
                    <th className="py-2 pr-4">Category</th>
                    <th className="py-2 pr-4">Visible</th>
                    <th className="py-2 pr-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((svc) => (
                    <tr key={svc.id} className="border-b last:border-0">
                      <td className="py-2 pr-4">
                        <img src={svc.image} alt={svc.title} className="w-12 h-12 rounded-lg object-cover" />
                      </td>
                      <td className="py-2 pr-4 font-medium">{svc.title}</td>
                      <td className="py-2 pr-4">{svc.price}</td>
                      <td className="py-2 pr-4">{svc.category}</td>
                      <td className="py-2 pr-4">
                        <input type="checkbox" checked={svc.visible} readOnly className="accent-[#E2136E] w-5 h-5 rounded" />
                      </td>
                      <td className="py-2 pr-4 flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => openEditService(svc)}>Edit</Button>
                        <Button size="sm" variant="destructive" aria-label="Delete Service" onClick={() => handleSvcDelete(svc.id)} className="focus-visible:ring-2 focus-visible:ring-[#E2136E]">Delete</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Modal for Add/Edit Service */}
            {showServiceModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 transition-opacity duration-300">
                <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 w-full max-w-lg relative transition-transform duration-300">
                  <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-700" onClick={() => setShowServiceModal(false)}>&times;</button>
                  <div className="text-xl font-bold mb-4">{editService ? 'Edit Service' : 'Add New Service'}</div>
                  <form className="space-y-4" onSubmit={handleSvcSubmit}>
                    <div>
                      <label className="block text-sm font-medium mb-1">Title</label>
                      <input className="w-full border rounded px-3 py-2" name="title" value={svcForm.title} onChange={handleSvcFormChange} required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Price</label>
                      <input className="w-full border rounded px-3 py-2" name="price" value={svcForm.price} onChange={handleSvcFormChange} required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Category</label>
                      <input className="w-full border rounded px-3 py-2" name="category" value={svcForm.category} onChange={handleSvcFormChange} required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Description</label>
                      <SimpleRichTextEditor value={svcForm.description} onChange={val => setSvcForm(f => ({ ...f, description: val }))} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Image</label>
                      <input type="file" accept="image/*" onChange={handleSvcImageChange} />
                      {svcImagePreview && <img src={svcImagePreview} alt="Preview" className="w-16 h-16 rounded mt-2 object-cover" />}
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" name="visible" className="accent-[#E2136E] w-5 h-5 rounded" checked={svcForm.visible} onChange={handleSvcFormChange} />
                      <span>Visible</span>
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                      <Button type="button" variant="outline" onClick={() => setShowServiceModal(false)}>Cancel</Button>
                      <Button type="submit" variant="pink">{editService ? 'Update' : 'Add'} Service</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </>
        ) : active === 0 ? (
          <>
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {mockSummary.map((card, i) => (
                <Card 
                  key={card.label}
                  className="hover:scale-[1.02] transition-all duration-200 cursor-pointer border-l-4 border-l-[#E2136E] hover:shadow-lg group"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground group-hover:text-[#E2136E] transition-colors">
                          {card.label}
                        </p>
                        <p className="text-3xl font-bold tracking-tight">
                          {card.value}
                        </p>
                      </div>
                      <div className="p-3 bg-[#E2136E]/10 rounded-full group-hover:bg-[#E2136E]/20 transition-colors">
                        {card.icon}
                      </div>
                    </div>
                    <div className="mt-3 flex items-center text-sm">
                      <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                      <span className="text-green-600 font-medium">+12.5%</span>
                      <span className="text-muted-foreground ml-1">from last month</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            {/* Status Alert */}
            {outOfStock && (
              <div className="mb-8 flex items-center gap-3 bg-yellow-50 border-l-4 border-yellow-400 rounded-lg p-4 text-yellow-800 shadow">
                <Box className="w-5 h-5 text-yellow-500" />
                <span className="font-medium">Alert:</span>
                <span>Some products are out of stock! Please update inventory.</span>
              </div>
            )}
            // Recent Orders Table
            <div className="rounded-xl bg-white dark:bg-gray-900 shadow p-6">
              <div className="text-lg font-semibold mb-4">Recent Orders</div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="text-left text-gray-600 dark:text-gray-300 border-b">
                      <th className="py-2 pr-4">Order ID</th>
                      <th className="py-2 pr-4">Customer</th>
                      <th className="py-2 pr-4">Item</th>
                      <th className="py-2 pr-4">Status</th>
                      <th className="py-2 pr-4">Date</th>
                      <th className="py-2 pr-4">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockOrders.map((order) => (
                      <tr key={order.id} className="border-b last:border-0">
                        <td className="py-2 pr-4 font-mono">{order.id}</td>
                        <td className="py-2 pr-4">{order.name}</td>
                        <td className="py-2 pr-4">{order.item}</td>
                        <td className="py-2 pr-4">
                          <span className={
                            order.status === "Complete"
                              ? "bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs"
                              : order.status === "Pending"
                              ? "bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs"
                              : "bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs"
                          }>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-2 pr-4">{order.date}</td>
                        <td className="py-2 pr-4">{order.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : active === 8 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <div className="text-2xl font-bold">Analytics</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white dark:bg-gray-900 rounded-xl shadow p-6">
                <div className="font-semibold mb-2">Daily Visitors (last 7 days)</div>
                <div className="h-32 flex items-end gap-2">
                  {analyticsData.visitors.map((v, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center">
                      <div className="w-6 bg-[#E2136E] rounded-t" style={{ height: `${v / 2}px` }}></div>
                      <span className="text-xs mt-1">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white dark:bg-gray-900 rounded-xl shadow p-6">
                <div className="font-semibold mb-2">Orders (last 7 days)</div>
                <div className="h-32 flex items-end gap-2">
                  {analyticsData.orders.map((o, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center">
                      <div className="w-6 bg-blue-500 rounded-t" style={{ height: `${o * 10}px` }}></div>
                      <span className="text-xs mt-1">{o}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow p-6 max-w-md mx-auto">
              <div className="font-semibold mb-2">Top Performing Services</div>
              <ul className="space-y-2">
                {analyticsData.topServices.map(s => (
                  <li key={s.name} className="flex justify-between">
                    <span>{s.name}</span>
                    <span className="font-bold text-[#E2136E]">{s.count}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : active === 6 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <div className="text-2xl font-bold">Settings</div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Reset to Default
                </Button>
                <Button variant="pink" size="sm" onClick={handleSettingsSave}>
                  <Check className="w-4 h-4 mr-2" />
                  Save All
                </Button>
              </div>
            </div>
            
            <TooltipProvider>
              <Tabs defaultValue="general" className="w-full">
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="general">General</TabsTrigger>
                  <TabsTrigger value="social">Social Media</TabsTrigger>
                  <TabsTrigger value="payment">Payment</TabsTrigger>
                  <TabsTrigger value="notifications">Notifications</TabsTrigger>
                  <TabsTrigger value="advanced">Advanced</TabsTrigger>
                </TabsList>
                
                <TabsContent value="general" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Globe className="w-5 h-5 text-[#E2136E]" />
                        Agency Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Agency Name</label>
                          <Input name="agencyName" value={settings.agencyName || 'Scalix Creative'} onChange={handleSettingsChange} placeholder="Your Agency Name" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Tagline</label>
                          <Input name="tagline" value={settings.tagline || 'Creative Solutions for Digital World'} onChange={handleSettingsChange} placeholder="Agency tagline" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Agency Description</label>
                        <textarea 
                          className="w-full border rounded-lg px-3 py-2 min-h-[80px] resize-none" 
                          name="agencyDescription" 
                          value={settings.agencyDescription || 'We are a creative digital agency specializing in web development, design, and digital marketing solutions.'} 
                          onChange={handleSettingsChange} 
                          placeholder="Brief description of your agency"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Contact Email</label>
                          <Input type="email" name="contactEmail" value={settings.contactEmail || 'info@scalixcreative.com'} onChange={handleSettingsChange} placeholder="contact@agency.com" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Support Email</label>
                          <Input type="email" name="supportEmail" value={settings.supportEmail || 'support@scalixcreative.com'} onChange={handleSettingsChange} placeholder="support@agency.com" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Phone Number</label>
                          <Input name="phoneNumber" value={settings.phoneNumber || '+880 1234-567890'} onChange={handleSettingsChange} placeholder="+880 xxxx-xxxxxx" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">WhatsApp Number</label>
                          <Input name="whatsappNumber" value={settings.whatsappNumber || '+880 1234-567890'} onChange={handleSettingsChange} placeholder="+880 xxxx-xxxxxx" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Office Address</label>
                        <textarea 
                          className="w-full border rounded-lg px-3 py-2 min-h-[60px] resize-none" 
                          name="officeAddress" 
                          value={settings.officeAddress || 'Dhaka, Bangladesh'} 
                          onChange={handleSettingsChange} 
                          placeholder="Complete office address"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="social" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Globe className="w-5 h-5 text-[#E2136E]" />
                        Social Media Links
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Facebook Page</label>
                          <Input name="facebook" value={settings.facebook || ''} onChange={handleSettingsChange} placeholder="https://facebook.com/yourpage" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Instagram</label>
                          <Input name="instagram" value={settings.instagram || ''} onChange={handleSettingsChange} placeholder="https://instagram.com/youraccount" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">LinkedIn</label>
                          <Input name="linkedin" value={settings.linkedin || ''} onChange={handleSettingsChange} placeholder="https://linkedin.com/company/yourcompany" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Twitter</label>
                          <Input name="twitter" value={settings.twitter || ''} onChange={handleSettingsChange} placeholder="https://twitter.com/youraccount" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">YouTube Channel</label>
                          <Input name="youtube" value={settings.youtube || ''} onChange={handleSettingsChange} placeholder="https://youtube.com/c/yourchannel" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Behance Portfolio</label>
                          <Input name="behance" value={settings.behance || ''} onChange={handleSettingsChange} placeholder="https://behance.net/yourprofile" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="payment" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-[#E2136E]" />
                        Payment Settings
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">bKash Number</label>
                          <Input name="bkashNumber" value={settings.bkashNumber || ''} onChange={handleSettingsChange} placeholder="01xxxxxxxxx" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Nagad Number</label>
                          <Input name="nagadNumber" value={settings.nagadNumber || ''} onChange={handleSettingsChange} placeholder="01xxxxxxxxx" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Rocket Number</label>
                          <Input name="rocketNumber" value={settings.rocketNumber || ''} onChange={handleSettingsChange} placeholder="01xxxxxxxxx" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Bank Account</label>
                          <Input name="bankAccount" value={settings.bankAccount || ''} onChange={handleSettingsChange} placeholder="Account Number" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">PayPal Email</label>
                        <Input type="email" name="paypalEmail" value={settings.paypalEmail || ''} onChange={handleSettingsChange} placeholder="paypal@agency.com" />
                      </div>
                      <div className="border-t pt-4">
                        <h4 className="text-sm font-medium mb-3">Payment Options</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          <div className="flex items-center space-x-2">
                            <input type="checkbox" name="enableBkash" className="accent-[#E2136E]" checked={settings.enableBkash} onChange={handleSettingsChange} />
                            <label className="text-sm">bKash</label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input type="checkbox" name="enableNagad" className="accent-[#E2136E]" checked={settings.enableNagad} onChange={handleSettingsChange} />
                            <label className="text-sm">Nagad</label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input type="checkbox" name="enableRocket" className="accent-[#E2136E]" checked={settings.enableRocket} onChange={handleSettingsChange} />
                            <label className="text-sm">Rocket</label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input type="checkbox" name="enablePaypal" className="accent-[#E2136E]" checked={settings.enablePaypal} onChange={handleSettingsChange} />
                            <label className="text-sm">PayPal</label>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="notifications" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Bell className="w-5 h-5 text-[#E2136E]" />
                        Notification Settings
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <label className="text-sm font-medium">Email Notifications</label>
                            <p className="text-xs text-gray-500">Receive email notifications for new orders and messages</p>
                          </div>
                          <input type="checkbox" name="emailNotifications" className="accent-[#E2136E] w-5 h-5" checked={settings.emailNotifications} onChange={handleSettingsChange} />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <div>
                            <label className="text-sm font-medium">SMS Notifications</label>
                            <p className="text-xs text-gray-500">Get SMS alerts for urgent matters</p>
                          </div>
                          <input type="checkbox" name="smsNotifications" className="accent-[#E2136E] w-5 h-5" checked={settings.smsNotifications} onChange={handleSettingsChange} />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <div>
                            <label className="text-sm font-medium">Order Notifications</label>
                            <p className="text-xs text-gray-500">Notify when new orders are placed</p>
                          </div>
                          <input type="checkbox" name="orderNotifications" className="accent-[#E2136E] w-5 h-5" checked={settings.orderNotifications} onChange={handleSettingsChange} />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <div>
                            <label className="text-sm font-medium">Message Notifications</label>
                            <p className="text-xs text-gray-500">Alert for new contact messages</p>
                          </div>
                          <input type="checkbox" name="messageNotifications" className="accent-[#E2136E] w-5 h-5" checked={settings.messageNotifications} onChange={handleSettingsChange} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="advanced" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Settings className="w-5 h-5 text-[#E2136E]" />
                        Advanced Settings
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <label className="text-sm font-medium">Site Announcement</label>
                            <p className="text-xs text-gray-500">Show announcement banner on website</p>
                          </div>
                          <input type="checkbox" name="announcement" className="accent-[#E2136E] w-5 h-5" checked={settings.announcement} onChange={handleSettingsChange} />
                        </div>
                        
                        {settings.announcement && (
                          <div>
                            <label className="block text-sm font-medium mb-2">Announcement Text</label>
                            <textarea 
                              className="w-full border rounded-lg px-3 py-2 min-h-[60px] resize-none" 
                              name="announcementText" 
                              value={settings.announcementText || 'Welcome to our agency! We are offering special discounts this month.'} 
                              onChange={handleSettingsChange} 
                              placeholder="Enter your announcement message"
                            />
                          </div>
                        )}
                        
                        <Separator />
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <label className="text-sm font-medium">Maintenance Mode</label>
                            <p className="text-xs text-gray-500">Put website in maintenance mode</p>
                          </div>
                          <input type="checkbox" name="maintenanceMode" className="accent-[#E2136E] w-5 h-5" checked={settings.maintenanceMode} onChange={handleSettingsChange} />
                        </div>
                        
                        <Separator />
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <label className="text-sm font-medium">Auto Backup</label>
                            <p className="text-xs text-gray-500">Automatically backup data daily</p>
                          </div>
                          <input type="checkbox" name="autoBackup" className="accent-[#E2136E] w-5 h-5" checked={settings.autoBackup} onChange={handleSettingsChange} />
                        </div>
                        
                        <Separator />
                        
                        <div>
                          <label className="block text-sm font-medium mb-2">SEO Meta Description</label>
                          <textarea 
                            className="w-full border rounded-lg px-3 py-2 min-h-[80px] resize-none" 
                            name="metaDescription" 
                            value={settings.metaDescription || 'Professional digital agency providing web development, design, and marketing services.'} 
                            onChange={handleSettingsChange} 
                            placeholder="SEO meta description for your website"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium mb-2">Google Analytics ID</label>
                          <Input name="googleAnalyticsId" value={settings.googleAnalyticsId || ''} onChange={handleSettingsChange} placeholder="G-XXXXXXXXXX" />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium mb-2">Facebook Pixel ID</label>
                          <Input name="facebookPixelId" value={settings.facebookPixelId || ''} onChange={handleSettingsChange} placeholder="123456789012345" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </TooltipProvider>
          </>
        ) : active === 7 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <div className="text-2xl font-bold">Contact Messages</div>
            </div>
            <div className="rounded-xl bg-white dark:bg-gray-900 shadow p-4 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-600 dark:text-gray-300 border-b">
                    <th className="py-2 pr-4">Name</th>
                    <th className="py-2 pr-4">Email</th>
                    <th className="py-2 pr-4">Message</th>
                    <th className="py-2 pr-4">Replied</th>
                    <th className="py-2 pr-4">Important</th>
                  </tr>
                </thead>
                <tbody>
                  {messages.map((msg) => (
                    <tr key={msg.id} className="border-b last:border-0">
                      <td className="py-2 pr-4 font-medium">{msg.name}</td>
                      <td className="py-2 pr-4">{msg.email}</td>
                      <td className="py-2 pr-4">{msg.message}</td>
                      <td className="py-2 pr-4">
                        <Button size="sm" variant={msg.replied ? "outline" : "success"} onClick={() => toggleMessage(msg.id, 'replied')}>
                          {msg.replied ? "Replied" : "Mark as Replied"}
                        </Button>
                      </td>
                      <td className="py-2 pr-4">
                        <Button size="sm" variant={msg.important ? "destructive" : "outline"} onClick={() => toggleMessage(msg.id, 'important')}>
                          {msg.important ? "Important" : "Mark Important"}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <>
            <div className="text-2xl font-bold mb-4">{navItems[active].label}</div>
            <div className="rounded-xl bg-white dark:bg-gray-900 shadow p-8 min-h-[400px] flex items-center justify-center text-muted-foreground">
              <span>Page content for <b>{navItems[active].label}</b> goes here.</span>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard; 