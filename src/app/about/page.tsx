'use client';
import React from 'react';

const AboutPage = () => {
  return (
    <div className="text-center py-10">
      <img
        src="/about.jpg"
        alt="About Online Shopping Market"
        className="w-mid h-100 object-cover mb-6"
      />
      <h1 className="text-4xl font-bold text-gray-800">Who We Are</h1>
      <p className="text-gray-600 mt-4 max-w-2xl mx-auto px-4">
        At Online Shopping Market, our mission is to simplify your shopping experience. 
        We are a dedicated team of professionals committed to bringing you the latest products at unbeatable prices. 
        Since our launch, we’ve been focused on customer satisfaction, fast delivery, and secure transactions. 
        Our vision is to become the most reliable e-commerce platform in the region.
      </p>
    </div>
  );
};

export default AboutPage;
