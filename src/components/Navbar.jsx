import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Sun, 
  Moon, 
  User, 
  Heart, 
  Package, 
  LayoutDashboard, 
  Grid,
  Home,
  X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar({ activeTab, setActiveTab, searchQuery, setSearchQuery, products = [] }) {
  const { user, logout, setIsAuthModalOpen } = useAuth();
  const { totalItemsCount, wishlist, setIsCartDrawerOpen } = useCart();
  const { theme, toggleTheme } = useTheme();

  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Search predictions
  const searchResults = searchQuery.trim() !== '' 
    ? products.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 5)
    : [];

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.trim() !== '' && activeTab !== 'shop') {
      setActiveTab('shop');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      if (activeTab !== 'shop') setActiveTab('shop');
      e.target.blur();
      setIsSearchFocused(false);
    }
  };

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 900,
      background: '#ffffff',
      borderBottom: '1px solid var(--border-color)',
      boxShadow: 'var(--shadow-sm)',
      transition: 'all var(--transition-normal)'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justify: 'space-between',
        height: '72px',
        gap: '1rem'
      }}>
        
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div 
            onClick={() => setActiveTab('home')}
            style={{
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              textDecoration: 'none'
            }}
          >
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justify: 'center',
              color: '#ffffff',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <ShoppingBag size={22} />
            </div>
            <div>
              <span style={{
                fontSize: '1.35rem',
                fontWeight: 800,
                fontFamily: 'var(--font-heading)',
                color: 'var(--primary)',
                letterSpacing: '-0.03em'
              }}>
                ShopNexus
              </span>
            </div>
          </div>
        </div>

        {/* Search Bar with Autocomplete & Auto-Tab Navigation */}
        <div style={{
          flex: 1,
          maxWidth: '420px',
          position: 'relative'
        }}>
          <div style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center'
          }}>
            <Search size={18} style={{ position: 'absolute', left: '14px', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search products, brands, categories..."
              value={searchQuery}
              onChange={handleSearchChange}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 250)}
              style={{
                width: '100%',
                paddingLeft: '42px',
                paddingRight: '36px',
                height: '42px',
                fontSize: '0.9rem',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'var(--bg-tertiary)',
                border: '1px solid var(--border-color)'
              }}
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                style={{ position: 'absolute', right: '12px', color: 'var(--text-muted)' }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Autocomplete Dropdown */}
          {isSearchFocused && searchResults.length > 0 && (
            <div className="animate-scale" style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              left: 0,
              right: 0,
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-lg)',
              padding: '0.5rem 0',
              zIndex: 1000
            }}>
              {searchResults.map(item => (
                <div
                  key={item.id}
                  onMouseDown={() => {
                    setSearchQuery(item.title);
                    setActiveTab('shop');
                    setIsSearchFocused(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '8px 16px',
                    cursor: 'pointer',
                    transition: 'background var(--transition-fast)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-tertiary)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <img src={item.image} alt={item.title} style={{ width: '36px', height: '36px', borderRadius: '4px', objectFit: 'cover' }} />
                  <div style={{ flex: 1, overflow: 'hidden' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 700 }}>
                      ₹{item.price.toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Main Desktop Navigation Items */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          
          <button
            onClick={() => setActiveTab('home')}
            className={`btn btn-sm ${activeTab === 'home' ? 'btn-primary' : 'btn-secondary'}`}
          >
            <Home size={16} />
            <span>Home</span>
          </button>

          <button
            onClick={() => setActiveTab('shop')}
            className={`btn btn-sm ${activeTab === 'shop' ? 'btn-primary' : 'btn-secondary'}`}
          >
            <ShoppingBag size={16} />
            <span>Shop</span>
          </button>

          <button
            onClick={() => setActiveTab('categories')}
            className={`btn btn-sm ${activeTab === 'categories' ? 'btn-primary' : 'btn-secondary'}`}
          >
            <Grid size={16} />
            <span>Categories</span>
          </button>

          <button
            onClick={() => setActiveTab('wishlist')}
            className={`btn btn-sm ${activeTab === 'wishlist' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ position: 'relative' }}
          >
            <Heart size={16} color={wishlist.length > 0 ? "var(--danger)" : "currentColor"} />
            <span>Wishlist</span>
            {wishlist.length > 0 && (
              <span className="badge badge-danger" style={{ fontSize: '0.65rem', padding: '0.1rem 0.35rem' }}>
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`btn btn-sm ${activeTab === 'orders' ? 'btn-primary' : 'btn-secondary'}`}
          >
            <Package size={16} />
            <span>My Orders</span>
          </button>

          {/* Admin Panel Link visible strictly to admin */}
          {user?.role === 'admin' && (
            <button
              onClick={() => setActiveTab('admin')}
              className={`btn btn-sm ${activeTab === 'admin' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ background: activeTab === 'admin' ? 'var(--accent)' : undefined }}
            >
              <LayoutDashboard size={16} />
              <span>Admin Panel</span>
            </button>
          )}

        </nav>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="btn btn-secondary btn-icon"
            title="Toggle Light/Dark Theme"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Cart Icon */}
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="btn btn-accent btn-icon"
            style={{ position: 'relative' }}
            title="Shopping Cart"
          >
            <ShoppingBag size={18} />
            {totalItemsCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                background: 'var(--danger)',
                color: '#ffffff',
                fontSize: '0.7rem',
                fontWeight: 800,
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justify: 'center',
                border: '2px solid var(--bg-secondary)'
              }}>
                {totalItemsCount}
              </span>
            )}
          </button>

          {/* User Account / Profile */}
          {user ? (
            <button
              onClick={() => setActiveTab('profile')}
              style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'transparent' }}
            >
              <img 
                src={user.avatar} 
                alt={user.name} 
                style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--accent)' }} 
              />
            </button>
          ) : (
            <button onClick={() => setIsAuthModalOpen(true)} className="btn btn-primary btn-sm">
              <User size={16} />
              <span>Login</span>
            </button>
          )}

        </div>
      </div>
    </header>
  );
}
