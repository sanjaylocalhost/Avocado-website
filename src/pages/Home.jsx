import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${API_URL}/products?limit=4`);
        setProducts(response.data.slice(0, 4));
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      {/* Hero Section with Gradient Background */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0">
          <img
            src="/hero-avocado.jpg"
            alt="Avocado Farm"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/90 via-green-800/80 to-green-700/70"></div>
        </div>

        <div className="container-custom relative z-10 text-white">
          <div className="max-w-3xl">
            <span className="inline-block bg-green-500/30 backdrop-blur-sm px-6 py-3 rounded-full text-sm font-semibold border border-green-400/30">
              🌱 Premium Avocado Nursery & Farming
            </span>

            <h1 className="text-6xl font-bold mt-8 leading-tight">
              Grow Your Future With
              <span className="text-green-300 block mt-2">
                Premium Avocado Plants
              </span>
            </h1>

            <p className="mt-6 text-xl text-gray-200 max-w-2xl leading-relaxed">
              High-quality avocado seeds, grafted saplings, and professional
              farming support for farmers, nurseries, and commercial plantations.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <Link
                to="/products"
                className="px-10 py-4 bg-gradient-to-r from-green-500 to-green-600 rounded-lg hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-green-500/30 font-semibold"
              >
                🌿 Shop Plants
              </Link>

              <Link
                to="/contact"
                className="px-10 py-4 border-2 border-white/50 rounded-lg hover:bg-white hover:text-green-900 transition-all duration-300 font-semibold backdrop-blur-sm"
              >
                📞 Contact Us
              </Link>
            </div>

            {/* Animated Stats */}
            <div className="mt-16 flex gap-12 text-white/90">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-500/30 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <span className="text-2xl">🌱</span>
                </div>
                <div>
                  <p className="text-2xl font-bold">10,000+</p>
                  <p className="text-sm text-gray-300">Plants Sold</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-500/30 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <span className="text-2xl">👨‍🌾</span>
                </div>
                <div>
                  <p className="text-2xl font-bold">500+</p>
                  <p className="text-sm text-gray-300">Farmers Served</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Decorative Elements */}
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-green-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 left-20 w-24 h-24 bg-green-300/20 rounded-full blur-2xl animate-pulse delay-700"></div>
      </section>

      {/* Stats Section - Gradient Cards */}
      <section className="py-20 bg-gradient-to-b from-green-800 to-green-900 text-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="text-5xl mb-4">🌱</div>
              <h3 className="text-4xl font-bold bg-gradient-to-r from-green-300 to-white bg-clip-text text-transparent">10,000+</h3>
              <p className="text-gray-300 mt-2">Plants Sold</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="text-5xl mb-4">👨‍🌾</div>
              <h3 className="text-4xl font-bold bg-gradient-to-r from-green-300 to-white bg-clip-text text-transparent">500+</h3>
              <p className="text-gray-300 mt-2">Farmers Served</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="text-5xl mb-4">🌳</div>
              <h3 className="text-4xl font-bold bg-gradient-to-r from-green-300 to-white bg-clip-text text-transparent">50+</h3>
              <p className="text-gray-300 mt-2">Acres Cultivated</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-4xl font-bold bg-gradient-to-r from-green-300 to-white bg-clip-text text-transparent">5+</h3>
              <p className="text-gray-300 mt-2">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Green Cards */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Why Greenstone?
            </span>
            <h2 className="text-5xl font-bold text-gray-800">
              Premium Quality, <span className="text-green-600">Sustainable Farming</span>
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              We provide everything you need for successful avocado farming
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-t-4 border-green-500">
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">🌱</div>
              <h3 className="font-bold text-2xl mb-3 text-gray-800">Premium Seeds</h3>
              <p className="text-gray-600 leading-relaxed">
                Carefully selected avocado seeds with high germination rates,
                disease-free and certified for quality.
              </p>
              <div className="mt-4 w-12 h-1 bg-green-500 rounded group-hover:w-24 transition-all duration-300"></div>
            </div>

            <div className="group bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-t-4 border-green-600">
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">🌿</div>
              <h3 className="font-bold text-2xl mb-3 text-gray-800">Healthy Saplings</h3>
              <p className="text-gray-600 leading-relaxed">
                Disease-free nursery plants ready for field transplantation
                with strong root systems.
              </p>
              <div className="mt-4 w-12 h-1 bg-green-600 rounded group-hover:w-24 transition-all duration-300"></div>
            </div>

            <div className="group bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-t-4 border-green-700">
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">🚜</div>
              <h3 className="font-bold text-2xl mb-3 text-gray-800">Farming Guidance</h3>
              <p className="text-gray-600 leading-relaxed">
                Complete support from plantation to harvesting with expert
                advice and modern farming techniques.
              </p>
              <div className="mt-4 w-12 h-1 bg-green-700 rounded group-hover:w-24 transition-all duration-300"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-24 bg-gradient-to-b from-green-50 to-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Our Products
            </span>
            <h2 className="text-5xl font-bold text-gray-800">
              Featured <span className="text-green-600">Products</span>
            </h2>
            <p className="text-gray-600 mt-4">Premium avocado seeds and saplings for your farm</p>
          </div>

          {loading ? (
            <div className="text-center text-gray-500 py-12">Loading products...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-block px-10 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-green-500/30 font-semibold"
            >
              View All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* Farming Process - Green Theme */}
      <section className="py-24 bg-gradient-to-br from-green-700 to-green-900 text-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-4">
              How We Work
            </span>
            <h2 className="text-5xl font-bold">
              Our Farming <span className="text-green-300">Process</span>
            </h2>
            <p className="text-gray-300 mt-4">From seed to harvest - we guide you every step</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl font-bold shadow-lg group-hover:scale-110 transition-all duration-300 group-hover:rotate-6">
                1
              </div>
              <h4 className="font-bold text-xl mb-2">Seed Selection</h4>
              <p className="text-gray-300 text-sm">Premium quality seeds from certified sources</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl font-bold shadow-lg group-hover:scale-110 transition-all duration-300 group-hover:rotate-6">
                2
              </div>
              <h4 className="font-bold text-xl mb-2">Nursery Growth</h4>
              <p className="text-gray-300 text-sm">Carefully nurtured in controlled environment</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl font-bold shadow-lg group-hover:scale-110 transition-all duration-300 group-hover:rotate-6">
                3
              </div>
              <h4 className="font-bold text-xl mb-2">Plantation</h4>
              <p className="text-gray-300 text-sm">Expert guidance for field transplantation</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl font-bold shadow-lg group-hover:scale-110 transition-all duration-300 group-hover:rotate-6">
                4
              </div>
              <h4 className="font-bold text-xl mb-2">Harvest</h4>
              <p className="text-gray-300 text-sm">High yields with proper care and support</p>
            </div>
          </div>

          {/* Connecting Line */}
          <div className="relative mt-8">
            <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-green-400/30 hidden md:block"></div>
          </div>
        </div>
      </section>

      {/* CTA Section - Stylish Green */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/hero-avocado.jpg"
            alt="Avocado Farm"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/95 via-green-800/90 to-green-700/90"></div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-green-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-green-300/10 rounded-full blur-3xl"></div>

        <div className="container-custom relative z-10 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-6xl mb-6">🌿</div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Start Your Avocado Farming <br />
              <span className="text-green-300">Journey Today</span>
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Premium seeds, healthy saplings, and expert farming support to help you succeed.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="px-12 py-5 bg-gradient-to-r from-green-500 to-green-600 rounded-lg hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-green-500/30 font-semibold text-lg"
              >
                Get Started Now
              </Link>
              <Link
                to="/products"
                className="px-12 py-5 border-2 border-white/50 rounded-lg hover:bg-white hover:text-green-900 transition-all duration-300 font-semibold text-lg backdrop-blur-sm"
              >
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Product Card Component
const ProductCard = ({ product }) => (
  <Link to={`/products/${product._id}`} className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
    <div className="overflow-hidden">
      <img
        src={product.imageUrl || '/123.png'}
        alt={product.name}
        className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
      />
    </div>
    <div className="p-6">
      <span className="inline-block bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full mb-3 font-semibold">
        {product.category}
      </span>
      <h3 className="font-bold text-xl mb-2 group-hover:text-green-600 transition-colors">
        {product.name}
      </h3>
      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
      <p className="text-2xl font-bold text-green-600">KSh {product.price?.toFixed(2)}</p>
    </div>
  </Link>
);