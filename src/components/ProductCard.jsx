import React from 'react';
import { Star, Heart, ShoppingBag, Eye, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, onViewDetails }) {
  const { cart, addToCart, wishlist, toggleWishlist } = useCart();

  const isWishlisted = wishlist.some(item => item.id === product.id);
  const isInCart = cart.some(item => item.id === product.id);

  return (
    <div 
      className="animate-fade"
      style={{
        background: '#ffffff',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-sm)',
        transition: 'all var(--transition-normal)',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        e.currentTarget.style.borderColor = 'var(--accent)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
        e.currentTarget.style.borderColor = 'var(--border-color)';
      }}
    >
      {/* Large & Clean Product Image Container */}
      <div style={{ position: 'relative', width: '100%', height: '240px', overflow: 'hidden', background: '#f9fafb' }}>
        <img
          src={product.image}
          alt={product.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform var(--transition-normal)'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1.0)'}
        />

        {/* Badge */}
        {product.badge && (
          <span className="badge badge-primary" style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            boxShadow: 'var(--shadow-sm)'
          }}>
            {product.badge}
          </span>
        )}

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className="btn-icon"
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(8px)',
            color: isWishlisted ? 'var(--danger)' : 'var(--text-muted)',
            boxShadow: 'var(--shadow-sm)'
          }}
          title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={18} fill={isWishlisted ? "var(--danger)" : "none"} />
        </button>

        {/* Quick View Button */}
        <button
          onClick={() => onViewDetails(product)}
          className="btn btn-secondary btn-sm"
          style={{
            position: 'absolute',
            bottom: '12px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(8px)',
            fontSize: '0.8rem',
            color: 'var(--primary)',
            fontWeight: 600
          }}
        >
          <Eye size={14} />
          <span>Quick View</span>
        </button>
      </div>

      {/* Product Details */}
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {product.category}
        </span>

        <h3 
          onClick={() => onViewDetails(product)}
          style={{
            fontSize: '1rem',
            fontWeight: 700,
            lineHeight: 1.3,
            margin: '0.35rem 0 0.5rem 0',
            cursor: 'pointer',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            height: '2.6em'
          }}
        >
          {product.title}
        </h3>

        {/* Rating Stars & Stock */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Star size={15} fill="#f59e0b" color="#f59e0b" />
            <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{product.rating}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({product.reviewCount})</span>
          </div>

          <span style={{
            fontSize: '0.75rem',
            fontWeight: 600,
            color: product.stock > 0 ? 'var(--success)' : 'var(--danger)'
          }}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </span>
        </div>

        {/* Price & Add to Cart */}
        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
          <div>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)' }}>
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textDecoration: 'line-through', marginLeft: '6px' }}>
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <button
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
            className={`btn btn-sm ${isInCart ? 'btn-secondary' : 'btn-primary'}`}
          >
            {isInCart ? <Check size={16} color="var(--success)" /> : <ShoppingBag size={16} />}
            <span>{isInCart ? 'Added' : 'Add'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
