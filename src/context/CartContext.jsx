import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity = 1, size = 'M', color = 'Sand') => {
    setCart((prevCart) => {
      // Find if item with same ID, size, and color already exists
      const existingItemIndex = prevCart.findIndex(
        (item) => item.id === product.id && item.selectedSize === size && item.selectedColor === color
      );

      // Open drawer on add
      setIsCartOpen(true);

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        toast.success(`Updated ${product.title} quantity in cart!`, {
          icon: '✨',
          style: {
            background: 'var(--brand-surface)',
            color: 'var(--brand-text)',
            border: '1px solid var(--brand-border)',
          },
        });
        return newCart;
      } else {
        toast.success(`Added ${product.title} to cart!`, {
          icon: '👜',
          style: {
            background: 'var(--brand-surface)',
            color: 'var(--brand-text)',
            border: '1px solid var(--brand-border)',
          },
        });
        return [...prevCart, { ...product, quantity, selectedSize: size, selectedColor: color }];
      }
    });
  };

  const removeFromCart = (productId, size, color) => {
    setCart((prevCart) => {
      const itemToRemove = prevCart.find(
        (item) => item.id === productId && item.selectedSize === size && item.selectedColor === color
      );
      if (itemToRemove) {
        toast.error(`Removed ${itemToRemove.title} from cart`, {
          style: {
            background: 'var(--brand-surface)',
            color: 'var(--brand-text)',
            border: '1px solid var(--brand-border)',
          },
        });
      }
      return prevCart.filter(
        (item) => !(item.id === productId && item.selectedSize === size && item.selectedColor === color)
      );
    });
  };

  const updateQuantity = (productId, size, color, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId && item.selectedSize === size && item.selectedColor === color
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const shipping = subtotal > 150 ? 0 : subtotal === 0 ? 0 : 15; // Free shipping over $150
  const tax = subtotal * 0.08; // 8% sales tax
  const total = subtotal + shipping + tax;

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        subtotal,
        shipping,
        tax,
        total,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
