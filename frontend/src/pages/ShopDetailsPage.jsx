import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function ShopDetailsPage() {
  const { id } = useParams();
  const [shop, setShop] = useState(null);

  useEffect(() => {
    const fetchShop = async () => {
      const res = await axios.get(`http://127.0.0.1:8000/api/shops/${id}`);
      setShop(res.data);
    };
    fetchShop();
  }, [id]);

  if (!shop) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">{shop.shop_name}</h1>
            <p className="mt-2 text-slate-600">{shop.address}</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm text-emerald-600">{shop.current_status}</span>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-sm text-slate-500">Average service time</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">{shop.average_service_time} min</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-sm text-slate-500">Capacity</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">{shop.max_capacity}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-sm text-slate-500">Hours</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">{shop.opening_time} - {shop.closing_time}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShopDetailsPage;
