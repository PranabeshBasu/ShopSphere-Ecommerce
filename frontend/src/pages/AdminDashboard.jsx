import { useEffect, useState } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import API from '../api';

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Electronics',
    image: '',
    stock: 10
  });

  const loadData = async () => {
    const [prodRes, ordRes] = await Promise.all([API.get('/products'), API.get('/orders')]);
    setProducts(prodRes.data);
    setOrders(ordRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock) };
    if (editingId) {
      await API.put(`/products/${editingId}`, payload);
      setEditingId(null);
    } else {
      await API.post('/products', payload);
    }
    setForm({ name: '', description: '', price: '', category: 'Electronics', image: '', stock: 10 });
    loadData();
  };

  const startEdit = (p) => {
    setEditingId(p._id);
    setForm({
      name: p.name,
      description: p.description,
      price: p.price,
      category: p.category,
      image: p.image,
      stock: p.stock
    });
  };

  const handleDelete = async (id) => {
    await API.delete(`/products/${id}`);
    loadData();
  };

  const handleStatusChange = async (orderId, status) => {
    await API.patch(`/orders/${orderId}/status`, { status });
    loadData();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      <h1 className="text-2xl font-extrabold text-slate-900">Admin Control Dashboard</h1>

      {/* Product Form */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="text-lg font-bold mb-4">{editingId ? 'Edit Product' : 'Add New Product'}</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            required
            placeholder="Product Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="px-3.5 py-2 border rounded-xl text-sm"
          />
          <input
            required
            type="number"
            step="0.01"
            placeholder="Price ($)"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="px-3.5 py-2 border rounded-xl text-sm"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="px-3.5 py-2 border rounded-xl text-sm bg-white"
          >
            <option>Electronics</option>
            <option>Wearables</option>
            <option>Accessories</option>
            <option>Lifestyle</option>
          </select>
          <input
            required
            placeholder="Image URL (https://...)"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            className="px-3.5 py-2 border rounded-xl text-sm"
          />
          <input
            required
            type="number"
            placeholder="Stock Quantity"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
            className="px-3.5 py-2 border rounded-xl text-sm"
          />
          <input
            required
            placeholder="Short Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="px-3.5 py-2 border rounded-xl text-sm"
          />
          <div className="md:col-span-3 flex gap-3">
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>{editingId ? 'Update Product' : 'Create Product'}</span>
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm({ name: '', description: '', price: '', category: 'Electronics', image: '', stock: 10 });
                }}
                className="bg-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-semibold"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Product Inventory Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-5 border-b">
          <h2 className="text-lg font-bold">Product Inventory ({products.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 uppercase text-xs">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {products.map((p) => (
                <tr key={p._id}>
                  <td className="p-4 font-semibold">{p.name}</td>
                  <td className="p-4">{p.category}</td>
                  <td className="p-4 font-bold text-indigo-600">${p.price.toFixed(2)}</td>
                  <td className="p-4">{p.stock}</td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => startEdit(p)} className="text-indigo-600 hover:text-indigo-800 p-1">
                      <Edit2 className="w-4 h-4 inline" />
                    </button>
                    <button onClick={() => handleDelete(p._id)} className="text-rose-600 hover:text-rose-800 p-1">
                      <Trash2 className="w-4 h-4 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Orders Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-5 border-b">
          <h2 className="text-lg font-bold">Customer Orders ({orders.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 uppercase text-xs">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Total</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {orders.map((o) => (
                <tr key={o._id}>
                  <td className="p-4 font-mono text-xs">{o._id}</td>
                  <td className="p-4">{o.user?.name} ({o.user?.email})</td>
                  <td className="p-4 font-bold">${o.totalAmount.toFixed(2)}</td>
                  <td className="p-4">
                    <select
                      value={o.status}
                      onChange={(e) => handleStatusChange(o._id, e.target.value)}
                      className="border rounded-lg px-2.5 py-1 text-xs font-semibold bg-white"
                    >
                      <option>Processing</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
