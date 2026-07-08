import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ full_name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://127.0.0.1:8000/api/auth/register', form);
      navigate('/login');
    } catch (err) {
      setError('Unable to create account. Please try again.');
    }
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-6xl items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid w-full gap-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4 rounded-2xl bg-blue-600 p-8 text-white">
          <h2 className="text-3xl font-semibold">Join QueueSense</h2>
          <p className="text-blue-100">Create a profile to save favorite shops and get queue insights.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <h3 className="text-2xl font-semibold text-slate-900">Create account</h3>
          {error && <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">{error}</div>}
          <input className="w-full rounded-2xl border border-slate-300 px-4 py-3" placeholder="Full name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
          <input className="w-full rounded-2xl border border-slate-300 px-4 py-3" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="w-full rounded-2xl border border-slate-300 px-4 py-3" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <input className="w-full rounded-2xl border border-slate-300 px-4 py-3" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <button className="w-full rounded-2xl bg-slate-900 px-4 py-3 font-medium text-white">Register</button>
          <p className="text-sm text-slate-500">Already have an account? <Link to="/login" className="text-blue-600">Login</Link></p>
        </form>
      </div>
    </div>
  );
}

export default RegisterPage;
