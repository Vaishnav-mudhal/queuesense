import { useEffect, useState } from 'react';

function NotificationsPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems([
      { id: 1, title: 'Queue update ready', message: 'Bluebird Cafe has a new live status update.' },
      { id: 2, title: 'Prediction feedback', message: 'Share how accurate the latest wait estimate was.' },
    ]);
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold text-slate-900">Notifications</h1>
      <div className="mt-8 space-y-4">
        {items.map((item) => (
          <div key={item.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-slate-600">{item.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NotificationsPage;
