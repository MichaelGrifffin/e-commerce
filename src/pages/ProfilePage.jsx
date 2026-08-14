import React from 'react';
import { User, Mail, Phone, LogOut, Package, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function ProfilePage({ onNavigateOrders, onNavigateWishlist }) {
  const { user, logout, setIsAuthModalOpen } = useAuth();
  const { wishlist } = useCart();

  if (!user) {
    return (
      <div className="container animate-fade" style={{ padding: '4rem 1.25rem', textAlign: 'center' }}>
        <h2>You are not logged in</h2>
        <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0 1.5rem 0' }}>
          Log in or create an account using your Email or Mobile Phone Number to access your profile.
        </p>
        <button onClick={() => setIsAuthModalOpen(true)} className="btn btn-primary btn-lg">
          Login / Sign Up
        </button>
      </div>
    );
  }

  return (
    <div className="container animate-fade" style={{ padding: '2.5rem 1.25rem', maxWidth: '800px' }}>
      
      {/* Profile Card */}
      <div style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-lg)',
        padding: '2rem',
        boxShadow: 'var(--shadow-md)',
        marginBottom: '2rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
          <img 
            src={user.avatar} 
            alt={user.name} 
            style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--accent)' }} 
          />

          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 style={{ fontSize: '1.6rem' }}>{user.name}</h1>
              <span className={`badge ${user.role === 'admin' ? 'badge-warning' : 'badge-primary'}`}>
                {user.role === 'admin' ? 'Admin' : 'Customer'}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
              {user.email && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Mail size={16} color="var(--accent)" />
                  <span>{user.email}</span>
                </div>
              )}
              {user.phone && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Phone size={16} color="var(--accent)" />
                  <span>{user.phone}</span>
                </div>
              )}
            </div>
          </div>

          <button onClick={logout} className="btn btn-secondary btn-sm" style={{ color: 'var(--danger)' }}>
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>

        {/* Quick Links */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div 
            onClick={onNavigateOrders}
            style={{ background: 'var(--bg-tertiary)', padding: '1.25rem', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', fontWeight: 700 }}>
              <Package size={20} color="var(--accent)" />
              <span>My Orders</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Track active shipments & invoices</p>
          </div>

          <div 
            onClick={onNavigateWishlist}
            style={{ background: 'var(--bg-tertiary)', padding: '1.25rem', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', fontWeight: 700 }}>
              <Heart size={20} color="var(--danger)" />
              <span>Wishlist ({wishlist.length})</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Saved products list</p>
          </div>
        </div>

      </div>

    </div>
  );
}
