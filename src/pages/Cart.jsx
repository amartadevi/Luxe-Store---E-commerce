import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import useCart from '../hooks/useCart';
import formatPrice from '../utils/formatPrice';
import toast from 'react-hot-toast';

export const Cart = () => {
  const { cart, subtotal, shipping, tax, total, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  // Coupon promo code state
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0); // in percentage
  const [appliedPromo, setAppliedPromo] = useState('');

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'EMBER20') {
      setDiscount(20);
      setAppliedPromo('EMBER20');
      setPromoCode('');
      toast.success('Promo code EMBER20 (20% Off) applied successfully!', {
        icon: '🎟️',
        style: {
          background: 'var(--brand-surface)',
          color: 'var(--brand-text)',
          border: '1px solid var(--brand-border)',
        },
      });
    } else {
      toast.error('Invalid promo code. Try EMBER20', {
        style: {
          background: 'var(--brand-surface)',
          color: 'var(--brand-text)',
          border: '1px solid var(--brand-border)',
        },
      });
    }
  };

  // Calculate values with discount
  const discountSavings = subtotal * (discount / 100);
  const discountedSubtotal = subtotal - discountSavings;
  const finalTax = discountedSubtotal * 0.08; // 8% sales tax
  const finalTotal = discountedSubtotal + shipping + finalTax;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-brand-surface flex items-center justify-center text-brand-muted mx-auto">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div className="max-w-sm mx-auto space-y-2">
          <h2 className="text-2xl font-bold text-brand-text">Your cart is empty</h2>
          <p className="text-sm text-brand-muted">Looks like you haven't added anything to your cart yet. Let's find some lookbook essentials.</p>
        </div>
        <Link
          to="/products"
          className="inline-block px-8 py-3 bg-brand-text text-brand-bg font-semibold rounded-xs hover:bg-primary hover:text-white transition-colors cursor-pointer text-sm"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Title */}
      <div className="border-b border-brand-border/40 pb-6 text-left">
        <h1 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-brand-text">Shopping Cart</h1>
      </div>

      {/* Cart Layout split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        
        {/* Cart items list column */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                className="flex flex-col sm:flex-row gap-4 p-4 border border-brand-border/40 rounded-xs bg-brand-surface/20 hover:border-brand-border transition-colors justify-between items-stretch"
              >
                {/* Thumb + Title */}
                <div className="flex gap-4">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-20 h-26 object-cover bg-brand-surface rounded-xs border border-brand-border/50 shrink-0"
                  />
                  <div className="flex flex-col justify-between text-left">
                    <div>
                      <h3 className="font-semibold text-brand-text text-base hover:text-primary transition-colors">
                        <Link to={`/products/${item.id}`}>{item.title}</Link>
                      </h3>
                      <div className="flex gap-2.5 mt-1.5 text-xs text-brand-muted">
                        <span>Size: <strong className="text-brand-text font-bold">{item.selectedSize}</strong></span>
                        <span>•</span>
                        <span>Color: <strong className="text-brand-text font-bold">{item.selectedColor}</strong></span>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-primary sm:hidden">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                </div>

                {/* Controls (Qty + Remove) */}
                <div className="flex sm:flex-col justify-between items-center sm:items-end gap-4 border-t sm:border-t-0 border-brand-border/40 pt-4 sm:pt-0">
                  <div className="hidden sm:block">
                    <span className="text-base font-bold text-brand-text">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                    <span className="text-xs text-brand-muted block text-right mt-0.5">
                      {formatPrice(item.price)} each
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Quantity selectors */}
                    <div className="flex items-center border border-brand-border rounded-xs bg-brand-surface">
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                        className="p-1.5 px-2.5 hover:text-primary transition-colors cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-sm font-semibold text-brand-text">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                        className="p-1.5 px-2.5 hover:text-primary transition-colors cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Trash remove button */}
                    <button
                      onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                      className="p-2 text-brand-muted hover:text-danger hover:bg-danger/10 rounded-full transition-all cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Continue shopping links */}
          <div className="flex justify-between items-center pt-2">
            <Link
              to="/products"
              className="text-sm font-semibold text-brand-muted hover:text-brand-text transition-colors flex items-center gap-1.5"
            >
              ← Continue Shopping
            </Link>
            
            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <div className="flex border border-brand-border rounded-xs bg-brand-surface overflow-hidden group focus-within:border-brand-text transition-colors">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Promo Code (EMBER20)"
                  className="bg-transparent border-0 outline-hidden py-2 px-3 text-xs text-brand-text uppercase font-bold placeholder-brand-muted w-44"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 bg-brand-text text-brand-bg hover:bg-primary hover:text-white text-xs uppercase font-bold rounded-xs cursor-pointer transition-colors"
              >
                Apply
              </button>
            </form>
          </div>

        </div>

        {/* Order Summary Side Card */}
        <div className="bg-brand-surface/40 border border-brand-border/60 rounded-xs p-6 space-y-6 text-left">
          <h2 className="text-lg font-bold uppercase tracking-wider text-brand-text">Order Summary</h2>
          
          <div className="space-y-3.5 text-sm">
            <div className="flex justify-between text-brand-muted">
              <span>Subtotal</span>
              <span className="font-semibold text-brand-text">{formatPrice(subtotal)}</span>
            </div>

            {/* Discount Section */}
            {appliedPromo && (
              <div className="flex justify-between text-primary font-semibold">
                <span className="flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  Promo ({appliedPromo})
                </span>
                <span>-{formatPrice(discountSavings)}</span>
              </div>
            )}

            <div className="flex justify-between text-brand-muted">
              <span>Shipping</span>
              <span className="font-semibold text-brand-text">
                {shipping === 0 ? 'FREE' : formatPrice(shipping)}
              </span>
            </div>

            <div className="flex justify-between text-brand-muted">
              <span>Tax (8%)</span>
              <span className="font-semibold text-brand-text">{formatPrice(finalTax)}</span>
            </div>

            <hr className="border-brand-border/40" />

            <div className="flex justify-between text-brand-text font-bold text-base">
              <span>Total</span>
              <span className="text-primary">{formatPrice(finalTotal)}</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="w-full py-3.5 bg-primary text-white font-bold text-xs uppercase tracking-widest rounded-xs hover:bg-primary-hover transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs hover:shadow-md"
          >
            Proceed to Checkout
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-[11px] text-brand-muted text-center leading-relaxed">
            By clicking Proceed to Checkout, you agree to our 30-day returns clause and store terms.
          </p>
        </div>

      </div>

    </div>
  );
};

export default Cart;
