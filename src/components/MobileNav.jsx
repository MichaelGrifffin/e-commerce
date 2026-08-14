import React from 'react';
import { Home, ShoppingBag, Grid, Heart, Package, LayoutDashboard, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function MobileNav({ activeTab, setActiveTab }) {
  const { user, setIsAuthModalOpen } = useAuth();
  const { wishlist, totalItemsCount, setIsCartDrawerOpen } = useCart();

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      height: 'var(--bottom-nav-height)',
      background: 'var(--bg-glass)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderTop: '1px solid var(--border-color)',
      display: 'flex',
      alignItems: 'center',
      justify: 'space-around',
      zIndex: 950,
      padding: '0 0.25rem'
    }}>
      <button
        onClick={() => setActiveTab('home')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '3px',
          color: activeTab === 'home' ? 'var(--primary)' : 'var(--text-muted)',
          fontSize: '0.7rem',
          fontWeight: activeTab === 'home' ? 700 : 500
        }}
      >
        <Home size={18} />
        <span>Home</span>
      </button>

      <button
        onClick={() => setActiveTab('shop')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '3px',
          color: activeTab === 'shop' ? 'var(--primary)' : 'var(--text-muted)',
          fontSize: '0.7rem',
          fontWeight: activeTab === 'shop' ? 700 : 500
        }}
      >
        <ShoppingBag size={18} />
        <span>Shop</span>
      </button>

      <button
        onClick={() => setActiveTab('categories')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '3px',
          color: activeTab === 'categories' ? 'var(--primary)' : 'var(--text-muted)',
          fontSize: '0.7rem',
          fontWeight: activeTab === 'categories' ? 700 : 500
        }}
      >
        <Grid size={18} />
        <span>Categories</span>
      </button>

      <button
        onClick={() => setActiveTab('wishlist')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '3px',
          color: activeTab === 'wishlist' ? 'var(--primary)' : 'var(--text-muted)',
          fontSize: '0.7rem',
          fontWeight: activeTab === 'wishlist' ? 700 : 500,
          position: 'relative'
        }}
      >
        <Heart size={18} color={wishlist.length > 0 ? "var(--danger)" : "currentColor"} />
        <span>Wishlist</span>
      </button>

      <button
        onClick={() => setActiveTab('orders')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '3px',
          color: activeTab === 'orders' ? 'var(--primary)' : 'var(--text-muted)',
          fontSize: '0.7rem',
          fontWeight: activeTab === 'orders' ? 700 : 500
        }}
      >
        <Package size={18} />
        <span>Orders</span>
      </button>

      {user?.role === 'admin' && (
        <button
          onClick={() => setActiveTab('admin')}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '3px',
            color: activeTab === 'admin' ? 'var(--warning)' : 'var(--text-muted)',
            fontSize: '0.7rem',
            fontWeight: activeTab === 'admin' ? 700 : 500
          }}
        >
          <LayoutDashboard size={18} />
          <span>Admin</span>
        </button>
      )}

      <button
        onClick={() => user ? setActiveTab('profile') : setIsAuthModalOpen(true)}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '3px',
          color: activeTab === 'profile' ? 'var(--primary)' : 'var(--text-muted)',
          fontSize: '0.7rem',
          fontWeight: activeTab === 'profile' ? 700 : 500
        }}
      >
        <User size={18} />
        <span>Profile</span>
      </button>
    </nav>
  );
}
