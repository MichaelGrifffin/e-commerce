import React from 'react';
import ProductCard from '../components/ProductCard';
import { ArrowRight, ShieldCheck, Truck, Headphones, RefreshCw, Sparkles, Tag, Star } from 'lucide-react';

export default function HomePage({ products = [], onSelectProduct, onNavigateCategory, onNavigateShop }) {
  const safeProducts = Array.isArray(products) ? products : [];
  const featuredProducts = safeProducts.filter(p => p && p.featured).slice(0, 4);
  const bestSellers = safeProducts.filter(p => p && (p.badge === 'Best Seller' || (p.rating && p.rating >= 4.8))).slice(0, 4);

  return (
    <div className="animate-fade">
      
      {/* Hero Banner */}
      <section style={{
        background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.12) 0%, rgba(6, 182, 212, 0.12) 100%)',
        borderBottom: '1px solid var(--border-color)',
        padding: '4rem 1.25rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <span className="badge badge-primary" style={{ marginBottom: '1rem', fontSize: '0.8rem', padding: '0.35rem 0.85rem' }}>
            ⚡ PREMIUM STORE COLLECTION • FAST & SECURE DELIVERY
          </span>
          <h1 style={{ fontSize: '2.8rem', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.2 }}>
            Next-Gen Modern Shopping Experience
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            Discover top-quality electronics, fashion trends, home essentials & luxury furniture priced in Indian Rupees (₹) with live order tracking.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={onNavigateShop} className="btn btn-primary btn-lg">
              <span>Explore Full Shop</span>
              <ArrowRight size={20} />
            </button>
            <button onClick={() => onNavigateCategory('Electronics')} className="btn btn-secondary btn-lg">
              <span>Browse Electronics</span>
            </button>
          </div>
        </div>
      </section>

      {/* Trust & Features Bar */}
      <section style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)', padding: '1.5rem 1.25rem' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
          {[
            { icon: Truck, title: 'Free Delivery', desc: 'On orders over ₹999 across India' },
            { icon: ShieldCheck, title: '100% Genuine', desc: 'Authentic products guaranteed' },
            { icon: RefreshCw, title: 'Easy 7-Day Returns', desc: 'Hassle-free replacement policy' },
            { icon: Headphones, title: '24/7 Dedicated Support', desc: 'Assistance anytime via chat/phone' }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--primary-light)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'center',
                  flexShrink: 0
                }}>
                  <Icon size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.925rem', fontWeight: 700 }}>{item.title}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container" style={{ padding: '3rem 1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Featured Showcase</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Handpicked top products for you</p>
          </div>
          <button onClick={onNavigateShop} className="btn btn-outline btn-sm">
            <span>View All ({products.length})</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {featuredProducts.map(p => (
            <ProductCard key={p.id} product={p} onViewDetails={onSelectProduct} />
          ))}
        </div>
      </section>

      {/* Coupon Promo Banner */}
      <section className="container" style={{ padding: '0 1.25rem 3rem 1.25rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--primary) 0%, #312e81 100%)',
          borderRadius: 'var(--radius-lg)',
          padding: '2.5rem 2rem',
          color: '#ffffff',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
          boxShadow: 'var(--shadow-glow)'
        }}>
          <div>
            <span style={{ background: 'rgba(255, 255, 255, 0.2)', padding: '4px 12px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 700 }}>
              LIMITED TIME OFFER
            </span>
            <h2 style={{ fontSize: '1.8rem', color: '#ffffff', margin: '0.5rem 0' }}>Save ₹500 On Your Order!</h2>
            <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '0.95rem' }}>
              Use coupon code <strong style={{ color: '#fef08a' }}>SAVE500</strong> or <strong style={{ color: '#fef08a' }}>WELCOME200</strong> at checkout.
            </p>
          </div>

          <button onClick={onNavigateShop} className="btn btn-secondary btn-lg" style={{ background: '#ffffff', color: 'var(--primary)', fontWeight: 800 }}>
            Shop Now & Save
          </button>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="container" style={{ padding: '0 1.25rem 4rem 1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Best Sellers & Top Rated</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Highest rated by customer reviews</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {bestSellers.map(p => (
            <ProductCard key={p.id} product={p} onViewDetails={onSelectProduct} />
          ))}
        </div>
      </section>

    </div>
  );
}
