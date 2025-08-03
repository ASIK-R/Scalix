import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  Shield,
  Users,
  CheckCircle2,
  AlertCircle,
  Chrome
} from "lucide-react";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();
  const { login, loginWithGoogle, currentUser } = useAuth();

  useEffect(() => {
    setIsVisible(true);
    // Redirect if already logged in
    if (currentUser) {
      navigate("/");
    }
  }, [currentUser, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error("Please fix the errors below");
      return;
    }

    setIsLoading(true);
    
    try {
      await login(formData.email, formData.password);
      // Navigate to dashboard if admin, otherwise home
      navigate("/");
    } catch (error: unknown) {
      console.error("Login error:", error);
      // Error is already handled by AuthContext with toast
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      navigate("/");
    } catch (error) {
      console.error("Google login error:", error);
      // Error is already handled by AuthContext with toast
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 font-['Poppins'] overflow-hidden">
      {/* Header */}
      <div className="absolute top-6 left-6 z-10">
        <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-gray-800 hover:scale-105 transition-transform duration-300">
          <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="hidden sm:block">Scalix Creative</span>
        </Link>
      </div>

      <div className="min-h-screen flex">
        {/* Left Side - Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-8">
          <div className={`w-full max-w-md transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            
            {/* Trust Indicators */}
            <div className="text-center mb-8">
              <div className="flex justify-center space-x-4 mb-4">
                <Badge className="bg-gradient-to-r from-pink-500 to-purple-600 text-white border-0 px-4 py-2">
                  <Users className="mr-2 h-4 w-4" />
                  🔥 Trusted by 300+ clients
                </Badge>
              </div>
              <Badge variant="outline" className="border-green-200 text-green-700 bg-green-50">
                <Shield className="mr-2 h-4 w-4" />
                🔐 100% Secure with Firebase
              </Badge>
            </div>

            <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                {/* Form Header */}
                <div className="text-center mb-8">
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back!</h1>
                  <p className="text-gray-600">Sign in to access your account</p>
                </div>

                {/* Google Login */}
                <Button
                  type="button"
                  variant="outline"
                  className="w-full mb-6 h-12 border-2 hover:border-pink-300 hover:bg-pink-50 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                  onClick={handleGoogleLogin}
                >
                  <Chrome className="mr-3 h-5 w-5 text-blue-500" />
                  Continue with Google
                </Button>

                {/* Divider */}
                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="bg-white px-4 text-gray-500">or sign in with email</span>
                  </div>
                </div>

                {/* Login Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Email Field */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`pl-12 h-12 border-2 rounded-xl transition-all duration-300 focus:border-pink-400 focus:ring-pink-200 ${
                          errors.email ? 'border-red-300 focus:border-red-400' : 'border-gray-200'
                        }`}
                        placeholder="Enter your email"
                      />
                      {errors.email && (
                        <div className="flex items-center mt-2 text-red-600">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          <span className="text-sm">{errors.email}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Password Field */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        className={`pl-12 pr-12 h-12 border-2 rounded-xl transition-all duration-300 focus:border-pink-400 focus:ring-pink-200 ${
                          errors.password ? 'border-red-300 focus:border-red-400' : 'border-gray-200'
                        }`}
                        placeholder="Enter your password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                      {errors.password && (
                        <div className="flex items-center mt-2 text-red-600">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          <span className="text-sm">{errors.password}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Remember Me & Forgot Password */}
                  <div className="flex items-center justify-between">
                    <label className="flex items-center space-x-2 text-sm">
                      <input type="checkbox" className="rounded border-gray-300 text-pink-600 focus:ring-pink-500" />
                      <span className="text-gray-600">Remember me</span>
                    </label>
                    <Link to="/forgot-password" className="text-sm text-pink-600 hover:text-pink-700 font-medium">
                      Forgot password?
                    </Link>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-12 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <div className="flex items-center">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Signing in...
                      </div>
                    ) : (
                      <>
                        Sign In
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </form>

                {/* Sign Up Link */}
                <div className="mt-6 text-center">
                  <p className="text-gray-600">
                    Don't have an account?{" "}
                    <Link to="/signup" className="text-pink-600 hover:text-pink-700 font-semibold">
                      Create Account
                    </Link>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Side - Creative Visual */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700">
            <div className="absolute inset-0 bg-black/20"></div>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=1200&fit=crop"
              alt="Student workspace"
              className="w-full h-full object-cover mix-blend-overlay"
            />
          </div>
          
          {/* Overlay Content */}
          <div className="relative z-10 flex flex-col justify-center items-center text-white p-12">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold mb-4">Welcome to Scalix Creative</h2>
              <p className="text-xl opacity-90 mb-8">
                Your trusted partner for academic assignments, creative designs, and professional services.
              </p>
            </div>
            
            {/* Features */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="h-6 w-6 text-green-400" />
                <span className="text-lg">24-48hr Fast Delivery</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="h-6 w-6 text-green-400" />
                <span className="text-lg">Expert Quality Work</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="h-6 w-6 text-green-400" />
                <span className="text-lg">Student-Friendly Pricing</span>
              </div>
            </div>
          </div>

          {/* Floating Elements */}
          <div className="absolute top-20 right-20 w-20 h-20 bg-white/10 rounded-full backdrop-blur-sm animate-pulse"></div>
          <div className="absolute bottom-32 left-16 w-16 h-16 bg-white/10 rounded-full backdrop-blur-sm animate-pulse delay-1000"></div>
        </div>
      </div>
    </div>
  );
};

export default Login;
