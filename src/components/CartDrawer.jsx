import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Tag, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer({ onProceedCheckout }) {
  const { 
    cart, 
    updateQuantity, 
    removeFromCart, 
    subtotal, 
    discountAmount, 
    shippingFee, 
    taxAmount, 
    grandTotal, 
    appliedCoupon, 
    applyCoupon,
    isCartDrawerOpen,
    setIsCartDrawerOpen
  } = useCart();

  const [couponCode, setCouponCode] = useState('');

  if (!isCartDrawerOpen) return null;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponCode) return;
    applyCoupon(couponCode);
  };

  return (
    <div className="drawer-overlay" onClick={() => setIsCartDrawerOpen(false)}>
      <div className="drawer-content" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div style={{
          padding: '1.25rem',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justify: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingBag size={20} color="var(--primary)" />
            <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Shopping Cart ({cart.length})</h2>
          </div>
          <button onClick={() => setIsCartDrawerOpen(false)} style={{ color: 'var(--text-muted)' }}>
            <X size={22} />
          </button>
        </div>

        {/* Cart Items List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', margin: 'auto', padding: '2rem 1rem' }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'var(--bg-tertiary)',
                display: 'inline-flex',
                alignItems: 'center',
                justify: 'center',
                color: 'var(--text-muted)',
                marginBottom: '1rem'
              }}>
                <ShoppingBag size={32} />
              </div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Your cart is empty</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Explore our catalog and add items to your cart!
              </p>
              <button 
                onClick={() => setIsCartDrawerOpen(false)}
                className="btn btn-primary"
              >
                Browse Products
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div 
                key={item.id}
                style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '12px',
                  background: 'var(--bg-tertiary)',
                  borderRadius: 'var(--radius-md)',
                  alignItems: 'center'
                }}
              >
                <img src={item.image} alt={item.title} style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                
                <div style={{ flex: 1, overflow: 'hidden' }}>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.title}
                  </h4>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)', margin: '4px 0' }}>
                    ₹{item.price.toLocaleString('en-IN')}
                  </div>

                  {/* Quantity controls */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)' }}>
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ padding: '2px 8px', color: 'var(--text-muted)' }}>
                        <Minus size={14} />
                      </button>
                      <span style={{ padding: '0 8px', fontSize: '0.8rem', fontWeight: 700 }}>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ padding: '2px 8px', color: 'var(--text-muted)' }}>
                        <Plus size={14} />
                      </button>
                    </div>

                    <button 
                      onClick={() => removeFromCart(item.id)}
                      style={{ color: 'var(--danger)', opacity: 0.8 }}
                      title="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div style={{ textAlign: 'right', fontWeight: 700, fontSize: '0.9rem' }}>
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Order Summary */}
        {cart.length > 0 && (
          <div style={{ padding: '1.25rem', borderTop: '1px solid var(--border-color)', background: 'var(--bg-secondary)' }}>
            
            {/* Coupon Code Section */}
            <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
              <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center' }}>
                <Tag size={16} style={{ position: 'absolute', left: '10px', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  placeholder="Coupon code (e.g. SAVE500)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  style={{ width: '100%', paddingLeft: '34px', fontSize: '0.85rem', height: '36px' }}
                />
              </div>
              <button type="submit" className="btn btn-secondary btn-sm">
                Apply
              </button>
            </form>

            {/* Breakdown in INR */}
            <div style={{ fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>

              {discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)' }}>
                  <span>Discount ({appliedCoupon?.code})</span>
                  <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Estimated Shipping</span>
                <span>{shippingFee === 0 ? 'FREE' : `₹${shippingFee.toLocaleString('en-IN')}`}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>GST (18%)</span>
                <span>₹{taxAmount.toLocaleString('en-IN')}</span>
              </div>

              <div style={{
                display: 'flex',
                justify: 'space-between',
                fontSize: '1.1rem',
                fontWeight: 800,
                color: 'var(--text-main)',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '8px',
                marginTop: '4px'
              }}>
                <span>Total</span>
                <span style={{ color: 'var(--primary)' }}>₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => {
                setIsCartDrawerOpen(false);
                onProceedCheckout();
              }}
              className="btn btn-primary btn-lg"
              style={{ width: '100%' }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>

          </div>
        )}

      </div>
    </div>
  );
}
