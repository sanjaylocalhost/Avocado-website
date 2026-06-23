import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Products() {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(categoryFilter || 'all');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const url = category === 'all' 
          ? `${API_URL}/products` 
          : `${API_URL}/products?category=${category}`;
        const response = await axios.get(url);
        setProducts(response.data);
        setError('');
      } catch (error) {
        console.error('Error fetching products:', error);
        setError('Failed to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category]);

  return (
    <div className="py-16 bg-gray-50">
      <div className="container-custom">
        <h1 className="text-4xl font-display font-bold text-center mb-8">Our Products</h1>
        
        {/* Category Filter */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {['all', 'seed', 'plant'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                category === cat
                  ? 'bg-avocado-green text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {cat === 'all' ? 'All Products' : cat === 'seed' ? 'Seeds' : 'Plants'}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center text-gray-500 py-12">Loading products...</div>
        ) : error ? (
          <div className="text-center text-red-500 py-12">{error}</div>
        ) : products.length === 0 ? (
          <div className="text-center text-gray-500 py-12">
            No products found in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const ProductCard = ({ product }) => (
  <Link to={`/products/${product._id}`} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 group">
    <div className="relative overflow-hidden">
      <img 
        src={product.imageUrl || 'https://via.placeholder.com/400x300?text=Avocado+Product'} 
        alt={product.name}
        className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <span className="absolute top-4 right-4 bg-avocado-dark text-white px-3 py-1 rounded-full text-sm font-semibold">
        {product.category}
      </span>
    </div>
    <div className="p-6">
      <h3 className="font-semibold text-xl mb-2">{product.name}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
      <div className="flex justify-between items-center">
        <span className="text-2xl font-bold text-avocado-green">KSh {product.price.toFixed(2)}</span>
        <span className="text-sm text-gray-500">{product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span>
      </div>
    </div>
  </Link>
);