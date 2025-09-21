import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to MegaDeals</h1>
      <p className="mb-6">Grab the best deals and discounts on your favorite products!</p>

      {/* Small Banner Image */}
      <img
        src="/img.jpeg"
        alt="Mega Deals Banner"
        className="mx-auto rounded-lg shadow-lg w-64 h-40 object-cover"
      />
    </div>
  );
};

export default HomePage;
