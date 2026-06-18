import React from 'react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, updateItem, removeItem, total } = useCart();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>
      {cart.length === 0 ? <div className="text-gray-600">Your cart is empty.</div> : (
        <div className="space-y-2">
          {cart.map((item) => (
            <div key={item.productId} className="bg-white p-3 rounded flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 bg-gray-100 flex items-center justify-center">{item.product.imageUrl ? <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover" /> : 'No Img'}</div>
                <div>
                  <div className="font-semibold">{item.product.name}</div>
                  <div className="text-sm text-gray-600">${item.product.price}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input type="number" className="w-20 p-1 border" value={item.quantity} onChange={(e) => updateItem(item.productId, Math.max(1, Number(e.target.value)))} />
                <button onClick={() => removeItem(item.productId)} className="text-red-600">Remove</button>
              </div>
            </div>
          ))}
          <div className="text-right font-bold">Total: ${total.toFixed(2)}</div>
        </div>
      )}
    </div>
  );
}
