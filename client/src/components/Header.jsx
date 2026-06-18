import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchBar from './SearchBar';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { cart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const count = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <header className="bg-white shadow">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">E-Shop</Link>
        <div className="flex-1 mx-4">
          <SearchBar onChange={(q) => { if (q) navigate(`/products?q=${encodeURIComponent(q)}`); else navigate('/products'); }} />
        </div>
        <nav className="space-x-4 flex items-center">
          <Link to="/products">Products</Link>
          <Link to="/cart" className="relative">Cart{count > 0 && <span className="ml-1 text-sm bg-red-500 text-white rounded-full px-2">{count}</span>}</Link>
          {user ? (
            <Link to="/profile">{user.name}</Link>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
