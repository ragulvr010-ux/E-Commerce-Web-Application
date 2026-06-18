import React, { useEffect, useState } from 'react';
import { fetchProducts, deleteProduct } from '../services/productService';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const load = () => {
    setLoading(true);
    fetchProducts({ limit: 100 }).then((res) => setProducts(res.data.items)).catch((err) => toast.error('Failed to load')).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete product?')) return;
    try {
      await deleteProduct(id);
      toast.success('Deleted');
      load();
    } catch (err) { toast.error('Delete failed'); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Manage Products</h1>
        <div>
          <Link to="/admin/products/new" className="bg-green-600 text-white px-3 py-1 rounded mr-2">Add Product</Link>
          <button onClick={() => load()} className="bg-gray-200 px-3 py-1 rounded">Refresh</button>
        </div>
      </div>
      {loading ? <div>Loading...</div> : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {products.map((p) => (
            <div key={p._id} className="bg-white p-3 rounded shadow">
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-sm text-gray-600">${p.price}</p>
              <p className="text-sm">Stock: {p.stock}</p>
              <div className="mt-2 flex gap-2">
                <button onClick={() => navigate(`/admin/products/${p._id}/edit`)} className="bg-blue-600 text-white px-2 py-1 rounded">Edit</button>
                <button onClick={() => handleDelete(p._id)} className="bg-red-600 text-white px-2 py-1 rounded">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
