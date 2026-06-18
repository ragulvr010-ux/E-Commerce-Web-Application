import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { fetchProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import SkeletonCard from '../components/SkeletonCard';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [pages, setPages] = useState(1);
  const [sort, setSort] = useState('');
  const [category, setCategory] = useState('');

  const load = (p = 1) => {
    setLoading(true);
    fetchProducts({ page: p, limit: 12, search, category, sort }).then((res) => {
      setProducts(res.data.items || []);
      setPages(res.data.pages || 1);
    }).catch(console.error).finally(() => setLoading(false));
  };

  // read `q` from URL so header search can navigate here
  const location = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q') || '';
    setSearch(q);
  }, [location.search]);

  useEffect(() => { load(page); }, [page, search, sort, category]);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Products</h1>
        <div className="flex gap-2">
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="p-2 border">
            <option value="">Sort</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="p-2 border">
            <option value="">All Categories</option>
            <option value="clothing">Clothing</option>
            <option value="electronics">Electronics</option>
          </select>
        </div>
      </div>

      <SearchBar value={search} onChange={setSearch} onSubmit={() => load(1)} />

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            {products.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
          <Pagination page={page} pages={pages} onChange={(p) => setPage(p)} />
        </>
      )}
    </div>
  );
}
