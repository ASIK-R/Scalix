import React, { useState } from 'react';
import { createAdminUser } from '@/utils/createAdmin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';

const AdminSetup: React.FC = () => {
  const [formData, setFormData] = useState({
    email: 'admin@scalix.com',
    password: 'admin123456',
    displayName: 'Admin User'
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCreateAdmin = async () => {
    setLoading(true);
    setResult(null);
    
    try {
      const result = await createAdminUser(
        formData.email,
        formData.password,
        formData.displayName
      );
      
      setResult(result);
      
      if (result.success) {
        setTimeout(() => {
          navigate('/admin');
        }, 3000);
      }
    } catch (error) {
      setResult({ success: false, error });
    } finally {
      setLoading(false);
    }
  };

  const handleDevBypass = () => {
    localStorage.setItem('testAdminBypass', 'true');
    alert('Development admin bypass enabled! Refresh the page and go to /admin');
    navigate('/admin');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Admin Setup</CardTitle>
          <p className="text-sm text-gray-600 text-center">
            Create your first admin user to access the admin dashboard
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="admin@example.com"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <Input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Enter password (min 6 chars)"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Display Name</label>
            <Input
              type="text"
              name="displayName"
              value={formData.displayName}
              onChange={handleInputChange}
              placeholder="Admin User"
            />
          </div>
          
          <Button 
            onClick={handleCreateAdmin} 
            disabled={loading}
            className="w-full"
          >
            {loading ? 'Creating Admin...' : 'Create Admin User'}
          </Button>
          
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-2">Or for development:</p>
            <Button 
              variant="outline" 
              onClick={handleDevBypass}
              className="w-full"
            >
              Enable Dev Admin Bypass
            </Button>
          </div>
          
          {result && (
            <div className={`p-3 rounded ${result.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {result.success ? (
                <div>
                  <p className="font-medium">✅ Admin user created successfully!</p>
                  <p className="text-sm">Email: {formData.email}</p>
                  <p className="text-sm">Redirecting to admin dashboard...</p>
                </div>
              ) : (
                <div>
                  <p className="font-medium">❌ Error creating admin user</p>
                  <p className="text-sm">{result.error?.message || 'Unknown error'}</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminSetup;
