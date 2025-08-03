import React from 'react';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface LogoutButtonProps {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  className?: string;
  showIcon?: boolean;
  children?: React.ReactNode;
  redirectTo?: string;
  onLogoutSuccess?: () => void;
}

const LogoutButton: React.FC<LogoutButtonProps> = ({
  variant = 'outline',
  size = 'default',
  className,
  showIcon = true,
  children,
  redirectTo = '/',
  onLogoutSuccess,
}) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate(redirectTo);
      toast.success('Logged out successfully!');
      onLogoutSuccess?.();
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Failed to log out');
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleLogout}
      className={cn(
        'flex items-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50',
        variant === 'outline' && 'border-red-200',
        className
      )}
    >
      {showIcon && <LogOut className="w-4 h-4" />}
      {children || 'Logout'}
    </Button>
  );
};

export default LogoutButton;
