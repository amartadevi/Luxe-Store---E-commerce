import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Heart, Star, ShoppingBag, Plus, Minus, Info, ShieldAlert, ArrowLeft } from 'lucide-react';
import { useProductDetail, useProducts } from '../hooks/useProducts';
import useCart from '../hooks/useCart';
import useWishlist from '../hooks/useWishlist';
import ProductCard from '../components/ProductCard';
import formatPrice from '../utils/formatPrice';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading } = useProductDetail(id);
  const { products } = useProducts();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // States
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  // Setup defaults when product finishes loading
  useEffect(() => {
    if (product) {
      setActiveImageIdx(0);
      setSelectedSize(product.sizes[0] || 'M');
      setSelectedColor(product.colors[0]?.name || 'Sand');
      setQuantity(1);

      // Track recently viewed products in localStorage
      const trackRecent = () => {
        const stored = localStorage.getItem('recentlyViewed');
        let list = stored ? JSON.parse(stored) : [];
        
        // Remove current product if already in list to avoid duplicates
        list = list.filter((item) => item.id !== product.id);
        
        // Add to front of list
        list.unshift({
          id: product.id,
          title: product.title,
          price: product.price,
          images: product.images,
          category: product.category,
          rating: product.rating,
          colors: product.colors,
          sizes: product.sizes,
        });

        // Cap at 4 items
        list = list.slice(0, 4);

        localStorage.setItem('recentlyViewed', JSON.stringify(list));
        setRecentlyViewed(list.filter((item) => item.id !== product.id)); // exclude current
      };

      trackRecent();
    }
  }, [product, id]);

  // Load recently viewed on mount
  useEffect(() => {
    const stored = localStorage.getItem('recentlyViewed');
    if (stored && product) {
      const list = JSON.parse(stored);
      setRecentlyViewed(list.filter((item) => item.id !== product.id));
    }
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 animate-pulse space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="aspect-3/4 bg-brand-surface rounded-xs" />
          <div className="space-y-6">
            <div className="h-8 bg-brand-surface w-3/4 rounded-xs" />
            <div className="h-6 bg-brand-surface w-1/4 rounded-xs" />
            <div className="h-24 bg-brand-surface w-full rounded-xs" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-danger/10 text-danger flex items-center justify-center mx-auto">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-brand-text">Product Not Found</h2>
          <p className="text-sm text-brand-muted mt-2">The product you are trying to view does not exist or has been removed.</p>
        </div>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-2.5 bg-brand-text text-brand-bg font-semibold rounded-xs hover:bg-primary hover:text-white transition-colors cursor-pointer text-sm"
        >
          Return to Catalog
        </button>
      </div>
    );
  }

  // Get 4 related products (exclude current)
  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
  };

  const isSaved = isInWishlist(product.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
      
      {/* Back Button Link */}
      <div>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-muted hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Shop
        </Link>
      </div>

      {/* Main product setup: Gallery + Purchase Config */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 items-start">
        
        {/* Left Column: Image Galleries */}
        <div className="space-y-4">
          
          {/* Main Display container */}
          <div className="aspect-3/4 overflow-hidden bg-brand-surface rounded-xs border border-brand-border/40 relative group">
            <img
              src={product.images[activeImageIdx]}
              alt={product.title}
              className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 cursor-zoom-in"
            />
          </div>

          {/* Thumbnail list row */}
          <div className="grid grid-cols-5 gap-3">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIdx(idx)}
                className={`aspect-3/4 rounded-xs overflow-hidden border bg-brand-surface cursor-pointer transition-all ${
                  activeImageIdx === idx ? 'border-primary border-2 scale-[1.02] shadow-xs' : 'border-brand-border/60 hover:border-brand-text'
                }`}
              >
                <img src={img} alt={`thumbnail-${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

        </div>

        {/* Right Column: Title details and Selection Controls */}
        <div className="space-y-6 sm:space-y-8">
          <div className="space-y-3">
            {/* Category and Badges */}
            <div className="flex justify-between items-center text-xs text-brand-muted uppercase tracking-wider">
              <span>Collection: <strong className="text-brand-text">{product.category}</strong></span>
              <div className="flex items-center gap-1">
                <div className="flex text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.round(product.rating.rate) ? 'fill-accent text-accent' : 'text-brand-border'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-semibold text-brand-text text-[11px] ml-1">
                  {product.rating.rate} ({product.rating.count} reviews)
                </span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-brand-text leading-tight text-left">
              {product.title}
            </h1>

            {/* Price Box */}
            <div className="flex items-baseline gap-3 pt-2">
              <span className="text-2xl font-bold text-primary">{formatPrice(product.price)}</span>
              {product.isSale && (
                <span className="text-sm text-brand-muted line-through">
                  {formatPrice(product.price * 1.3)}
                </span>
              )}
            </div>
          </div>

          <hr className="border-brand-border/40" />

          {/* Configuration Form Controls */}
          <div className="space-y-6">
            
            {/* Color Swatch Picker */}
            <div className="space-y-3 text-left">
              <span className="text-xs uppercase tracking-widest text-brand-muted font-bold block">
                Select Color: <strong className="text-brand-text font-bold ml-1">{selectedColor}</strong>
              </span>
              <div className="flex gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center cursor-pointer transition-transform hover:scale-105 ${
                      selectedColor === c.name ? 'border-primary' : 'border-brand-border/50'
                    }`}
                    style={{ backgroundColor: c.value }}
                    title={c.name}
                  >
                    {selectedColor === c.name && (
                      <span className="w-1.5 h-1.5 rounded-full bg-white mix-blend-difference" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector Buttons */}
            {product.sizes.length > 0 && product.sizes[0] !== 'OS' && (
              <div className="space-y-3 text-left">
                <span className="text-xs uppercase tracking-widest text-brand-muted font-bold block">
                  Select Size: <strong className="text-brand-text font-bold ml-1">{selectedSize}</strong>
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`w-12 h-12 border text-xs font-bold rounded-xs cursor-pointer transition-colors flex items-center justify-center ${
                        selectedSize === sz
                          ? 'bg-brand-text border-brand-text text-brand-bg'
                          : 'border-brand-border hover:border-brand-text text-brand-text bg-brand-surface/40'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity adjustment & Actions row */}
            <div className="flex items-center gap-4 text-left">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest text-brand-muted font-bold block">
                  Qty
                </span>
                <div className="flex items-center border border-brand-border rounded-xs bg-brand-surface h-12">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-full px-3.5 hover:text-primary transition-colors cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3.5 text-sm font-semibold text-brand-text">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-full px-3.5 hover:text-primary transition-colors cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 space-y-2">
                <span className="text-xs uppercase tracking-widest transparent select-none block h-4">
                  Actions
                </span>
                <div className="flex gap-3">
                  {/* Add to Cart */}
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 h-12 bg-primary text-white font-bold text-xs uppercase tracking-widest rounded-xs hover:bg-primary-hover transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs hover:shadow-md"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Add to Cart
                  </button>

                  {/* Add to Wishlist */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="h-12 w-12 border border-brand-border hover:border-brand-text rounded-xs flex items-center justify-center text-brand-muted hover:text-danger hover:bg-danger/5 transition-all cursor-pointer"
                    aria-label={isSaved ? "Remove from wishlist" : "Add to wishlist"}
                  >
                    <Heart className={`w-5 h-5 ${isSaved ? 'fill-primary text-primary' : 'text-brand-text'}`} />
                  </button>
                </div>
              </div>
            </div>

          </div>

          <hr className="border-brand-border/40" />

          {/* Details tabs panels */}
          <div className="space-y-4 text-left">
            <div className="flex border-b border-brand-border/40 text-sm font-semibold uppercase tracking-wider text-brand-muted">
              {['description', 'reviews', 'shipping'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-3 px-4 border-b-2 -mb-[2px] transition-colors cursor-pointer capitalize ${
                    activeTab === tab
                      ? 'border-primary text-primary font-bold'
                      : 'border-transparent hover:text-brand-text'
                  }`}
                >
                  {tab === 'shipping' ? 'Shipping & Returns' : tab}
                </button>
              ))}
            </div>

            <div className="py-2 text-sm text-brand-muted leading-relaxed min-h-36">
              {activeTab === 'description' && (
                <p>{product.description}</p>
              )}
              
              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  {product.reviews.map((rev) => (
                    <div key={rev.id} className="space-y-2 border-b border-brand-border/30 pb-4 last:border-0 last:pb-0">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-brand-text">{rev.user}</span>
                        <span className="text-xs text-brand-muted">{rev.date}</span>
                      </div>
                      <div className="flex text-accent">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < rev.rating ? 'fill-accent text-accent' : 'text-brand-border'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="italic text-xs">"{rev.comment}"</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'shipping' && (
                <div className="space-y-3">
                  <div className="flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <p>
                      <strong>Free Shipping</strong>: Complimentary shipping is automatically applied to orders over $150. Normal ground shipping flat rate is $15.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <p>
                      <strong>Returns policy</strong>: We offer hassle-free returns within 30 days of shipment. Item must be in its original packaging with safety tags intact.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* Related Products row */}
      {relatedProducts.length > 0 && (
        <section className="space-y-8 pt-8 border-t border-brand-border/40">
          <div className="space-y-1.5 text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl font-serif font-black tracking-tight text-brand-text">Related Products</h2>
            <p className="text-sm text-brand-muted">Complete the look with these recommendations.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed row */}
      {recentlyViewed.length > 0 && (
        <section className="space-y-8 pt-8 border-t border-brand-border/40">
          <div className="space-y-1.5 text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl font-serif font-black tracking-tight text-brand-text">Recently Viewed</h2>
            <p className="text-sm text-brand-muted">Items you've looked at during this browsing session.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {recentlyViewed.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};

export default ProductDetail;
