import React from 'react';

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <p className="mt-4">Manage products, inventory, and orders.</p>
      <div className="mt-4 space-x-2">
        <a href="/admin/products" className="px-3 py-2 bg-indigo-600 text-white rounded">Products</a>
        <a href="/admin/orders" className="px-3 py-2 bg-indigo-600 text-white rounded">Orders</a>
      </div>
    </div>
  );
}
