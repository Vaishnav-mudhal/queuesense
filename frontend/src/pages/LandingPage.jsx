import { ArrowRight, Clock3, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
  { label: 'Shops tracked', value: '120+' },
  { label: 'Average accuracy', value: '94%' },
  { label: 'Happy users', value: '4.8/5' },
];

function LandingPage() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
            <Sparkles size={16} /> Live queue insights for local businesses
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Predict wait times before you walk in.
          </h1>
          <p className="max-w-2xl text-lg text-slate-600">
            QueueSense helps customers plan better and empowers shop owners to keep service smooth with live queue predictions.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/shops" className="rounded-full bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700">Explore shops</Link>
            <Link to="/register" className="rounded-full border border-slate-300 px-6 py-3 font-medium text-slate-700 transition hover:bg-slate-100">Create account</Link>
          </div>
          <div className="flex flex-wrap gap-6 pt-4 text-sm text-slate-500">
            {stats.map((item) => (
              <div key={item.label}>
                <div className="text-2xl font-semibold text-slate-900">{item.value}</div>
                <div>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="rounded-2xl bg-slate-900 p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Live now</p>
                <h2 className="text-2xl font-semibold">Bluebird Cafe</h2>
              </div>
              <div className="rounded-full bg-emerald-500/20 px-3 py-1 text-sm text-emerald-300">Open</div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/10 p-4">
                <div className="flex items-center gap-2 text-sm text-slate-300"><Users size={16} /> Queue length</div>
                <div className="mt-2 text-3xl font-semibold">6 people</div>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <div className="flex items-center gap-2 text-sm text-slate-300"><Clock3 size={16} /> Est. wait</div>
                <div className="mt-2 text-3xl font-semibold">14 min</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: 'Smart predictions',
            description: 'A weighted heuristic model considers queue size, staff capacity, and historical behavior.',
            icon: Sparkles,
          },
          {
            title: 'Trusted by owners',
            description: 'Shop owners can update queue state in minutes and monitor customer satisfaction trends.',
            icon: ShieldCheck,
          },
          {
            title: 'Better planning',
            description: 'Guests can browse by city, area, crowd level, and expected wait time before visiting.',
            icon: Clock3,
          },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <item.icon className="text-blue-600" size={24} />
            <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default LandingPage;
