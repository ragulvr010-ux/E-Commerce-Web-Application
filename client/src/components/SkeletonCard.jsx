import React from 'react';

export default function SkeletonCard() {
  return (
    <div className="bg-white p-4 rounded shadow animate-pulse">
      <div className="h-48 bg-gray-200 mb-3" />
      <div className="h-4 bg-gray-200 mb-2 w-3/4" />
      <div className="h-3 bg-gray-200 mb-2 w-1/2" />
      <div className="h-8 bg-gray-200 mt-3" />
    </div>
  );
}
