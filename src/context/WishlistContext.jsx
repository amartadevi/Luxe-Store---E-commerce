import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useCart } from './CartContext';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { addToCart } = useCart();
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some((item) => item.id === product.id);
      if (exists) {
        toast.success(`Removed ${product.title} from wishlist`, {
          icon: '🖤',
          style: {
            background: 'var(--brand-surface)',
            color: 'var(--brand-text)',
            border: '1px solid var(--brand-border)',
          },
        });
        return prevWishlist.filter((item) => item.id !== product.id);
      } else {
        toast.success(`Added ${product.title} to wishlist!`, {
          icon: '❤️',
          style: {
            background: 'var(--brand-surface)',
            color: 'var(--brand-text)',
            border: '1px solid var(--brand-border)',
          },
        });
        return [...prevWishlist, product];
      }
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  const moveToCart = (product, size = 'M', color = 'Sand') => {
    addToCart(product, 1, size, color);
    // Remove from wishlist
    setWishlist((prevWishlist) => prevWishlist.filter((item) => item.id !== product.id));
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist, moveToCart }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
