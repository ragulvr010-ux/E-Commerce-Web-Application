import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProduct } from '../services/productService';
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    setLoading(true);
    fetchProduct(id).then((res) => setProduct(res.data)).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!product) return <div>Product not found</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-white p-4">
        {product.imageUrl ? <img src={product.imageUrl} alt={product.name} className="w-full h-96 object-cover" /> : <div className="h-96 bg-gray-100 flex items-center justify-center">No Image</div>}
      </div>
      <div>
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="text-xl text-indigo-600">${product.price}</p>
        <p className="mt-4">{product.description}</p>
        <div className="mt-4">
          <button onClick={() => addItem({ productId: product._id, product, quantity: 1 })} disabled={product.stock <= 0} className="bg-indigo-600 text-white px-4 py-2 rounded">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
