import { useEffect, useState } from 'react';

function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites([
      { id: 1, shop_name: 'Bluebird Cafe', address: 'Downtown' },
      { id: 2, shop_name: 'Northview Clinic', address: 'North Avenue' },
    ]);
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold text-slate-900">Favorite shops</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {favorites.map((shop) => (
          <div key={shop.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900">{shop.shop_name}</h3>
            <p className="mt-2 text-slate-600">{shop.address}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FavoritesPage;
