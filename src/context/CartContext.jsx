import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const CartContext = createContext();

export function CartProvider({ children }) {
  const { showToast } = useToast();

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('shopnexus_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Error parsing shopnexus_cart:', e);
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('shopnexus_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Error parsing shopnexus_wishlist:', e);
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('shopnexus_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('shopnexus_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Add item to cart
  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existingIdx = prevCart.findIndex(item => item.id === product.id);
      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += quantity;
        return updated;
      }
      return [...prevCart, { ...product, quantity }];
    });
    showToast(`Added "${product.title}" to cart!`, 'success');
  };

  // Update quantity
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => item.id === productId ? { ...item, quantity: newQuantity } : item));
  };

  // Remove item
  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
    showToast('Item removed from cart', 'info');
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  // Wishlist toggle
  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) {
        showToast(`Removed from wishlist`, 'info');
        return prev.filter(item => item.id !== product.id);
      } else {
        showToast(`Added "${product.title}" to wishlist!`, 'success');
        return [...prev, product];
      }
    });
  };

  // Apply Coupon
  const applyCoupon = (code) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'SAVE500') {
      setAppliedCoupon({ code: 'SAVE500', type: 'fixed', value: 500 });
      showToast('₹500 Discount Coupon Applied!', 'success');
      return true;
    } else if (clean === 'WELCOME200') {
      setAppliedCoupon({ code: 'WELCOME200', type: 'fixed', value: 200 });
      showToast('₹200 Off Coupon Applied!', 'success');
      return true;
    } else if (clean === 'SAVE10') {
      setAppliedCoupon({ code: 'SAVE10', type: 'percentage', value: 10 });
      showToast('10% Discount Coupon Applied!', 'success');
      return true;
    } else {
      showToast('Invalid coupon code. Try SAVE500, WELCOME200, or SAVE10', 'error');
      return false;
    }
  };

  // Subtotal calculation in INR
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // Discount calculation
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === 'percentage') {
      discountAmount = (subtotal * appliedCoupon.value) / 100;
    } else if (appliedCoupon.type === 'fixed') {
      discountAmount = Math.min(subtotal, appliedCoupon.value);
    }
  }

  // Shipping (Free over ₹999)
  const shippingFee = subtotal > 999 || subtotal === 0 ? 0 : 99;

  // GST / Tax (18%)
  const taxAmount = (subtotal - discountAmount) * 0.18;

  // Grand Total
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee + taxAmount);

  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cart,
      wishlist,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      appliedCoupon,
      applyCoupon,
      subtotal,
      discountAmount,
      shippingFee,
      taxAmount,
      grandTotal,
      totalItemsCount,
      isCartDrawerOpen,
      setIsCartDrawerOpen
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
