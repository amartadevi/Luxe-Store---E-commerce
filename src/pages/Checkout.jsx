import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Truck, CreditCard, ShieldCheck, Check, Info, Lock, ArrowRight } from 'lucide-react';
import useCart from '../hooks/useCart';
import formatPrice from '../utils/formatPrice';
import toast from 'react-hot-toast';

export const Checkout = () => {
  const { cart, total, shipping, tax, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  // Step state: 1 (Shipping), 2 (Payment), 3 (Confirmation)
  const [step, setStep] = useState(1);

  // Form States
  const [shippingForm, setShippingForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    country: 'United States',
    zipCode: '',
    phone: '',
  });

  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });

  const [orderNumber, setOrderNumber] = useState('');

  // Shipping validation
  const handleShippingSubmit = (e) => {
    e.preventDefault();
    const { firstName, lastName, email, address, city, zipCode } = shippingForm;
    if (!firstName || !lastName || !email || !address || !city || !zipCode) {
      toast.error('Please complete all required fields.', {
        style: {
          background: 'var(--brand-surface)',
          color: 'var(--brand-text)',
          border: '1px solid var(--brand-border)',
        },
      });
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      toast.error('Please enter a valid email address.', {
        style: {
          background: 'var(--brand-surface)',
          color: 'var(--brand-text)',
          border: '1px solid var(--brand-border)',
        },
      });
      return;
    }
    setStep(2); // Go to Payment
  };

  // Payment validation and submit order
  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    const { cardNumber, cardName, expiry, cvv } = paymentForm;
    if (!cardNumber || !cardName || !expiry || !cvv) {
      toast.error('Please complete card details.', {
        style: {
          background: 'var(--brand-surface)',
          color: 'var(--brand-text)',
          border: '1px solid var(--brand-border)',
        },
      });
      return;
    }

    // Submit order details to backend API
    fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        shippingAddress: shippingForm,
        items: cart,
        total: total,
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Order submission failed');
        return res.json();
      })
      .then((data) => {
        setOrderNumber(data.orderId);
        setStep(3); // Go to Success
        clearCart(); // Wipe cart
        toast.success('Order placed successfully!', {
          icon: '🎉',
          style: {
            background: 'var(--brand-surface)',
            color: 'var(--brand-text)',
            border: '1px solid var(--brand-border)',
          },
        });
      })
      .catch((err) => {
        console.error("Order submit API error", err);
        toast.error('Server error submitting order. Please try again.', {
          style: {
            background: 'var(--brand-surface)',
            color: 'var(--brand-text)',
            border: '1px solid var(--brand-border)',
          },
        });
      });
  };

  const handleShippingInput = (e) => {
    const { name, value } = e.target;
    setShippingForm(prev => ({ ...prev, [name]: value }));
  };

  const handlePaymentInput = (e) => {
    const { name, value } = e.target;
    
    // Format card number with spaces every 4 digits
    if (name === 'cardNumber') {
      const sanitized = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
      const formatted = sanitized.match(/.{1,4}/g)?.join(' ') || '';
      setPaymentForm(prev => ({ ...prev, cardNumber: formatted.slice(0, 19) }));
      return;
    }
    
    // Format expiry Date with /
    if (name === 'expiry') {
      const sanitized = value.replace(/[^0-9]/gi, '');
      const formatted = sanitized.length > 2 ? sanitized.slice(0, 2) + '/' + sanitized.slice(2, 4) : sanitized;
      setPaymentForm(prev => ({ ...prev, expiry: formatted.slice(0, 5) }));
      return;
    }

    if (name === 'cvv') {
      const sanitized = value.replace(/[^0-9]/gi, '');
      setPaymentForm(prev => ({ ...prev, cvv: sanitized.slice(0, 3) }));
      return;
    }

    setPaymentForm(prev => ({ ...prev, [name]: value }));
  };

  // If cart is empty and we aren't in confirmation screen, push to catalog
  if (cart.length === 0 && step !== 3) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4 animate-fade-in">
        <h2 className="text-xl font-bold text-brand-text">Checkout is unavailable</h2>
        <p className="text-sm text-brand-muted">Your shopping cart is empty.</p>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-2.5 bg-brand-text text-brand-bg font-semibold rounded-xs hover:bg-primary hover:text-white transition-colors cursor-pointer text-sm"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 min-h-screen">
      
      {/* Step Progress Bar */}
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between relative">
          {/* Connector Line */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-0.5 bg-brand-border z-0" />
          <div
            className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-primary transition-all duration-300 z-0"
            style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}
          />

          {/* Step 1 Bubble */}
          <div className={`relative z-10 flex flex-col items-center gap-2 cursor-pointer`} onClick={() => step === 2 && setStep(1)}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all ${
              step >= 1 ? 'bg-primary border-primary text-white' : 'bg-brand-bg border-brand-border text-brand-muted'
            }`}>
              {step > 1 ? <Check className="w-5 h-5" /> : '1'}
            </div>
            <span className={`text-[10px] sm:text-xs uppercase tracking-wider font-semibold ${step >= 1 ? 'text-brand-text font-bold' : 'text-brand-muted'}`}>
              Shipping
            </span>
          </div>

          {/* Step 2 Bubble */}
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all ${
              step >= 2 ? 'bg-primary border-primary text-white' : 'bg-brand-bg border-brand-border text-brand-muted'
            }`}>
              {step > 2 ? <Check className="w-5 h-5" /> : '2'}
            </div>
            <span className={`text-[10px] sm:text-xs uppercase tracking-wider font-semibold ${step >= 2 ? 'text-brand-text font-bold' : 'text-brand-muted'}`}>
              Payment
            </span>
          </div>

          {/* Step 3 Bubble */}
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all ${
              step === 3 ? 'bg-primary border-primary text-white' : 'bg-brand-bg border-brand-border text-brand-muted'
            }`}>
              '3'
            </div>
            <span className={`text-[10px] sm:text-xs uppercase tracking-wider font-semibold ${step === 3 ? 'text-brand-text font-bold' : 'text-brand-muted'}`}>
              Confirmation
            </span>
          </div>
        </div>
      </div>

      {/* Main Layout split */}
      {step !== 3 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start text-left">
          
          {/* Form Content Column */}
          <div className="lg:col-span-2 bg-brand-surface/20 border border-brand-border/40 p-6 sm:p-8 rounded-xs space-y-6">
            {step === 1 ? (
              /* Step 1: Shipping Form */
              <form onSubmit={handleShippingSubmit} className="space-y-6">
                <h2 className="text-lg font-bold uppercase tracking-wider text-brand-text flex items-center gap-2">
                  <Truck className="w-5 h-5 text-primary" />
                  Shipping Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-brand-muted uppercase">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={shippingForm.firstName}
                      onChange={handleShippingInput}
                      className="w-full bg-brand-surface border border-brand-border rounded-xs px-4 py-2.5 text-sm text-brand-text outline-hidden focus:border-brand-text"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-brand-muted uppercase">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={shippingForm.lastName}
                      onChange={handleShippingInput}
                      className="w-full bg-brand-surface border border-brand-border rounded-xs px-4 py-2.5 text-sm text-brand-text outline-hidden focus:border-brand-text"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-brand-muted uppercase">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={shippingForm.email}
                    onChange={handleShippingInput}
                    className="w-full bg-brand-surface border border-brand-border rounded-xs px-4 py-2.5 text-sm text-brand-text outline-hidden focus:border-brand-text"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-brand-muted uppercase">Street Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={shippingForm.address}
                    onChange={handleShippingInput}
                    className="w-full bg-brand-surface border border-brand-border rounded-xs px-4 py-2.5 text-sm text-brand-text outline-hidden focus:border-brand-text"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-brand-muted uppercase">City *</label>
                    <input
                      type="text"
                      name="city"
                      value={shippingForm.city}
                      onChange={handleShippingInput}
                      className="w-full bg-brand-surface border border-brand-border rounded-xs px-4 py-2.5 text-sm text-brand-text outline-hidden focus:border-brand-text"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-brand-muted uppercase">Country *</label>
                    <select
                      name="country"
                      value={shippingForm.country}
                      onChange={handleShippingInput}
                      className="w-full bg-brand-surface border border-brand-border rounded-xs px-4 py-2.5 text-sm text-brand-text outline-hidden focus:border-brand-text"
                    >
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Canada</option>
                      <option>Australia</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-brand-muted uppercase">Zip Code *</label>
                    <input
                      type="text"
                      name="zipCode"
                      value={shippingForm.zipCode}
                      onChange={handleShippingInput}
                      className="w-full bg-brand-surface border border-brand-border rounded-xs px-4 py-2.5 text-sm text-brand-text outline-hidden focus:border-brand-text"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-brand-muted uppercase">Phone number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={shippingForm.phone}
                    onChange={handleShippingInput}
                    className="w-full bg-brand-surface border border-brand-border rounded-xs px-4 py-2.5 text-sm text-brand-text outline-hidden focus:border-brand-text"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-brand-text text-brand-bg hover:bg-primary hover:text-white font-bold text-xs uppercase tracking-widest rounded-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  Continue to Payment
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              /* Step 2: Payment Billing Form */
              <form onSubmit={handlePaymentSubmit} className="space-y-8 animate-fade-in">
                <h2 className="text-lg font-bold uppercase tracking-wider text-brand-text flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-primary" />
                  Billing Information
                </h2>

                {/* Animated Mock Card Interface */}
                <div className="w-full max-w-sm mx-auto aspect-1.58 rounded-xl bg-linear-to-r from-neutral-800 to-neutral-950 p-6 text-white shadow-xl flex flex-col justify-between select-none">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">EMBER CREDIT</span>
                    <div className="w-10 h-7 rounded-sm bg-white/10 flex items-center justify-center">
                      <CreditCard className="w-5 h-5 opacity-70" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-neutral-400 block tracking-widest uppercase">Card Number</span>
                    <span className="font-mono text-lg sm:text-xl tracking-wider block">
                      {paymentForm.cardNumber || '•••• •••• •••• ••••'}
                    </span>
                  </div>

                  <div className="flex justify-between items-end">
                    <div className="space-y-0.5">
                      <span className="text-[8px] text-neutral-400 block tracking-widest uppercase">Cardholder</span>
                      <span className="text-xs tracking-wide font-semibold block uppercase max-w-44 truncate">
                        {paymentForm.cardName || 'YOUR FULL NAME'}
                      </span>
                    </div>
                    <div className="space-y-0.5 text-right">
                      <span className="text-[8px] text-neutral-400 block tracking-widest uppercase">Expires</span>
                      <span className="text-xs font-semibold block">
                        {paymentForm.expiry || 'MM/YY'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Credit card Fields inputs */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-brand-muted uppercase">Cardholder Name *</label>
                    <input
                      type="text"
                      name="cardName"
                      value={paymentForm.cardName}
                      onChange={handlePaymentInput}
                      className="w-full bg-brand-surface border border-brand-border rounded-xs px-4 py-2.5 text-sm text-brand-text outline-hidden focus:border-brand-text"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-brand-muted uppercase">Card Number *</label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={paymentForm.cardNumber}
                      onChange={handlePaymentInput}
                      placeholder="•••• •••• •••• ••••"
                      className="w-full bg-brand-surface border border-brand-border rounded-xs px-4 py-2.5 text-sm text-brand-text outline-hidden focus:border-brand-text"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-brand-muted uppercase">Expiry Date *</label>
                      <input
                        type="text"
                        name="expiry"
                        value={paymentForm.expiry}
                        onChange={handlePaymentInput}
                        placeholder="MM/YY"
                        className="w-full bg-brand-surface border border-brand-border rounded-xs px-4 py-2.5 text-sm text-brand-text outline-hidden focus:border-brand-text"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-brand-muted uppercase">CVV *</label>
                      <input
                        type="password"
                        name="cvv"
                        value={paymentForm.cvv}
                        onChange={handlePaymentInput}
                        placeholder="•••"
                        className="w-full bg-brand-surface border border-brand-border rounded-xs px-4 py-2.5 text-sm text-brand-text outline-hidden focus:border-brand-text"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="py-3.5 px-6 border border-brand-border hover:border-brand-text text-brand-text font-bold text-xs uppercase tracking-widest rounded-xs transition-colors cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3.5 bg-primary text-white font-bold text-xs uppercase tracking-widest rounded-xs hover:bg-primary-hover transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                  >
                    Place Secure Order ({formatPrice(total)})
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Checkout summary itemized breakdown */}
          <div className="bg-brand-surface/40 border border-brand-border/60 rounded-xs p-6 space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-brand-text">Your Order</h2>
            
            {/* Scrollable list of items */}
            <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-3 justify-between items-center border-b border-brand-border/20 pb-3 last:border-0 last:pb-0">
                  <div className="flex gap-3 items-center">
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="w-10 h-14 object-cover bg-brand-surface rounded-xs border border-brand-border/50 shrink-0"
                    />
                    <div className="text-[13px]">
                      <h4 className="font-semibold text-brand-text line-clamp-1">{item.title}</h4>
                      <p className="text-xs text-brand-muted mt-0.5">Size: {item.selectedSize} • Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-brand-text ml-2 shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <hr className="border-brand-border/40" />

            <div className="space-y-2.5 text-xs text-brand-muted">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-brand-text">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-semibold text-brand-text">{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (8%)</span>
                <span className="font-semibold text-brand-text">{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between text-brand-text font-bold text-sm pt-2">
                <span>Total</span>
                <span className="text-primary">{formatPrice(total)}</span>
              </div>
            </div>

            <div className="bg-brand-surface p-4 rounded-xs text-[11px] text-brand-muted space-y-2 flex items-start gap-2 border border-brand-border/40">
              <Lock className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
              <p>Your payment details are strictly processed in dummy sandbox configurations. Credentials are not saved.</p>
            </div>
          </div>

        </div>
      ) : (
        /* Step 3: Success Confirmation Screen */
        <div className="max-w-2xl mx-auto bg-brand-surface/20 border border-brand-border/60 rounded-xs p-8 sm:p-12 text-center space-y-8 animate-fade-in">
          {/* Animated Success Checkmark Ring */}
          <div className="relative w-20 h-20 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto border-4 border-primary/20">
            <Check className="w-10 h-10 animate-fade-in" />
          </div>

          <div className="space-y-3">
            <h2 className="text-3xl font-serif font-black tracking-tight text-brand-text">Thank You for your Order!</h2>
            <p className="text-sm text-brand-muted max-w-md mx-auto">
              Your order has been accepted and is currently being packed. We have sent a confirmation copy to <strong className="text-brand-text">{shippingForm.email}</strong>.
            </p>
          </div>

          {/* Order Details Details Panel */}
          <div className="bg-brand-surface border border-brand-border rounded-xs p-6 space-y-4 max-w-sm mx-auto text-left text-sm">
            <div className="flex justify-between border-b border-brand-border/40 pb-2">
              <span className="text-brand-muted">Order Number</span>
              <span className="font-bold text-brand-text">{orderNumber}</span>
            </div>
            <div className="flex justify-between border-b border-brand-border/40 pb-2">
              <span className="text-brand-muted">Carrier</span>
              <span className="font-bold text-brand-text">Ember Express (Standard)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-brand-muted">Deliver to</span>
              <span className="font-bold text-brand-text truncate max-w-44">
                {shippingForm.firstName} {shippingForm.lastName}
              </span>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => navigate('/products')}
              className="w-full sm:w-auto px-8 py-3 bg-brand-text text-brand-bg font-semibold rounded-xs hover:bg-primary hover:text-white transition-colors cursor-pointer text-sm"
            >
              Continue Shopping
            </button>
            <button
              onClick={() => navigate('/')}
              className="w-full sm:w-auto px-8 py-3 border border-brand-border text-brand-text font-semibold rounded-xs hover:bg-brand-surface transition-colors cursor-pointer text-sm"
            >
              Go to Homepage
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default Checkout;
