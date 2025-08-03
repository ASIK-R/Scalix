import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import ErrorBoundary from "@/components/ErrorBoundary/ErrorBoundary";
import ProtectedRoute from "@/components/ProtectedRoute";
import { ServiceProvider } from "@/contexts/ServiceContext";
import { CartProvider } from "@/contexts/CartContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { AuthTestComponent } from "@/components/test/AuthTestComponent";
import AdminProfileTest from "@/test/AdminProfileTest";
import AdminDebugger from "@/components/AdminDebugger";
import { reportError, normalizeError } from "@/utils/errorHandling";

// Lazy load page components for better performance
const Index = lazy(() => import("./pages/Index"));
const Services = lazy(() => import("./pages/Services"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Auth = lazy(() => import("./pages/Auth"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const NotFound = lazy(() => import("./pages/NotFound"));
const ServiceDetails = lazy(() => import("./pages/ServiceDetails"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const AdminSetup = lazy(() => import("./pages/AdminSetup"));
const UserDashboard = lazy(() => import("./components/dashboard/UserDashboard"));
const Profile = lazy(() => import("./components/Profile"));

const queryClient = new QueryClient();

// Enhanced loading component
const LoadingSpinner = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="text-center space-y-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
      <p className="text-muted-foreground animate-pulse">Loading...</p>
    </div>
  </div>
);

const App = () => (
  <ErrorBoundary level="app" showErrorDetails={process.env.NODE_ENV === 'development'}>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <ServiceProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <BrowserRouter>
                <Suspense fallback={<LoadingSpinner />}>
                  <Routes>
                    {/* Main routes wrapped with Layout */}
                    <Route path="/" element={<Layout />}>
                      <Route index element={<Index />} />
                      <Route path="services" element={
                        <ErrorBoundary level="page">
                          <Services />
                        </ErrorBoundary>
                      } />
                      <Route path="about" element={<About />} />
                      <Route path="contact" element={<Contact />} />
                      <Route path="services/:serviceId" element={
                        <ErrorBoundary level="page">
                          <ServiceDetails />
                        </ErrorBoundary>
                      } />
                    </Route>
                    
                    {/* Auth routes without layout */}
                    <Route path="/user/dashboard" element={
                      <ErrorBoundary level="page">
                        <UserDashboard />
                      </ErrorBoundary>
                    } />
                    <Route path="/profile" element={
                      <ErrorBoundary level="page">
                        <Profile />
                      </ErrorBoundary>
                    } />
                    <Route path="/auth" element={<Auth />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/get-started" element={<Auth />} />
                    <Route path="/admin" element={
                      <ErrorBoundary level="page">
                        <ProtectedRoute requiredRole="admin">
                          <AdminDashboard />
                        </ProtectedRoute>
                      </ErrorBoundary>
                    } />
                    <Route path="/admin/setup" element={
                      <ErrorBoundary level="page">
                        <AdminSetup />
                      </ErrorBoundary>
                    } />
                    
                    {/* Test routes */}
                    <Route path="/auth-test" element={<AuthTestComponent />} />
                    <Route path="/admin-profile-test" element={<AdminProfileTest />} />
                    <Route path="/admin-debug" element={<AdminDebugger />} />
                    
                    {/* 404 route */}
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </BrowserRouter>
            </TooltipProvider>
          </ServiceProvider>
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
