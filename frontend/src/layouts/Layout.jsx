import { Link, useLocation } from 'react-router-dom';
import { Bell, Compass, Heart, LayoutDashboard, LogIn, LogOut, Menu, Search, UserCircle } from 'lucide-react';
import { useState } from 'react';

function Layout({ children }) {
  const location = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const token = localStorage.getItem('token');

  const navItems = [
    { to: '/', label: 'Home', icon: Compass },
    { to: '/shops', label: 'Shops', icon: Search },
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/favorites', label: 'Favorites', icon: Heart },
    { to: '/notifications', label: 'Alerts', icon: Bell },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-xl font-semibold text-slate-900">
            <div className="rounded-xl bg-blue-600 p-2 text-white">Q</div>
            QueueSense
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} className={`flex items-center gap-2 text-sm font-medium ${location.pathname === to ? 'text-blue-600' : 'text-slate-600'}`}>
                <Icon size={16} /> {label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            {token ? (
              <button onClick={handleLogout} className="hidden items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 md:flex">
                <LogOut size={16} /> Logout
              </button>
            ) : (
              <Link to="/login" className="hidden items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white md:flex">
                <LogIn size={16} /> Login
              </Link>
            )}
            <button onClick={() => setMobileNavOpen(!mobileNavOpen)} className="rounded-full border border-slate-200 p-2 md:hidden">
              <Menu size={18} />
            </button>
          </div>
        </div>
        {mobileNavOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
            {navItems.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} className="flex items-center gap-2 py-2 text-sm font-medium text-slate-700" onClick={() => setMobileNavOpen(false)}>
                <Icon size={16} /> {label}
              </Link>
            ))}
          </div>
        )}
      </header>
      <main>{children}</main>
      <footer className="border-t border-slate-200 bg-white/70 px-4 py-8 text-center text-sm text-slate-600">
        QueueSense © 2026 · Live wait predictions for local businesses
      </footer>
    </div>
  );
}

export default Layout;
