import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Price({ value }) {
  return <span className="font-bold">${Number(value).toFixed(2)}</span>;
}

export default function ProductCard({ product, highlight = '' }) {
  const { addItem } = useCart();

  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-lg transition-shadow flex flex-col">
      <Link to={`/products/${product._id}`} className="block">
        <div className="h-48 bg-gray-100 mb-3 flex items-center justify-center overflow-hidden">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} className="object-cover w-full h-full" />
          ) : (
            <div className="text-gray-400">No Image</div>
          )}
        </div>
      </Link>
      <div className="flex-1">
        <h3 className="font-semibold text-lg truncate" dangerouslySetInnerHTML={{ __html: highlightText(product.name, highlight) }} />
        <p className="text-sm text-gray-600 mt-1 line-clamp-2">{product.description || 'No description available'}</p>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div>
          <Price value={product.price} />
          <div className="text-xs text-gray-500">{product.rating ? `${product.rating.toFixed(1)} · ${product.ratingsCount || 0} reviews` : 'No ratings'}</div>
        </div>
        <div className="text-sm">
          {product.stock > 0 ? <span className="text-green-600">In stock</span> : <span className="text-red-600">Out of stock</span>}
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <button onClick={() => addItem({ productId: product._id, product, quantity: 1 })} disabled={product.stock <= 0} className="flex-1 bg-indigo-600 text-white px-3 py-2 rounded disabled:opacity-50">
          Add to Cart
        </button>
        <Link to={`/products/${product._id}`} className="px-3 py-2 border rounded self-center">View</Link>
      </div>
    </div>
  );
}

function escapeRegex(text = '') {
  return text.replace(/[-\\/\^$*+?.()|[\]{}]/g, '\\$&');
}

function escapeHtml(unsafe) {
  return String(unsafe).replace(/[&<>\"]/g, function (m) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]); });
}

function highlightText(text = '', q = '') {
  if (!q) return escapeHtml(text);
  const re = new RegExp(`(${escapeRegex(q)})`, 'ig');
  return escapeHtml(text).replace(re, '<mark class="bg-yellow-200">$1</mark>');
}
