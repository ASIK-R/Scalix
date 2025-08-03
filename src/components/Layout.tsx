import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import ThemeToggle from "./ThemeToggle";
import BottomNavigation from "./BottomNavigation";
import { ThemeProvider } from "next-themes";
import { useState, useEffect } from "react";

const Layout = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-x-hidden">
        {/* Header with enhanced responsive navigation */}
        <Header />
        
        {/* Floating Theme Toggle - intelligently positioned */}
        <div className={`fixed z-40 transition-all duration-300 ${
          isMobile 
            ? 'bottom-20 right-4' 
            : 'bottom-6 right-6'
        }`}>
          <div className="bg-background/90 backdrop-blur-md border border-border/60 rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <ThemeToggle />
          </div>
        </div>
        
        {/* Main Content Area with enhanced responsive spacing */}
        <main className="flex-1 w-full relative">
          {/* Mobile bottom padding for bottom navigation */}
          <div className={`w-full ${
            isMobile ? 'pb-20' : 'pb-0'
          }`}>
            <Outlet />
          </div>
        </main>
        
        {/* Footer - responsive visibility */}
        <div className="hidden md:block">
          <Footer />
        </div>
        
        {/* Enhanced Bottom Navigation - mobile only with better UX */}
        <BottomNavigation />
      </div>
    </ThemeProvider>
  );
};

export default Layout;
