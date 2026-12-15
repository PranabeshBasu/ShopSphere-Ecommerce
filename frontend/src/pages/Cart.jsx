import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../api';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart, totalPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [shipping, setShipping] = useState({
    fullName: user?.name || '',
    address: '',
    city: '',
    postalCode: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    setSubmitting(true);
    setError('');
    try {
      const items = cart.map((item) => ({
        product: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      }));
      await API.post('/orders', {
        items,
        shippingAddress: shipping,
        totalAmount: Number(totalPrice.toFixed(2))
      });
      clearCart();
      navigate('/orders');
    } catch (err) {
      setError(err.response?.data?.message || 'Checkout failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Your cart is empty</h2>
        <p className="text-slate-500 mb-6">Add items from the catalog to start your order.</p>
        <Link to="/" className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-indigo-700">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-4">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Shopping Cart</h1>
        {cart.map((item) => (
          <div key={item._id} className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center gap-4">
            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl" />
            <div className="flex-1">
              <h3 className="font-bold text-slate-900">{item.name}</h3>
              <p className="text-indigo-600 font-semibold">${item.price.toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item._id, item.quantity - 1)}
                className="w-8 h-8 rounded-lg bg-slate-100 font-bold hover:bg-slate-200"
              >
                -
              </button>
              <span className="w-8 text-center font-semibold">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item._id, item.quantity + 1)}
                className="w-8 h-8 rounded-lg bg-slate-100 font-bold hover:bg-slate-200"
              >
                +
              </button>
            </div>
            <button onClick={() => removeFromCart(item._id)} className="text-rose-500 hover:text-rose-700 p-2">
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 h-fit shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Order Summary & Checkout</h2>
        <div className="flex justify-between text-lg font-extrabold text-slate-900 pb-4 mb-4 border-b">
          <span>Total</span>
          <span className="text-indigo-600">${totalPrice.toFixed(2)}</span>
        </div>

        {error && <div className="bg-rose-50 text-rose-600 text-sm p-3 rounded-lg mb-4">{error}</div>}

        <form onSubmit={handleCheckout} className="space-y-3">
          <input
            required
            type="text"
            placeholder="Full Name"
            value={shipping.fullName}
            onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })}
            className="w-full px-3.5 py-2 border rounded-xl text-sm"
          />
          <input
            required
            type="text"
            placeholder="Street Address"
            value={shipping.address}
            onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
            className="w-full px-3.5 py-2 border rounded-xl text-sm"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              required
              type="text"
              placeholder="City"
              value={shipping.city}
              onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
              className="w-full px-3.5 py-2 border rounded-xl text-sm"
            />
            <input
              required
              type="text"
              placeholder="Postal Code"
              value={shipping.postalCode}
              onChange={(e) => setShipping({ ...shipping, postalCode: e.target.value })}
              className="w-full px-3.5 py-2 border rounded-xl text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition"
          >
            <span>{user ? (submitting ? 'Placing Order...' : 'Place Order') : 'Login to Checkout'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
