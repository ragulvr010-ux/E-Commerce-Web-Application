import React from 'react';

export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  const items = [];
  for (let i = 1; i <= pages; i++) items.push(i);
  return (
    <div className="flex gap-2 mt-4">
      {items.map((p) => (
        <button key={p} onClick={() => onChange(p)} className={`px-3 py-1 rounded ${p === page ? 'bg-indigo-600 text-white' : 'bg-white border'}`}>{p}</button>
      ))}
    </div>
  );
}
