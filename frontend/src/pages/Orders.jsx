import { useEffect, useState } from 'react';
import API from '../api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/orders/my')
      .then((res) => setOrders(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-20 text-slate-500">Loading your orders...</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">My Order History</h1>
      {orders.length === 0 ? (
        <div className="bg-white p-10 rounded-2xl border text-center text-slate-500">
          You haven't placed any orders yet.
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex flex-wrap justify-between items-center gap-2 pb-4 mb-4 border-b border-slate-100">
                <div>
                  <span className="text-xs text-slate-400 uppercase font-semibold">Order ID</span>
                  <p className="font-mono text-sm font-bold text-slate-800">{order._id}</p>
                </div>
                <div>
                  <span className="text-xs text-slate-400 uppercase font-semibold">Date</span>
                  <p className="text-sm text-slate-700">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <span className="text-xs text-slate-400 uppercase font-semibold">Total</span>
                  <p className="text-base font-extrabold text-indigo-600">${order.totalAmount.toFixed(2)}</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {order.status}
                </span>
              </div>
              <div className="space-y-2">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm text-slate-700">
                    <span>{item.name} × {item.quantity}</span>
                    <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
