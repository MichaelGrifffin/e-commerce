import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import MobileNav from './components/MobileNav';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderTracker from './components/OrderTracker';
import AdminDashboard from './components/AdminDashboard';
import AuthModal from './components/AuthModal';

import HomePage from './pages/HomePage';
import CategoriesPage from './pages/CategoriesPage';
import WishlistPage from './pages/WishlistPage';
import ProfilePage from './pages/ProfilePage';

import { useAuth } from './context/AuthContext';
import { ArrowUpDown, RefreshCw, ShoppingBag } from 'lucide-react';

export default function App() {
  const { user } = useAuth();
  
  // Dedicated Navigation Page Tabs: 'home', 'shop', 'categories', 'wishlist', 'orders', 'admin', 'profile'
  const [activeTab, setActiveTab] = useState('home');
  
  // Products Data & Filters State
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  // Modals & Selection State
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Custom Search Query Setter with Global Filter & Auto-Tab Navigation
  const handleSetSearchQuery = (query) => {
    setSearchQuery(query);
    if (query && query.trim() !== '') {
      setSelectedCategory('All');
      if (activeTab !== 'shop') {
        setActiveTab('shop');
      }
    }
  };

  // Fetch products from Express REST API
  const fetchProducts = async () => {
    setLoading(true);
    try {
      let url = `/api/products?category=${selectedCategory}&sortBy=${sortBy}`;
      if (searchQuery) url += `&search=${encodeURIComponent(searchQuery)}`;
      
      const res = await fetch(url);
      const data = await res.json();
      if (Array.isArray(data)) {
        setProducts(data);
      } else {
        setProducts([]);
      }
    } catch (err) {
      console.error('Failed to fetch products:', err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, sortBy, searchQuery]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Configured Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={handleSetSearchQuery}
        products={products}
      />

      {/* Separate Pages Switcher */}
      <main style={{ flex: 1 }}>
        
        {/* PAGE 1: HOME */}
        {activeTab === 'home' && (
          <HomePage
            products={products}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onNavigateCategory={(cat) => {
              setSelectedCategory(cat);
              setActiveTab('shop');
            }}
            onNavigateShop={() => setActiveTab('shop')}
          />
        )}

        {/* PAGE 2: SHOP CATALOG */}
        {activeTab === 'shop' && (
          <div className="animate-fade">
            
            <section style={{
              background: 'var(--bg-secondary)',
              borderBottom: '1px solid var(--border-color)',
              padding: '2rem 1.25rem',
              textAlign: 'center'
            }}>
              <div className="container">
                <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
                  Shop Product Catalog
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
                  Browse our complete range of products priced in Indian Rupees (₹)
                </p>
              </div>
            </section>

            {/* Catalog Filter Controls */}
            <section className="container" style={{ padding: '2rem 1.25rem 1rem 1.25rem' }}>
              <div style={{
                display: 'flex',
                justify: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                
                {/* Category Pills */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {['All', 'Electronics', 'Fashion', 'Home & Kitchen', 'Furniture'].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Sort Dropdown */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ArrowUpDown size={16} color="var(--text-muted)" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{ fontSize: '0.85rem', padding: '6px 12px' }}
                  >
                    <option value="featured">Sort by: Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>

              </div>

              {/* Products Grid */}
              {loading ? (
                <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                  <RefreshCw size={36} className="animate-spin" style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
                  <h3>Loading products...</h3>
                </div>
              ) : !Array.isArray(products) || products.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                  <ShoppingBag size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
                  <h3>No products found</h3>
                  <p style={{ color: 'var(--text-muted)' }}>Try adjusting your search or category filter.</p>
                </div>
              ) : (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                  gap: '1.5rem',
                  marginBottom: '3rem'
                }}>
                  {products.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onViewDetails={(p) => setSelectedProduct(p)}
                    />
                  ))}
                </div>
              )}
            </section>

          </div>
        )}

        {/* PAGE 3: CATEGORIES */}
        {activeTab === 'categories' && (
          <CategoriesPage
            products={products}
            onSelectCategory={(catId) => {
              setSelectedCategory(catId);
              setActiveTab('shop');
            }}
          />
        )}

        {/* PAGE 4: WISHLIST */}
        {activeTab === 'wishlist' && (
          <WishlistPage
            onNavigateShop={() => setActiveTab('shop')}
            onSelectProduct={(p) => setSelectedProduct(p)}
          />
        )}

        {/* PAGE 5: MY ORDERS & TRACKING */}
        {activeTab === 'orders' && (
          <OrderTracker />
        )}

        {/* PAGE 6: ADMIN DASHBOARD */}
        {activeTab === 'admin' && (
          <AdminDashboard />
        )}

        {/* PAGE 7: USER PROFILE */}
        {activeTab === 'profile' && (
          <ProfilePage
            onNavigateOrders={() => setActiveTab('orders')}
            onNavigateWishlist={() => setActiveTab('wishlist')}
          />
        )}

      </main>

      {/* Global Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <CartDrawer
        onProceedCheckout={() => setIsCheckoutOpen(true)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderPlaced={(newOrder) => {
          setActiveTab('orders');
        }}
      />

      <AuthModal />

      {/* Touch Mobile Navigation Bar */}
      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Footer */}
      <footer style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
        padding: '2.5rem 1.25rem 6rem 1.25rem',
        marginTop: 'auto',
        fontSize: '0.875rem',
        color: 'var(--text-muted)'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <strong style={{ color: 'var(--text-main)' }}>ShopNexus E-Commerce Store</strong>
            <p>Full-Stack Store • Express REST API & Responsive React Frontend</p>
          </div>
          <div>
            © {new Date().getFullYear()} ShopNexus. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}
