import React, { useEffect, useRef, useState } from 'react';
import { searchProducts } from '../services/productService';
import { useCart } from '../context/CartContext';

export default function SearchBar({ value, onChange, onSubmit }) {
  const [query, setQuery] = useState(value || '');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const ref = useRef();
  const { addItem } = useCart();

  useEffect(() => setQuery(value || ''), [value]);
  // filters state
  const [selectedCategory, setSelectedCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('');

  // Debounced search
  useEffect(() => {
    if (!query) {
      setResults([]);
      setOpen(false);
      return;
    }
    setLoading(true);
    const t = setTimeout(() => {
      searchProducts({ q: query, limit: 8, category: selectedCategory, minPrice: minPrice || undefined, maxPrice: maxPrice || undefined, sort: sortBy }).then((res) => {
        setResults(res.data.items || []);
        setOpen(true);
      }).catch(() => {
        setResults([]);
        setOpen(true);
      }).finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(t);
  }, [query, selectedCategory, minPrice, maxPrice, sortBy]);

  // close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  const handleChange = (v) => {
    setQuery(v);
    onChange && onChange(v);
  };

  

  return (
    <div className="relative" ref={ref}>
      <form onSubmit={(e) => { e.preventDefault(); onSubmit && onSubmit(); }} className="flex gap-2">
        <input value={query} onChange={(e) => handleChange(e.target.value)} onFocus={() => query && setOpen(true)} placeholder="Search products..." className="p-2 border flex-1" />
        <button className="bg-indigo-600 text-white px-4 py-2 rounded">Search</button>
      </form>

      {open && (
        <div className="absolute left-0 right-0 mt-2 bg-white border rounded shadow-lg p-4 z-50">
          <div className="mb-3 flex gap-2 items-center">
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="p-1 border text-sm">
              <option value="">All Categories</option>
              <option value="clothing">Clothing</option>
              <option value="electronics">Electronics</option>
              <option value="home">Home</option>
            </select>
            <input value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="Min" className="p-1 border w-20 text-sm" />
            <input value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Max" className="p-1 border w-20 text-sm" />
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="p-1 border text-sm">
              <option value="">Sort</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
            <div className="ml-auto text-sm text-gray-500">{loading ? 'Searching...' : `${results.length} results`}</div>
          </div>
          {loading ? (
            <div className="flex justify-center py-6"><svg className="w-6 h-6 animate-spin text-gray-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg></div>
          ) : results.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-lg font-semibold">No products found</div>
              <div className="text-sm text-gray-600">Try different keywords or check categories.</div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {results.map((p) => (
                <div key={p._id} className="bg-transparent">
                  <div className="bg-white p-2 rounded shadow-sm flex flex-col h-full">
                    <div className="h-28 bg-gray-100 mb-2 flex items-center justify-center overflow-hidden">
                      {p.imageUrl ? (
                        <img src={p.imageUrl} alt={p.name} className="object-cover w-full h-full" />
                      ) : (
                        <div className="text-gray-400">No Image</div>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm truncate" dangerouslySetInnerHTML={{ __html: highlight(p.name, query) }} />
                      <div className="text-sm text-gray-600">${Number(p.price).toFixed(2)}</div>
                      <div className="text-xs text-gray-500">{p.rating ? `${p.rating.toFixed(1)} · ${p.ratingsCount || 0} reviews` : 'No ratings'}</div>
                      <div className="text-xs mt-1">{p.stock > 0 ? <span className="text-green-600">In stock</span> : <span className="text-red-600">Out of stock</span>}</div>
                    </div>
                    <div className="mt-2">
                      <button onClick={() => addItem({ productId: p._id, product: p, quantity: 1 })} disabled={p.stock <= 0} className="w-full bg-indigo-600 text-white px-2 py-1 rounded disabled:opacity-50">Add to Cart</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function escapeRegex(text = '') {
  return text.replace(/[-\\/\^$*+?.()|[\]{}]/g, '\\$&');
}

function highlight(text = '', q = '') {
  if (!q) return escapeHtml(text);
  const re = new RegExp(`(${escapeRegex(q)})`, 'ig');
  return escapeHtml(text).replace(re, '<mark class="bg-yellow-200">$1</mark>');
}

function escapeHtml(unsafe) {
  return unsafe.replace(/[&<>\"]/g, function (m) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]); });
}
