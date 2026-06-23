import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Contact() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/contact' } });
      return;
    }

    try {
      setSubmitting(true);
      await axios.post(`${API_URL}/inquiries`, {
        subject: formData.subject,
        message: formData.message
      });
      setSuccess('Your message has been sent successfully!');
      setFormData({ subject: '', message: '' });
      setTimeout(() => setSuccess(''), 5000);
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-display font-bold text-center mb-12">Contact Us</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-semibold mb-6">Get in Touch</h2>
              <div className="space-y-4">
                <ContactInfo 
                  icon="📍" 
                  label="Location" 
                  value="Greenstone Valley Farm, Kenya" 
                />
                <ContactInfo 
                  icon="📞" 
                  label="Phone" 
                  value="+254 700 123 456" 
                />
                <ContactInfo 
                  icon="📧" 
                  label="Email" 
                  value="info@greenstoneavocado.co.ke" 
                />
                <ContactInfo 
                  icon="💬" 
                  label="WhatsApp" 
                  value="+254 700 123 456" 
                />
                <ContactInfo 
                  icon="🕐" 
                  label="Office Hours" 
                  value="Mon-Fri: 8:00 AM - 5:00 PM" 
                />
              </div>

              <div className="mt-8 p-4 bg-avocado-cream rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>Farm Visits:</strong> We welcome visitors by appointment. 
                  Please contact us to schedule a farm tour.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-semibold mb-6">Send a Message</h2>
              
              {!isAuthenticated ? (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
                  <p className="text-gray-700 mb-4">
                    Please <button 
                      onClick={() => navigate('/login', { state: { from: '/contact' } })}
                      className="text-avocado-green font-semibold hover:underline"
                    >
                      login
                    </button> or <button 
                      onClick={() => navigate('/signup')}
                      className="text-avocado-green font-semibold hover:underline"
                    >
                      create an account
                    </button> to send us a message.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {success && (
                    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                      {success}
                    </div>
                  )}
                  
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-avocado-green"
                      placeholder="What's this about?"
                    />
                  </div>
                  
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows="6"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-avocado-green"
                      placeholder="Your message here..."
                    />
                  </div>
                  
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const ContactInfo = ({ icon, label, value }) => (
  <div className="flex items-start space-x-3">
    <span className="text-2xl">{icon}</span>
    <div>
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p className="text-gray-800">{value}</p>
    </div>
  </div>
);