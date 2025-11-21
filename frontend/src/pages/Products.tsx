import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { productAPI } from '../services/api';

const Products = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAll();
      setProducts(response.data);
      setFilteredProducts(response.data);
      setError('');
    } catch (err) {
      console.error('Error fetching products:', err);
      // Fallback to mock data if API fails
      const mockProducts = [
        {
          id: 1,
          name: 'iPhone 15 Pro Max',
          description: 'Latest iPhone with advanced camera system',
          price: 1199,
          stock: 10,
          image_url: '/api/placeholder/400/400',
        },
        {
          id: 2,
          name: 'Samsung Galaxy S24 Ultra',
          description: 'Premium Android smartphone with S Pen',
          price: 1299,
          stock: 8,
          image_url: '/api/placeholder/400/400',
        },
        {
          id: 3,
          name: 'MacBook Pro 16"',
          description: 'Powerful laptop for professionals',
          price: 2499,
          stock: 5,
          image_url: '/api/placeholder/400/400',
        },
        {
          id: 4,
          name: 'Dell XPS 13 Laptop',
          description: 'Ultra-portable laptop with stunning display',
          price: 1399,
          stock: 12,
          image_url: '/api/placeholder/400/400',
        },
        {
          id: 5,
          name: 'Sony WH-1000XM5 Headphones',
          description: 'Industry-leading noise canceling headphones',
          price: 399,
          stock: 15,
          image_url: '/api/placeholder/400/400',
        },
        {
          id: 6,
          name: 'Apple AirPods Pro',
          description: 'Wireless earbuds with active noise cancellation',
          price: 249,
          stock: 20,
          image_url: '/api/placeholder/400/400',
        },
        {
          id: 7,
          name: 'iPad Pro 12.9"',
          description: 'Powerful tablet for creativity and productivity',
          price: 1099,
          stock: 7,
          image_url: '/api/placeholder/400/400',
        },
        {
          id: 8,
          name: 'Google Pixel 8 Pro',
          description: 'AI-powered smartphone with exceptional camera',
          price: 999,
          stock: 9,
          image_url: '/api/placeholder/400/400',
        },
      ];
      setProducts(mockProducts);
      setFilteredProducts(mockProducts);
      setError('');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Filter products based on search term
    const filtered = products.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(filtered);
  }, [searchTerm, products]);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto container-padding">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Products</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Discover our complete collection of premium products</p>
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-12">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">All Products</h2>
              <p className="text-gray-600">Browse and search through our entire catalog</p>
            </div>
            <div className="w-full lg:w-96">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field pl-12 pr-4 py-4 text-lg"
                />
                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600"></div>
            <p className="mt-4 text-gray-600">Loading products...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-red-200">
            <div className="max-w-md mx-auto">
              <svg className="w-24 h-24 text-red-400 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Products</h3>
              <p className="text-gray-600 mb-6">{error}</p>
              <button
                onClick={fetchProducts}
                className="btn-primary"
              >
                Try Again
              </button>
            </div>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="max-w-md mx-auto">
              <svg className="w-24 h-24 text-gray-400 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search terms or browse all products</p>
              <button
                onClick={() => setSearchTerm('')}
                className="btn-primary"
              >
                Clear Search
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;