import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ShoppingCart, ShieldCheck, LogOut, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-indigo-400">
          <ShoppingBag className="w-6 h-6" />
          <span>ShopSphere</span>
        </Link>

        <div className="flex items-center gap-5 text-sm font-medium">
          <Link to="/" className="hover:text-indigo-300 transition">Catalog</Link>

          <Link to="/cart" className="relative flex items-center gap-1 hover:text-indigo-300 transition">
            <ShoppingCart className="w-5 h-5" />
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="ml-1 bg-indigo-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </Link>

          {user ? (
            <>
              <Link to="/orders" className="flex items-center gap-1 hover:text-indigo-300 transition">
                <Package className="w-4 h-4" />
                <span>My Orders</span>
              </Link>

              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  className="flex items-center gap-1 bg-amber-500/20 text-amber-300 border border-amber-500/40 px-3 py-1 rounded-lg hover:bg-amber-500/30 transition"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Admin Panel</span>
                </Link>
              )}

              <div className="flex items-center gap-3 pl-3 border-l border-slate-700">
                <span className="text-slate-300 hidden sm:inline">Hi, {user.name.split(' ')[0]}</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 text-rose-400 hover:text-rose-300 transition"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="hover:text-indigo-300 transition">Login</Link>
              <Link
                to="/register"
                className="bg-indigo-600 hover:bg-indigo-500 px-4 py-1.5 rounded-lg font-semibold transition"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
