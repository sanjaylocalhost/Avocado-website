import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('inquiries');
  const [inquiries, setInquiries] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'seed',
    price: '',
    description: '',
    features: '',
    imageUrl: '',
    stock: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [inquiriesRes, productsRes] = await Promise.all([
        axios.get(`${API_URL}/inquiries`),
        axios.get(`${API_URL}/products`)
      ]);
      setInquiries(inquiriesRes.data);
      setProducts(productsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      if (error.response?.status === 401) {
        logout();
        navigate('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock) || 0,
        features: formData.features ? formData.features.split(',').map(f => f.trim()) : []
      };

      if (editingProduct) {
        await axios.put(`${API_URL}/products/${editingProduct._id}`, productData);
      } else {
        await axios.post(`${API_URL}/products`, productData);
      }
      
      resetForm();
      fetchData();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Failed to save product. Please try again.');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await axios.delete(`${API_URL}/products/${id}`);
      fetchData();
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Failed to delete product.');
    }
  };

  const handleRespondToInquiry = async (id, response) => {
    if (!response.trim()) return;
    try {
      await axios.put(`${API_URL}/inquiries/${id}/respond`, { response });
      fetchData();
    } catch (error) {
      console.error('Error responding to inquiry:', error);
      alert('Failed to send response.');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: 'seed',
      price: '',
      description: '',
      features: '',
      imageUrl: '',
      stock: ''
    });
    setEditingProduct(null);
    setShowProductForm(false);
  };

  const editProduct = (product) => {
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price.toString(),
      description: product.description,
      features: product.features ? product.features.join(', ') : '',
      imageUrl: product.imageUrl || '',
      stock: product.stock?.toString() || '0'
    });
    setEditingProduct(product);
    setShowProductForm(true);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-avocado-green text-xl">Loading admin dashboard...</div>
      </div>
    );
  }

  return (
    <div className="py-16 bg-gray-50">
      <div className="container-custom max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-display font-bold">Admin Dashboard</h1>
          <button
            onClick={() => { logout(); navigate('/'); }}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              activeTab === 'inquiries'
                ? 'bg-avocado-green text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Inquiries ({inquiries.length})
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              activeTab === 'products'
                ? 'bg-avocado-green text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Products ({products.length})
          </button>
        </div>

        {activeTab === 'inquiries' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold mb-6">Customer Inquiries</h2>
            {inquiries.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No inquiries yet.</p>
            ) : (
              <div className="space-y-6">
                {inquiries.map((inquiry) => (
                  <AdminInquiryCard
                    key={inquiry._id}
                    inquiry={inquiry}
                    onRespond={handleRespondToInquiry}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'products' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Product Management</h2>
              <button
                onClick={() => { resetForm(); setShowProductForm(!showProductForm); }}
                className="btn-primary"
              >
                {showProductForm ? 'Cancel' : 'Add New Product'}
              </button>
            </div>

            {showProductForm && (
              <form onSubmit={handleProductSubmit} className="mb-8 p-6 bg-gray-50 rounded-xl">
                <h3 className="text-xl font-semibold mb-4">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="seed">Seed</option>
                      <option value="plant">Plant</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Price (KSh) *</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                    <input
                      type="number"
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      required
                      rows="3"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Features (comma-separated)</label>
                    <input
                      type="text"
                      value={formData.features}
                      onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                      placeholder="e.g., Organic, High yield, Disease resistant"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                    <input
                      type="url"
                      value={formData.imageUrl}
                      onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                      placeholder="https://example.com/image.jpg"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
                <div className="flex gap-4 mt-4">
                  <button type="submit" className="btn-primary">
                    {editingProduct ? 'Update Product' : 'Add Product'}
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 gap-4">
              {products.map((product) => (
                <AdminProductCard
                  key={product._id}
                  product={product}
                  onEdit={() => editProduct(product)}
                  onDelete={() => handleDeleteProduct(product._id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const AdminInquiryCard = ({ inquiry, onRespond }) => {
  const [response, setResponse] = useState('');
  const [showResponse, setShowResponse] = useState(false);

  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-semibold">{inquiry.subject}</h3>
          <p className="text-sm text-gray-600">
            From: {inquiry.user?.name} ({inquiry.user?.email})
          </p>
          {inquiry.product && (
            <p className="text-sm text-gray-600">
              Product: {inquiry.product.name} {inquiry.quantity > 1 && `(Qty: ${inquiry.quantity})`}
            </p>
          )}
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          inquiry.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
          inquiry.status === 'responded' ? 'bg-green-100 text-green-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {inquiry.status}
        </span>
      </div>
      
      <p className="text-gray-700 mb-2">{inquiry.message}</p>
      <p className="text-xs text-gray-400">{new Date(inquiry.createdAt).toLocaleString()}</p>

      {inquiry.adminResponse && (
        <div className="mt-3 bg-avocado-cream p-3 rounded-lg">
          <p className="text-sm font-medium text-avocado-dark">Response:</p>
          <p className="text-sm text-gray-700">{inquiry.adminResponse}</p>
        </div>
      )}

      {inquiry.status !== 'closed' && (
        <div className="mt-4">
          {!showResponse ? (
            <button
              onClick={() => setShowResponse(true)}
              className="text-sm text-avocado-green hover:underline"
            >
              Respond to Inquiry
            </button>
          ) : (
            <div className="space-y-2">
              <textarea
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="Type your response..."
              />
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    onRespond(inquiry._id, response);
                    setResponse('');
                    setShowResponse(false);
                  }}
                  className="btn-primary text-sm"
                >
                  Send Response
                </button>
                <button
                  onClick={() => setShowResponse(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const AdminProductCard = ({ product, onEdit, onDelete }) => (
  <div className="flex items-center justify-between border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
    <div className="flex items-center space-x-4">
      <img
        src={product.imageUrl || 'https://via.placeholder.com/100x80?text=Avocado'}
        alt={product.name}
        className="w-20 h-16 object-cover rounded"
      />
      <div>
        <h4 className="font-semibold">{product.name}</h4>
        <p className="text-sm text-gray-600">KSh {product.price.toFixed(2)}</p>
        <span className="text-xs bg-avocado-cream px-2 py-1 rounded-full">
          {product.category}
        </span>
      </div>
    </div>
    <div className="flex gap-2">
      <button
        onClick={onEdit}
        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
      >
        Edit
      </button>
      <button
        onClick={onDelete}
        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
      >
        Delete
      </button>
    </div>
  </div>
);