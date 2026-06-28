import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import useCart from '../hooks/useCart';
import formatPrice from '../utils/formatPrice';

export const CartDrawer = () => {
  const { cart, subtotal, updateQuantity, removeFromCart, isCartOpen, setIsCartOpen } = useCart();
  const navigate = useNavigate();
  const drawerRef = useRef(null);

  // Close drawer on escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    if (isCartOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden'; // Lock main page scroll
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  const handleViewCartClick = () => {
    setIsCartOpen(false);
    navigate('/cart');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-fade-in">
      {/* Backdrop overlay */}
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-xs transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer Panel */}
      <div
        ref={drawerRef}
        className="relative w-full max-w-md h-full bg-brand-bg border-l border-brand-border shadow-2xl flex flex-col z-10 animate-slide-in-right"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-6 border-b border-brand-border">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold tracking-tight text-brand-text">Shopping Cart</h2>
            <span className="bg-primary/10 text-primary text-xs font-semibold px-2 py-0.5 rounded-full">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1 rounded-full text-brand-muted hover:text-brand-text hover:bg-brand-surface transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Drawer Body (Items List) */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-brand-surface flex items-center justify-center text-brand-muted">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-brand-text">Your cart is empty</h3>
                <p className="text-sm text-brand-muted mt-1">Add items to get started on your looks.</p>
              </div>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('/products');
                }}
                className="px-6 py-2 bg-brand-text text-brand-bg font-semibold rounded-xs hover:bg-primary hover:text-white transition-colors cursor-pointer text-sm"
              >
                Browse Products
              </button>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-4 border-b border-brand-border/40 pb-4 last:border-0 last:pb-0">
                <img
                  src={item.images[0]}
                  alt={item.title}
                  className="w-20 h-24 object-cover bg-brand-surface rounded-xs border border-brand-border/50"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between">
                      <h4 className="text-sm font-semibold text-brand-text line-clamp-1 hover:text-primary cursor-pointer" onClick={() => { setIsCartOpen(false); navigate(`/products/${item.id}`); }}>
                        {item.title}
                      </h4>
                      <p className="text-sm font-semibold text-brand-text ml-2">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                    <div className="flex gap-2 mt-1 text-xs text-brand-muted">
                      <span>Size: <strong className="text-brand-text">{item.selectedSize}</strong></span>
                      <span>•</span>
                      <span>Color: <strong className="text-brand-text">{item.selectedColor}</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-brand-border rounded-xs bg-brand-surface">
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                        className="p-1 px-2 hover:text-primary transition-colors cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-semibold text-brand-text">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                        className="p-1 px-2 hover:text-primary transition-colors cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Remove button */}
                    <button
                      onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                      className="p-1.5 text-brand-muted hover:text-danger hover:bg-danger/10 rounded-full transition-all cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {cart.length > 0 && (
          <div className="border-t border-brand-border bg-brand-surface p-6 space-y-4">
            <div className="flex justify-between items-center text-brand-text">
              <span className="text-sm font-medium">Subtotal</span>
              <span className="text-lg font-bold text-primary">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-xs text-brand-muted">
              Shipping & taxes calculated at checkout. Free shipping on orders over $150.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={handleViewCartClick}
                className="w-full py-3 border border-brand-border text-brand-text bg-brand-bg font-semibold rounded-xs hover:border-brand-text transition-colors cursor-pointer text-center text-sm"
              >
                View Cart
              </button>
              <button
                onClick={handleCheckoutClick}
                className="w-full py-3 bg-primary text-white font-semibold rounded-xs hover:bg-primary-hover transition-colors shadow-xs hover:shadow-md cursor-pointer text-center text-sm"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
