import React from 'react';
import { Smartphone, Shirt, Home, Armchair, ArrowRight } from 'lucide-react';

export default function CategoriesPage({ products = [], onSelectCategory }) {
  const safeProducts = Array.isArray(products) ? products : [];
  const categoriesList = [
    {
      id: 'Electronics',
      name: 'Electronics & Gadgets',
      count: safeProducts.filter(p => p && p.category === 'Electronics').length,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
      icon: Smartphone,
      desc: 'Headphones, Smartwatches, TVs, Webcams, Power Banks & Keyboards'
    },
    {
      id: 'Fashion',
      name: 'Fashion & Accessories',
      count: safeProducts.filter(p => p && p.category === 'Fashion').length,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80',
      icon: Shirt,
      desc: 'Backpacks, Wallets, Sunglasses, Jackets & Apparel'
    },
    {
      id: 'Home & Kitchen',
      name: 'Home & Kitchen Essentials',
      count: safeProducts.filter(p => p && p.category === 'Home & Kitchen').length,
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80',
      icon: Home,
      desc: 'Espresso Machines, Air Purifiers, Ceramic Drippers & Cookware Sets'
    },
    {
      id: 'Furniture',
      name: 'Modern Furniture & Lighting',
      count: safeProducts.filter(p => p && p.category === 'Furniture').length,
      image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?w=600&auto=format&fit=crop&q=80',
      icon: Armchair,
      desc: 'Ergonomic Office Chairs, Velvet Armchairs & Nordic Wooden Floor Lamps'
    }
  ];

  return (
    <div className="container animate-fade" style={{ padding: '2.5rem 1.25rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Browse Product Categories</h1>
        <p style={{ color: 'var(--text-muted)' }}>Explore our curated inventory across 4 major departments</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {categoriesList.map(cat => {
          const Icon = cat.icon;
          return (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-sm)',
                cursor: 'pointer',
                transition: 'all var(--transition-normal)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              }}
            >
              <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
                <img src={cat.image} alt={cat.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span className="badge badge-primary" style={{ position: 'absolute', top: '12px', right: '12px' }}>
                  {cat.count} Products
                </span>
              </div>

              <div style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
                  <Icon size={20} color="var(--primary)" />
                  <h3 style={{ fontSize: '1.15rem' }}>{cat.name}</h3>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem', height: '2.4em', overflow: 'hidden' }}>
                  {cat.desc}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)' }}>
                  <span>Explore {cat.id}</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
