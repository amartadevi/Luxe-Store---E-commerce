import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, ShoppingBag } from 'lucide-react';
import useCart from '../hooks/useCart';
import useWishlist from '../hooks/useWishlist';
import formatPrice from '../utils/formatPrice';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isSaved = isInWishlist(product.id);

  // Default color and size selections for quick additions
  const defaultSize = product.sizes[0] || 'M';
  const defaultColor = product.colors[0]?.name || 'Sand';

  const handleQuickAdd = (e) => {
    e.preventDefault(); // Prevent navigating to detail page
    addToCart(product, 1, defaultSize, defaultColor);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault(); // Prevent navigating to detail page
    toggleWishlist(product);
  };

  return (
    <div className="group relative bg-brand-surface/40 border border-brand-border/40 rounded-none overflow-hidden flex flex-col justify-between hover:shadow-2xl transition-all duration-500">
      {/* Product Image Area */}
      <div className="relative aspect-[3/4] overflow-hidden bg-brand-surface">
        <Link to={`/products/${product.id}`} className="block h-full w-full relative">
          <img
            src={product.images[0]}
            alt={product.title}
            className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-0"
            loading="lazy"
          />
          <img
            src={product.images[1] || product.images[0]}
            alt={`${product.title} - Alternate View`}
            className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out scale-102 opacity-0 group-hover:opacity-100 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isNew && (
            <span className="bg-brand-accent text-white text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full shadow-xs">
              New In
            </span>
          )}
          {product.isSale && (
            <span className="bg-brand-accent text-white text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full shadow-xs">
              Sale
            </span>
          )}
        </div>

        {/* Save to Wishlist Heart Overlay */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 p-2 rounded-full bg-brand-bg/90 border border-brand-border/40 text-brand-muted hover:text-danger hover:scale-110 shadow-xs hover:shadow-md transition-all z-10 cursor-pointer"
          aria-label={isSaved ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`w-3.5 h-3.5 transition-all duration-200 ${
              isSaved ? 'fill-primary text-primary scale-110' : 'text-brand-text'
            }`}
          />
        </button>

        {/* Quick Add Overlay Panel */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out bg-gradient-to-t from-black/60 to-transparent z-10 flex flex-col justify-end">
          <button
            onClick={handleQuickAdd}
            className="w-full bg-brand-accent text-white font-sans font-semibold py-3 px-4 rounded-none hover:bg-brand-text transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer text-[10px] uppercase tracking-[0.18em] shadow-md"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          {/* Category & Rating */}
          <div className="flex justify-between items-center text-[10px] font-mono text-brand-muted uppercase tracking-widest">
            <span>{product.category}</span>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 fill-accent text-accent" />
              <span className="font-semibold text-brand-text text-[10px]">{product.rating.rate}</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-serif text-sm font-semibold italic text-brand-text hover:text-brand-accent transition-colors mt-2 leading-tight">
            <Link to={`/products/${product.id}`} className="line-clamp-1">{product.title}</Link>
          </h3>
        </div>

        {/* Footer (Price & Swatches) */}
        <div className="flex items-center justify-between pt-2 border-t border-brand-border/20">
          <div className="flex items-baseline gap-2">
            {product.isSale ? (
              <>
                <span className="font-mono text-xs font-semibold text-brand-gold">
                  {formatPrice(product.price)}
                </span>
                <span className="font-mono text-[10px] text-brand-muted line-through">
                  {formatPrice(product.price * 1.3)}
                </span>
              </>
            ) : (
              <span className="font-mono text-xs font-semibold text-brand-text">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Colors Swatch Selector Preview */}
          <div className="flex gap-1">
            {product.colors.map((color, colorIdx) => (
              <span
                key={colorIdx}
                title={color.name}
                style={{ backgroundColor: color.value }}
                className="w-2.5 h-2.5 rounded-full border border-brand-border shadow-xs"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
