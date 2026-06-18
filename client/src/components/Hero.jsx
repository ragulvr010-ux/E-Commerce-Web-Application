import React from 'react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-indigo-600 to-indigo-400 text-white rounded-lg p-8 mb-8">
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-6">
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-2">Welcome to E-Shop</h1>
          <p className="mb-4 text-lg">Discover top products, great deals and fast delivery. Shop like a pro with our modern storefront.</p>
          <div className="flex gap-3">
            <a href="/products" className="bg-white text-indigo-600 px-4 py-2 rounded font-semibold">Shop Now</a>
            <a href="/admin" className="border border-white px-4 py-2 rounded">Admin</a>
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <div className="h-56 bg-white/20 rounded flex items-center justify-center">Hero Image</div>
        </div>
      </div>
    </section>
  );
}
