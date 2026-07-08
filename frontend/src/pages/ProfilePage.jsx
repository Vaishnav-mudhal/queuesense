import { useState } from 'react';

function ProfilePage() {
  const [form, setForm] = useState({ full_name: 'Ava Smith', phone: '+1 555 0101' });
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold text-slate-900">Profile</h1>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <input className="rounded-2xl border border-slate-300 px-4 py-3" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
          <input className="rounded-2xl border border-slate-300 px-4 py-3" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
        <button className="mt-6 rounded-2xl bg-blue-600 px-4 py-3 font-medium text-white">Save changes</button>
      </div>
    </div>
  );
}

export default ProfilePage;
