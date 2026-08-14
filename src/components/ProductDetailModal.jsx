import React, { useState } from 'react';
import { X, Star, ShoppingBag, Truck, ShieldCheck, Plus, Minus, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductDetailModal({ product, onClose }) {
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specs'); // 'specs' or 'reviews'
  
  // Reviews state
  const [reviews, setReviews] = useState([
    { id: 1, name: 'Rohan Sharma', rating: 5, comment: 'Awesome quality and super fast delivery across India!', date: '2 days ago' },
    { id: 2, name: 'Priya Patel', rating: 4, comment: 'Great build quality and very comfortable to use.', date: '1 week ago' }
  ]);
  const [newComment, setNewComment] = useState('');

  if (!product) return null;

  const isWishlisted = wishlist.some(item => item.id === product.id);

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setReviews([
      { id: Date.now(), name: 'You (Verified Buyer)', rating: 5, comment: newComment, date: 'Just now' },
      ...reviews
    ]);
    setNewComment('');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content animate-scale" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '800px', padding: 0, overflow: 'hidden' }}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            zIndex: 10,
            background: 'var(--bg-glass)',
            backdropFilter: 'blur(8px)',
            borderRadius: '50%',
            padding: '8px',
            color: 'var(--text-main)',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <X size={20} />
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
          
          {/* Left: Product Image */}
          <div style={{ background: 'var(--bg-tertiary)', padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img 
              src={product.image} 
              alt={product.title} 
              style={{ width: '100%', maxHeight: '360px', objectFit: 'contain', borderRadius: 'var(--radius-md)' }} 
            />
          </div>

          {/* Right: Product Meta Info */}
          <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>
              {product.category}
            </span>

            <h2 style={{ fontSize: '1.4rem', margin: '0.5rem 0' }}>{product.title}</h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Star size={16} fill="#f59e0b" color="#f59e0b" />
                <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{product.rating}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>({product.reviewCount} reviews)</span>
              </div>
              <span style={{ color: 'var(--border-color)' }}>|</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--success)' }}>
                ✓ In Stock ({product.stock} units)
              </span>
            </div>

            {/* Price in INR (₹) */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '1rem' }}>
              <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && (
                <span style={{ fontSize: '1rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              {product.description}
            </p>

            {/* Quantity Selector & Action Buttons */}
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ padding: '8px 12px', color: 'var(--text-muted)' }}
                >
                  <Minus size={16} />
                </button>
                <span style={{ padding: '0 12px', fontWeight: 700, fontSize: '0.95rem' }}>{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  style={{ padding: '8px 12px', color: 'var(--text-muted)' }}
                >
                  <Plus size={16} />
                </button>
              </div>

              <button 
                onClick={() => {
                  addToCart(product, quantity);
                  onClose();
                }}
                className="btn btn-primary btn-lg" 
                style={{ flex: 1 }}
              >
                <ShoppingBag size={18} />
                <span>Add to Cart</span>
              </button>

              <button 
                onClick={() => toggleWishlist(product)}
                className="btn btn-secondary btn-icon"
                style={{ padding: '12px' }}
              >
                <Heart size={20} fill={isWishlisted ? "var(--danger)" : "none"} color={isWishlisted ? "var(--danger)" : "var(--text-muted)"} />
              </button>
            </div>

            {/* Perks & Guarantees */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.8rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Truck size={16} color="var(--primary)" />
                <span>Free Express Shipping over ₹999</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={16} color="var(--success)" />
                <span>1 Year Warranty & Easy Returns</span>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Tabbed Area (Specifications vs Reviews) */}
        <div style={{ borderTop: '1px solid var(--border-color)', background: 'var(--bg-secondary)', padding: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1rem' }}>
            <button
              onClick={() => setActiveTab('specs')}
              style={{
                paddingBottom: '0.5rem',
                fontWeight: 700,
                fontSize: '0.9rem',
                color: activeTab === 'specs' ? 'var(--primary)' : 'var(--text-muted)',
                borderBottom: activeTab === 'specs' ? '2px solid var(--primary)' : 'none'
              }}
            >
              Specifications
            </button>

            <button
              onClick={() => setActiveTab('reviews')}
              style={{
                paddingBottom: '0.5rem',
                fontWeight: 700,
                fontSize: '0.9rem',
                color: activeTab === 'reviews' ? 'var(--primary)' : 'var(--text-muted)',
                borderBottom: activeTab === 'reviews' ? '2px solid var(--primary)' : 'none'
              }}
            >
              Customer Reviews ({reviews.length})
            </button>
          </div>

          {activeTab === 'specs' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
              {product.specs && Object.entries(product.specs).map(([key, val]) => (
                <div key={key} style={{ background: 'var(--bg-tertiary)', padding: '10px 14px', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{key}</div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-main)' }}>{val}</div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div>
              <form onSubmit={handleAddReview} style={{ display: 'flex', gap: '8px', marginBottom: '1.25rem' }}>
                <input
                  type="text"
                  placeholder="Share your review or feedback..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  style={{ flex: 1 }}
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Submit Review
                </button>
              </form>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {reviews.map(r => (
                  <div key={r.id} style={{ background: 'var(--bg-tertiary)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{r.name}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{r.date}</span>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-main)' }}>{r.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
