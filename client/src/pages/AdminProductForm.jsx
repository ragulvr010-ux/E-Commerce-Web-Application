import React, { useEffect, useState } from 'react';
import { createProduct, fetchProduct, updateProduct } from '../services/productService';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function AdminProductForm() {
  const { id } = useParams();
  const edit = Boolean(id);
  const [form, setForm] = useState({ name: '', description: '', price: '', category: '', stock: 0, imageUrl: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (edit) {
      setLoading(true);
      fetchProduct(id).then((res) => setForm({ ...res.data, price: res.data.price })).catch(() => toast.error('Load failed')).finally(() => setLoading(false));
    }
  }, [id]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (edit) await updateProduct(id, form);
      else await createProduct(form);
      toast.success('Saved');
      navigate('/admin/products');
    } catch (err) {
      toast.error('Save failed');
    }
  };

  return (
    <div className="max-w-2xl bg-white p-4 rounded">
      <h2 className="text-xl font-bold mb-2">{edit ? 'Edit' : 'Add'} Product</h2>
      {loading ? <div>Loading...</div> : (
        <form onSubmit={submit} className="space-y-2">
          <input name="name" value={form.name} onChange={onChange} placeholder="Name" className="w-full p-2 border" />
          <textarea name="description" value={form.description} onChange={onChange} placeholder="Description" className="w-full p-2 border" />
          <input name="price" value={form.price} onChange={onChange} placeholder="Price" className="w-full p-2 border" />
          <input name="category" value={form.category} onChange={onChange} placeholder="Category" className="w-full p-2 border" />
          <input name="stock" value={form.stock} onChange={onChange} placeholder="Stock" className="w-full p-2 border" />
          <input name="imageUrl" value={form.imageUrl} onChange={onChange} placeholder="Image URL" className="w-full p-2 border" />
          <div className="flex gap-2">
            <button className="bg-indigo-600 text-white px-4 py-2 rounded">Save</button>
            <button type="button" onClick={() => navigate('/admin/products')} className="px-4 py-2 border rounded">Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}
