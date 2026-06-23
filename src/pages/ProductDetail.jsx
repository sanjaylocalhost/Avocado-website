import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [inquiry, setInquiry] = useState({ message: '', quantity: 1 });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`${API_URL}/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error('Error fetching product:', error);
        setError('Product not found');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/products/${id}` } });
      return;
    }

    try {
      setSubmitting(true);
      const response = await axios.post(`${API_URL}/inquiries`, {
        productId: id,
        subject: `Inquiry about ${product.name}`,
        message: inquiry.message,
        quantity: inquiry.quantity
      });
      setSuccess('Inquiry sent successfully! We will contact you soon.');
      setInquiry({ message: '', quantity: 1 });
      setTimeout(() => setSuccess(''), 5000);
    } catch (error) {
      console.error('Error sending inquiry:', error);
      alert('Failed to send inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-avocado-green text-xl">Loading...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-semibold text-red-500">{error || 'Product not found'}</h2>
        <button onClick={() => navigate('/products')} className="btn-primary mt-4">
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image */}
            <div className="bg-gray-100 p-8 flex items-center justify-center">
              <img 
                src={product.imageUrl || 'https://via.placeholder.com/500x400?text=Avocado+Product'} 
                alt={product.name}
                className="max-w-full h-auto rounded-lg"
              />
            </div>

            {/* Details */}
            <div className="p-8 lg:p-12">
              <div className="mb-4">
                <span className="inline-block bg-avocado-green text-white text-sm px-3 py-1 rounded-full">
                  {product.category}
                </span>
              </div>
              <h1 className="text-3xl font-display font-bold mb-2">{product.name}</h1>
              <p className="text-3xl font-bold text-avocado-green mb-4">
                KSh {product.price.toFixed(2)}
              </p>
              
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-2">Description</h3>
                <p className="text-gray-700">{product.description}</p>
              </div>

              {product.features && product.features.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-lg mb-2">Features</h3>
                  <ul className="space-y-1">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-avocado-green mr-2">✓</span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="border-t pt-6">
                <h3 className="font-semibold text-lg mb-4">Send Inquiry</h3>
                {success && (
                  <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                    {success}
                  </div>
                )}
                <form onSubmit={handleInquirySubmit}>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={inquiry.quantity}
                      onChange={(e) => setInquiry({ ...inquiry, quantity: parseInt(e.target.value) || 1 })}
                      className="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-avocado-green"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Message
                    </label>
                    <textarea
                      value={inquiry.message}
                      onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                      required
                      rows="4"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-avocado-green"
                      placeholder="Tell us about your requirements..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? 'Sending...' : isAuthenticated ? 'Send Inquiry' : 'Login to Send Inquiry'}
                  </button>
                  {!isAuthenticated && (
                    <p className="text-sm text-gray-500 mt-2 text-center">
                      <Link to="/login" className="text-avocado-green hover:underline">
                        Login
                      </Link> or <Link to="/signup" className="text-avocado-green hover:underline">Sign Up</Link> to send inquiries
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}