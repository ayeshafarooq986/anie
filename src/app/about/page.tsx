import React from 'react';

const AboutPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">About MegaDeals</h1>
      <p className="mb-4">
        MegaDeals is your ultimate shopping destination where you can find amazing discounts, 
        exclusive offers, and unbeatable prices on top products.
      </p>

      {/* Small Image */}
      <img
        src="/imag.jpeg"
        alt="Shopping Deals"
        className="mx-auto rounded-lg shadow-md w-40 h-40 object-cover"
      />
    </div>
  );
};

export default AboutPage;
