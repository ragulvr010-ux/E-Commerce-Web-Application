import React from 'react';

export default function Categories({ categories = [] }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold mb-4">Categories</h2>
      <div className="flex gap-3 flex-wrap">
        {categories.length === 0 ? (
          <div className="text-gray-600">No categories</div>
        ) : (
          categories.map((c) => (
            <a key={c} href={`/?category=${encodeURIComponent(c)}`} className="px-4 py-2 bg-white rounded shadow">{c}</a>
          ))
        )}
      </div>
    </div>
  );
}
