import React from 'react';

const ServicesTest = () => {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">Services Page Test</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="border rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Service 1</h3>
            <p className="text-gray-600 mb-4">This is a test service description.</p>
            <div className="text-lg font-bold text-primary">৳250</div>
          </div>
          
          <div className="border rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Service 2</h3>
            <p className="text-gray-600 mb-4">This is another test service description.</p>
            <div className="text-lg font-bold text-primary">৳350</div>
          </div>
          
          <div className="border rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Service 3</h3>
            <p className="text-gray-600 mb-4">This is a third test service description.</p>
            <div className="text-lg font-bold text-primary">৳500</div>
          </div>
        </div>
        
        <div className="text-center mt-8">
          <p className="text-lg text-muted-foreground">
            If you can see this, the basic routing is working!
          </p>
        </div>
      </div>
    </div>
  );
};

export default ServicesTest;
