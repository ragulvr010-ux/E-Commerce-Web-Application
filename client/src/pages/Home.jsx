import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import Footer from '../components/Footer';
import SkeletonCard from '../components/SkeletonCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchProducts({ limit: 6 }).then((res) => {
      setProducts(res.data.items || []);
    }).catch((err) => {
      setError(err.response?.data?.message || err.message || 'Failed to load products');
    }).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Hero />
      <div className="container mx-auto">
        <Categories categories={[ 'clothing', 'electronics', 'home' ]} />

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Featured Products</h2>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          ) : error ? (
            <div className="text-red-600">{error}</div>
          ) : products.length === 0 ? (
            <div className="text-gray-600">No Products Available</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {products.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </section>
      </div>
      <Footer />
    </div>
  );
}
