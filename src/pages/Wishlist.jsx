import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import useWishlist from '../hooks/useWishlist';
import formatPrice from '../utils/formatPrice';

export const Wishlist = () => {
  const { wishlist, moveToCart, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-brand-surface flex items-center justify-center text-brand-muted mx-auto">
          <Heart className="w-10 h-10" />
        </div>
        <div className="max-w-sm mx-auto space-y-2">
          <h2 className="text-2xl font-bold text-brand-text">Your Wishlist is empty</h2>
          <p className="text-sm text-brand-muted">Save items here to track their availability, compare details, and quick-buy later.</p>
        </div>
        <Link
          to="/products"
          className="inline-block px-8 py-3 bg-brand-text text-brand-bg font-semibold rounded-xs hover:bg-primary hover:text-white transition-colors cursor-pointer text-sm"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 min-h-screen">
      
      {/* Page Title */}
      <div className="border-b border-brand-border/40 pb-6 text-left flex justify-between items-end">
        <div>
          <h1 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-brand-text">My Wishlist</h1>
          <p className="text-sm text-brand-muted mt-1">You have {wishlist.length} items saved in your collection.</p>
        </div>
        <Link
          to="/products"
          className="text-xs font-bold text-primary hover:text-primary-hover transition-colors uppercase tracking-wider flex items-center gap-1"
        >
          Continue Shopping
          <ArrowRight className="w-4.5 h-4.5" />
        </Link>
      </div>

      {/* Grid of Wishlist Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {wishlist.map((item) => {
          const defaultSize = item.sizes[0] || 'M';
          const defaultColor = item.colors[0]?.name || 'Sand';

          return (
            <div
              key={item.id}
              className="group relative bg-brand-surface/40 border border-brand-border/40 rounded-xs overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300"
            >
              {/* Product Image Area */}
              <div className="relative aspect-3/4 overflow-hidden bg-brand-surface">
                <Link to={`/products/${item.id}`} className="block h-full w-full">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </Link>

                {/* Remove button overlay */}
                <button
                  onClick={() => toggleWishlist(item)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-brand-bg/95 border border-brand-border/45 text-danger shadow-xs hover:shadow-md hover:scale-110 transition-all z-10 cursor-pointer"
                  aria-label="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Card Footer detail */}
              <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                <div className="text-left">
                  <span className="text-[10px] text-brand-muted uppercase tracking-wider block">{item.category}</span>
                  <h3 className="font-semibold text-brand-text hover:text-primary transition-colors text-sm mt-1 line-clamp-1">
                    <Link to={`/products/${item.id}`}>{item.title}</Link>
                  </h3>
                  <span className="font-bold text-brand-text text-sm mt-1.5 block">
                    {formatPrice(item.price)}
                  </span>
                </div>

                {/* Move to Cart action */}
                <button
                  onClick={() => moveToCart(item, defaultSize, defaultColor)}
                  className="w-full bg-brand-text text-brand-bg font-bold py-2.5 px-4 rounded-xs hover:bg-primary hover:text-white transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer text-xs uppercase tracking-wider"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Move to Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};

export default Wishlist;
