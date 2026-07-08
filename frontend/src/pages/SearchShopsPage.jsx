import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function SearchShopsPage() {
  const [shops, setShops] = useState([]);
  const [categories, setCategories] = useState([]);
  const [city, setCity] = useState('');
  const [categoryId, setCategoryId] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const [shopsRes, categoriesRes] = await Promise.all([
        axios.get('http://127.0.0.1:8000/api/shops'),
        axios.get('http://127.0.0.1:8000/api/categories'),
      ]);
      setShops(shopsRes.data);
      setCategories(categoriesRes.data);
    };
    fetchData();
  }, []);

  const filtered = shops.filter((shop) => {
    const matchesCity = city ? shop.address.toLowerCase().includes(city.toLowerCase()) : true;
    const matchesCategory = categoryId ? String(shop.category_id) === categoryId : true;
    return matchesCity && matchesCategory;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Discover shops</h1>
            <p className="mt-2 text-slate-600">Search by city, category, and live queue status.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City or area" className="rounded-2xl border border-slate-300 px-4 py-3" />
            <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="rounded-2xl border border-slate-300 px-4 py-3">
              <option value="">All categories</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.category_name}</option>)}
            </select>
          </div>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((shop) => (
          <div key={shop.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-slate-900">{shop.shop_name}</h3>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm text-emerald-600">{shop.current_status}</span>
            </div>
            <p className="mt-3 text-sm text-slate-600">{shop.address}</p>
            <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
              <span>Avg. service {shop.average_service_time} min</span>
              <span>Capacity {shop.max_capacity}</span>
            </div>
            <Link to={`/shops/${shop.id}`} className="mt-6 inline-flex items-center text-sm font-medium text-blue-600">View details →</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchShopsPage;
