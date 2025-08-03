import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Home, Search, ArrowLeft, AlertCircle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  const suggestions = [
    { to: "/", label: "Home", icon: Home, description: "Go back to homepage" },
    { to: "/services", label: "Services", icon: Search, description: "Browse our services" },
    { to: "/about", label: "About", icon: AlertCircle, description: "Learn more about us" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
        <div className="text-center max-w-2xl mx-auto">
          {/* Animated 404 */}
          <div className="mb-8">
            <h1 className="text-8xl md:text-9xl font-bold text-gradient mb-4 animate-pulse">
              404
            </h1>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </div>
          
          {/* Error message */}
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Page Not Found
            </h2>
            <p className="text-muted-foreground text-lg mb-2">
              Sorry, we couldn't find the page you're looking for.
            </p>
            <p className="text-muted-foreground text-sm">
              The page <code className="bg-muted px-2 py-1 rounded text-primary font-mono">
                {location.pathname}
              </code> doesn't exist or has been moved.
            </p>
          </div>
          
          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/">
              <Button variant="pink" size="lg" className="font-semibold">
                <ArrowLeft className="mr-2 h-5 w-5" />
                Back to Home
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="outline" size="lg">
                <Search className="mr-2 h-5 w-5" />
                Browse Services
              </Button>
            </Link>
          </div>
          
          {/* Quick suggestions */}
          <div className="max-w-md mx-auto">
            <h3 className="text-lg font-semibold text-foreground mb-6">
              Quick Links
            </h3>
            <div className="grid gap-3">
              {suggestions.map((suggestion) => {
                const IconComponent = suggestion.icon;
                return (
                  <Link key={suggestion.to} to={suggestion.to}>
                    <Card className="hover:shadow-hover transition-all duration-300 group cursor-pointer">
                      <CardContent className="flex items-center p-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mr-3 group-hover:bg-primary/20 transition-colors">
                          <IconComponent className="h-5 w-5 text-primary" />
                        </div>
                        <div className="text-left">
                          <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                            {suggestion.label}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {suggestion.description}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default NotFound;
