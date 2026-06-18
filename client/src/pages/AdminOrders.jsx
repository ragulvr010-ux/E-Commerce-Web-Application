import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { toast } from 'react-toastify';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const load = () => {
    API.get('/orders').then((res) => setOrders(res.data)).catch(() => toast.error('Failed to load orders'));
  };

  useEffect(() => { load(); }, []);

  const updateStatus = (id, status) => {
    API.put(`/orders/${id}/status`, { status }).then(() => { toast.success('Updated'); load(); }).catch(() => toast.error('Update failed'));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">All Orders</h1>
      <div className="mt-4 space-y-3">
        {orders.map((o) => (
          <div key={o._id} className="bg-white p-3 rounded">
            <div className="flex justify-between">
              <div>#{o._id} - ${o.totalAmount}</div>
              <div>{o.status}</div>
            </div>
            <div className="mt-2 flex gap-2">
              <button onClick={() => updateStatus(o._id, 'processing')} className="px-2 py-1 bg-yellow-400 rounded">Processing</button>
              <button onClick={() => updateStatus(o._id, 'shipped')} className="px-2 py-1 bg-blue-400 rounded">Shipped</button>
              <button onClick={() => updateStatus(o._id, 'delivered')} className="px-2 py-1 bg-green-400 rounded">Delivered</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
