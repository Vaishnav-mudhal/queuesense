import { useEffect, useState } from 'react';
import axios from 'axios';

const cards = [
  { label: 'Total shops', key: 'total_shops' },
  { label: 'Total users', key: 'total_users' },
  { label: 'Open shops', key: 'open_shops' },
  { label: 'Average wait', key: 'average_waiting_time' },
];

function DashboardPage() {
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get('http://127.0.0.1:8000/api/dashboard');
      setData(res.data);
    };
    fetchData();
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-slate-900">Dashboard</h1>
        <p className="mt-2 text-slate-600">A compact analytics overview for owners and admins.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.key} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">{card.label}</p>
            <p className="mt-3 text-3xl font-semibold text-slate-900">{data[card.key] ?? 0}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Insights</h2>
        <p className="mt-2 text-sm text-slate-600">QueueSense uses historical queue updates, current load, and service capacity to estimate wait times.</p>
      </div>
    </div>
  );
}

export default DashboardPage;
