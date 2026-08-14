import React, { useState } from 'react';
import { X, CreditCard, Smartphone, ShieldCheck, MapPin, CheckCircle2, ArrowLeft, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function CheckoutModal({ isOpen, onClose, onOrderPlaced }) {
  const { user } = useAuth();
  const { cart, subtotal, discountAmount, shippingFee, taxAmount, grandTotal, clearCart } = useCart();
  const { showToast } = useToast();

  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment
  const [loading, setLoading] = useState(false);

  // Address State
  const [fullName, setFullName] = useState(user?.name || 'Alex Johnson');
  const [email, setEmail] = useState(user?.email || 'customer@store.com');
  const [phone, setPhone] = useState(user?.phone || '+919876543210');
  const [addressLine, setAddressLine] = useState('MG Road, Sector 14');
  const [city, setCity] = useState('Bengaluru');
  const [state, setState] = useState('Karnataka');
  const [postalCode, setPostalCode] = useState('560001');
  const [country, setCountry] = useState('India');

  // Payment Mode State
  const [paymentMethod, setPaymentMethod] = useState('UPI'); // 'UPI', 'Credit Card', 'Cash on Delivery'
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8892');
  const [upiId, setUpiId] = useState('alex@upi');

  if (!isOpen) return null;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);

    const orderData = {
      userId: user?.id || 'usr_guest',
      customerName: fullName,
      customerEmail: email,
      customerPhone: phone,
      items: cart.map(item => ({
        id: item.id,
        title: item.title,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      })),
      subtotal,
      discount: discountAmount,
      shipping: shippingFee,
      tax: taxAmount,
      total: grandTotal,
      paymentMethod,
      shippingAddress: {
        fullName,
        addressLine,
        city,
        state,
        postalCode,
        country
      }
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      const newOrder = await res.json();
      if (!res.ok) throw new Error(newOrder.error || 'Checkout failed');

      clearCart();
      showToast(`Order ${newOrder.id} placed successfully! 🎉`, 'success');
      onOrderPlaced(newOrder);
      onClose();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content animate-scale" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '640px', padding: '2rem' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem' }}>Checkout & Payment</h2>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Step {step} of 2 — {step === 1 ? 'Shipping Address' : 'Payment Method'}
            </span>
          </div>
          <button onClick={onClose} style={{ color: 'var(--text-muted)' }}>
            <X size={22} />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem' }}>
          <div style={{ flex: 1, height: '4px', background: 'var(--primary)', borderRadius: 'var(--radius-full)' }} />
          <div style={{ flex: 1, height: '4px', background: step >= 2 ? 'var(--primary)' : 'var(--border-color)', borderRadius: 'var(--radius-full)' }} />
        </div>

        {/* Step 1: Shipping Address Form */}
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>Full Name</label>
                <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} required style={{ width: '100%' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>Contact Phone</label>
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required style={{ width: '100%' }} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>Street Address</label>
              <input type="text" value={addressLine} onChange={(e) => setAddressLine(e.target.value)} required style={{ width: '100%' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>City</label>
                <input type="text" value={city} onChange={(e) => setCity(e.target.value)} required style={{ width: '100%' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>State</label>
                <input type="text" value={state} onChange={(e) => setState(e.target.value)} required style={{ width: '100%' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>PIN Code</label>
                <input type="text" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} required style={{ width: '100%' }} />
              </div>
            </div>

            <button 
              type="button" 
              onClick={() => setStep(2)} 
              className="btn btn-primary btn-lg" 
              style={{ width: '100%', marginTop: '1rem' }}
            >
              Continue to Payment
            </button>
          </div>
        )}

        {/* Step 2: Payment Options & Final Review */}
        {step === 2 && (
          <form onSubmit={handlePlaceOrder} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '8px' }}>Select Payment Method</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '10px' }}>
                {[
                  { id: 'UPI', label: 'UPI / QR Code', icon: Smartphone },
                  { id: 'Credit Card', label: 'Credit/Debit Card', icon: CreditCard },
                  { id: 'Cash on Delivery', label: 'Cash on Delivery', icon: CheckCircle2 }
                ].map(item => {
                  const Icon = item.icon;
                  const isSelected = paymentMethod === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPaymentMethod(item.id)}
                      style={{
                        padding: '12px',
                        borderRadius: 'var(--radius-md)',
                        border: `2px solid ${isSelected ? 'var(--primary)' : 'var(--border-color)'}`,
                        background: isSelected ? 'var(--primary-light)' : 'var(--bg-secondary)',
                        color: isSelected ? 'var(--primary)' : 'var(--text-main)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.8rem',
                        fontWeight: 600
                      }}
                    >
                      <Icon size={20} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {paymentMethod === 'UPI' && (
              <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: '4px' }}>UPI VPA ID (e.g. gpay / phonepe / Paytm)</label>
                <input type="text" value={upiId} onChange={(e) => setUpiId(e.target.value)} style={{ width: '100%' }} />
              </div>
            )}

            {paymentMethod === 'Credit Card' && (
              <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: '4px' }}>Card Number</label>
                <input type="text" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} style={{ width: '100%', marginBottom: '8px' }} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <input type="text" placeholder="MM/YY" defaultValue="12/28" />
                  <input type="password" placeholder="CVV" defaultValue="777" />
                </div>
              </div>
            )}

            {/* Order Total Banner in INR (₹) */}
            <div style={{
              background: 'var(--bg-tertiary)',
              padding: '1rem',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              justify: 'space-between',
              border: '1px solid var(--border-color)'
            }}>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Amount Payable</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary)' }}>
                  ₹{grandTotal.toLocaleString('en-IN')}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: 'var(--success)' }}>
                <Lock size={14} />
                <span>256-Bit SSL Encrypted</span>
              </div>
            </div>

            {/* Buttons */}
            <div style={{ display: 'flex', gap: '10px' }}>
              <button 
                type="button" 
                onClick={() => setStep(1)}
                className="btn btn-secondary"
              >
                <ArrowLeft size={16} />
                <span>Back</span>
              </button>

              <button 
                type="submit" 
                disabled={loading}
                className="btn btn-primary btn-lg" 
                style={{ flex: 1 }}
              >
                {loading ? 'Processing Order...' : `Pay & Place Order (₹${grandTotal.toLocaleString('en-IN')})`}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
