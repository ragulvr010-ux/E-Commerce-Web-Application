import React, { useEffect, useState } from 'react';
import API from '../services/api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  useEffect(() => { API.get('/orders/my').then((r) => setOrders(r.data)).catch(console.error); }, []);
  return (
    <div>
      <h1 className="text-2xl font-bold">My Orders</h1>
      <ul className="mt-4 space-y-2">
        {orders.map((o) => (
          <li key={o._id} className="bg-white p-3 rounded">Order #{o._id} - ${o.totalAmount}</li>
        ))}
      </ul>
    </div>
  );
}
