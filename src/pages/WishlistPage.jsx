import React from 'react';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function WishlistPage({ onNavigateShop, onSelectProduct }) {
  const { wishlist, toggleWishlist, addToCart } = useCart();

  return (
    <div className="container animate-fade" style={{ padding: '2.5rem 1.25rem' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>My Saved Wishlist ({wishlist.length})</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Items you've saved for later</p>
        </div>

        {wishlist.length > 0 && (
          <button onClick={onNavigateShop} className="btn btn-outline btn-sm">
            <span>Continue Shopping</span>
            <ArrowRight size={16} />
          </button>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
          <div style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: 'var(--danger-light)',
            color: 'var(--danger)',
            display: 'inline-flex',
            alignItems: 'center',
            justify: 'center',
            marginBottom: '1rem'
          }}>
            <Heart size={36} fill="var(--danger)" />
          </div>
          <h2>Your Wishlist is Empty</h2>
          <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0 1.5rem 0' }}>
            Explore our shop catalog and click the heart icon on any product to save it here!
          </p>
          <button onClick={onNavigateShop} className="btn btn-primary btn-lg">
            Explore Products
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {wishlist.map(product => (
            <div 
              key={product.id}
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <div style={{ position: 'relative', height: '200px', background: 'var(--bg-tertiary)' }}>
                <img src={product.image} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <button
                  onClick={() => toggleWishlist(product)}
                  className="btn-icon"
                  style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: 'var(--bg-glass)',
                    color: 'var(--danger)'
                  }}
                  title="Remove from wishlist"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3 onClick={() => onSelectProduct(product)} style={{ fontSize: '1rem', cursor: 'pointer', marginBottom: '0.5rem' }}>
                  {product.title}
                </h3>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '1rem' }}>
                  ₹{product.price.toLocaleString('en-IN')}
                </div>

                <button
                  onClick={() => {
                    addToCart(product);
                    toggleWishlist(product);
                  }}
                  className="btn btn-primary btn-sm"
                  style={{ marginTop: 'auto', width: '100%' }}
                >
                  <ShoppingBag size={16} />
                  <span>Move to Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
