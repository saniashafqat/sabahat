'use client';
import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center py-10">
      <img
        src="/home.jpg"
        alt="Online Shopping Banner"
        className="w-mid h-100 object-cover mb-6"
      />
      <h1 className="text-4xl font-bold text-gray-800">Your Ultimate Shopping Destination</h1>
      <p className="text-gray-600 mt-4 max-w-2xl mx-auto px-4">
        From electronics to fashion, Online Shopping Market brings everything under one roof. 
        Enjoy seamless shopping with amazing deals, fast shipping, and top-rated products. 
        Start browsing today and experience the convenience of modern retail.
      </p>
    </div>
  );
};

export default HomePage;
