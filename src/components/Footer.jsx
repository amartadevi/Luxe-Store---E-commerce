import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Send, Instagram, Facebook, Globe } from 'lucide-react';
import toast from 'react-hot-toast';

export const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      toast.error('Please enter a valid email address.', {
        style: {
          background: 'var(--brand-surface)',
          color: 'var(--brand-text)',
          border: '1px solid var(--brand-border)',
        },
      });
      return;
    }
    toast.success('Thank you for subscribing to our lookbook!', {
      icon: '✉️',
      style: {
        background: 'var(--brand-surface)',
        color: 'var(--brand-text)',
        border: '1px solid var(--brand-border)',
      },
    });
    setEmail('');
  };

  return (
    <footer className="bg-brand-surface/40 border-t border-brand-border/60 transition-colors duration-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        
        {/* Foot Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-8 mb-16">
          
          {/* Logo and Brand Editorial */}
          <div className="space-y-4">
            <h3 className="text-xl font-serif font-black tracking-widest text-brand-text">
              EMBER
              <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full ml-1" />
            </h3>
            <p className="text-sm text-brand-muted leading-relaxed max-w-xs">
              A premium fashion concept store. Inspired by volcanic sands and glowing embers. Curated essentials designed for utility and aesthetic longevity.
            </p>
            {/* Trust Badges placeholder or quick socials */}
            <div className="flex space-x-4 pt-2">
              <a href="#" className="p-2 bg-brand-surface border border-brand-border/30 rounded-xs text-brand-muted hover:text-primary transition-all cursor-pointer" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-brand-surface border border-brand-border/30 rounded-xs text-brand-muted hover:text-primary transition-all cursor-pointer" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-brand-surface border border-brand-border/30 rounded-xs text-brand-muted hover:text-primary transition-all cursor-pointer" aria-label="Global Store">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop category links */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-brand-text font-bold mb-6">Collections</h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link to="/products" className="text-brand-muted hover:text-primary transition-colors">Shop All</Link>
              </li>
              <li>
                <Link to="/products?category=Men" className="text-brand-muted hover:text-primary transition-colors">Men's Wardrobe</Link>
              </li>
              <li>
                <Link to="/products?category=Women" className="text-brand-muted hover:text-primary transition-colors">Women's Wardrobe</Link>
              </li>
              <li>
                <Link to="/products?category=Accessories" className="text-brand-muted hover:text-primary transition-colors">Accessories</Link>
              </li>
              <li>
                <Link to="/products?category=Sale" className="text-primary font-semibold hover:underline">Special Offers</Link>
              </li>
            </ul>
          </div>

          {/* Customer Service / Info */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-brand-text font-bold mb-6">Information</h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a href="#" className="text-brand-muted hover:text-primary transition-colors">Our Lookbook</a>
              </li>
              <li>
                <a href="#" className="text-brand-muted hover:text-primary transition-colors">Sustainability Promise</a>
              </li>
              <li>
                <a href="#" className="text-brand-muted hover:text-primary transition-colors">Shipping & Returns policy</a>
              </li>
              <li>
                <a href="#" className="text-brand-muted hover:text-primary transition-colors">FAQ & Support Help</a>
              </li>
            </ul>
          </div>

          {/* Newsletter signup module */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-brand-text font-bold mb-6">Keep updated</h4>
            <p className="text-sm text-brand-muted mb-4 leading-relaxed">
              Subscribe to receive updates on drops, private previews, and exclusive online codes.
            </p>
            <form onSubmit={handleSubscribe} className="relative mt-2">
              <div className="flex border border-brand-border rounded-xs overflow-hidden bg-brand-bg group focus-within:border-brand-text transition-colors">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full bg-transparent border-0 outline-hidden py-3 px-4 text-sm text-brand-text placeholder-brand-muted"
                />
                <button
                  type="submit"
                  className="bg-brand-text text-brand-bg hover:bg-primary hover:text-white px-4 transition-all flex items-center justify-center border-l border-brand-border cursor-pointer group-hover:bg-brand-text"
                  aria-label="Subscribe button"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Footer Sub-row details */}
        <div className="pt-8 border-t border-brand-border/40 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-brand-muted">
          <p>© {new Date().getFullYear()} EMBER Store. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Cookie settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
