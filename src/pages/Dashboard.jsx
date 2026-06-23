import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Dashboard() {
  const { user } = useAuth();
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        const response = await axios.get(`${API_URL}/inquiries/my-inquiries`);
        setInquiries(response.data);
      } catch (error) {
        console.error('Error fetching inquiries:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchInquiries();
  }, []);

  return (
    <div className="py-16 bg-gray-50">
      <div className="container-custom max-w-4xl mx-auto">
        <h1 className="text-4xl font-display font-bold mb-8">My Dashboard</h1>

        {/* User Profile */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Profile Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Name</p>
              <p className="font-medium">{user?.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium">{user?.email}</p>
            </div>
            {user?.phone && (
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="font-medium">{user.phone}</p>
              </div>
            )}
            {user?.address && (
              <div>
                <p className="text-sm text-gray-500">Address</p>
                <p className="font-medium">{user.address}</p>
              </div>
            )}
          </div>
        </div>

        {/* My Inquiries */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold mb-4">My Inquiries</h2>
          
          {loading ? (
            <div className="text-center text-gray-500 py-8">Loading inquiries...</div>
          ) : inquiries.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">You haven't made any inquiries yet.</p>
              <Link to="/products" className="btn-primary inline-block">
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {inquiries.map((inquiry) => (
                <InquiryCard key={inquiry._id} inquiry={inquiry} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const InquiryCard = ({ inquiry }) => {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    responded: 'bg-green-100 text-green-800',
    closed: 'bg-gray-100 text-gray-800'
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex flex-wrap justify-between items-start mb-2">
        <h3 className="font-semibold text-lg">{inquiry.subject}</h3>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[inquiry.status] || statusColors.pending}`}>
          {inquiry.status}
        </span>
      </div>
      
      {inquiry.product && (
        <p className="text-sm text-gray-600 mb-2">
          Product: <Link to={`/products/${inquiry.product._id}`} className="text-avocado-green hover:underline">
            {inquiry.product.name}
          </Link>
          {inquiry.quantity > 1 && ` (Qty: ${inquiry.quantity})`}
        </p>
      )}
      
      <p className="text-gray-700 text-sm mb-2">{inquiry.message}</p>
      
      <div className="flex justify-between items-center text-sm text-gray-500">
        <span>{new Date(inquiry.createdAt).toLocaleDateString()}</span>
        {inquiry.adminResponse && (
          <span className="text-avocado-green">✓ Responded</span>
        )}
      </div>

      {inquiry.adminResponse && (
        <div className="mt-3 bg-avocado-cream p-3 rounded-lg">
          <p className="text-sm font-medium text-avocado-dark">Admin Response:</p>
          <p className="text-sm text-gray-700">{inquiry.adminResponse}</p>
        </div>
      )}
    </div>
  );
};