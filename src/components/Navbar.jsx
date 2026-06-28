import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { Menu, X, Search, Heart, ShoppingBag, Sun, Moon } from 'lucide-react';
import useCart from '../hooks/useCart';
import useWishlist from '../hooks/useWishlist';
import useTheme from '../hooks/useTheme';
import formatPrice from '../utils/formatPrice';

export const Navbar = () => {
  const { cartCount, setIsCartOpen } = useCart();
  const { wishlist } = useWishlist();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  // Category and search helper states
  const currentCategory = searchParams.get('category');
  const isShopActive = (pathname === '/products' && !currentCategory) || pathname.startsWith('/products/');
  const isMenActive = pathname === '/products' && currentCategory === 'Men';
  const isWomenActive = pathname === '/products' && currentCategory === 'Women';
  const isAccessoriesActive = pathname === '/products' && currentCategory === 'Accessories';
  const isSaleActive = pathname === '/products' && currentCategory === 'Sale';

  // Filter products via backend query search updates
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      return;
    }
    const delayDebounce = setTimeout(() => {
      fetch(`/api/products?search=${encodeURIComponent(searchQuery)}`)
        .then(res => res.json())
        .then(data => setSearchResults(data.slice(0, 5)))
        .catch(err => console.error("Search API error", err));
    }, 250); // Debounce to prevent server flooding

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleSearchResultClick = (id) => {
    navigate(`/products/${id}`);
    setSearchOpen(false);
    setSearchQuery('');
  };

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getLinkClass = (isActive, isSale = false) => {
    const baseClass = "font-sans text-[12px] font-medium tracking-[0.18em] uppercase transition-all duration-200 py-1 nav-link-underline";
    const activeColor = isSale ? 'text-primary font-semibold' : 'text-primary font-semibold active';
    const inactiveColor = isSale ? 'text-primary hover:text-primary-hover' : 'text-brand-text hover:text-primary';
    return `${baseClass} ${isActive ? activeColor : inactiveColor}`;
  };

  return (
    <>
      <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled 
          ? 'bg-brand-bg/80 backdrop-blur-md border-b border-brand-border/60 shadow-xs' 
          : 'bg-brand-bg/95 border-b border-brand-border/40'
      }`}>
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'h-12 sm:h-14' : 'h-16 sm:h-20'
        }`}>
          
          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-brand-text hover:text-primary transition-colors cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-1 md:flex-initial flex justify-center md:justify-start">
            <Link to="/" className="text-2xl sm:text-3xl font-serif font-extrabold tracking-widest text-brand-text flex items-center gap-1.5 select-none hover:opacity-90">
              EMBER
              <span className="w-1.5 h-1.5 bg-primary rounded-full" />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-8 text-sm font-semibold uppercase tracking-wider items-center">
            <Link
              to="/products"
              className={getLinkClass(isShopActive)}
            >
              Shop
            </Link>
            <Link
              to="/products?category=Men"
              className={getLinkClass(isMenActive)}
            >
              Men
            </Link>
            <Link
              to="/products?category=Women"
              className={getLinkClass(isWomenActive)}
            >
              Women
            </Link>
            <Link
              to="/products?category=Accessories"
              className={getLinkClass(isAccessoriesActive)}
            >
              Accessories
            </Link>
            <Link
              to="/products?category=Sale"
              className={getLinkClass(isSaleActive, true)}
            >
              Sale
            </Link>
          </nav>

          {/* Toolbar Utilities */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-brand-text hover:text-primary transition-colors cursor-pointer"
              aria-label="Open search overlay"
            >
              <Search className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-brand-text hover:text-primary transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 sm:w-5.5 sm:h-5.5" /> : <Moon className="w-5 h-5 sm:w-5.5 sm:h-5.5" />}
            </button>

            {/* Wishlist Link */}
            <Link
              to="/wishlist"
              className="p-2 text-brand-text hover:text-primary transition-colors relative"
              aria-label="Go to wishlist"
            >
              <Heart className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-accent text-brand-text text-[9px] font-extrabold flex items-center justify-center rounded-full border border-brand-bg">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Icon */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2 text-brand-text hover:text-primary transition-colors relative cursor-pointer"
              aria-label="Open cart drawer"
            >
              <ShoppingBag className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-primary text-white text-[9px] font-extrabold flex items-center justify-center rounded-full border border-brand-bg">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-brand-border bg-brand-bg px-4 py-4 space-y-3 flex flex-col uppercase tracking-wider text-xs font-semibold animate-fade-in shadow-lg">
            <Link
              to="/products"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-2 py-2 hover:bg-brand-surface rounded-xs ${isShopActive ? 'text-primary font-bold bg-brand-surface/40' : 'text-brand-text'}`}
            >
              Shop All
            </Link>
            <Link
              to="/products?category=Men"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-2 py-2 hover:bg-brand-surface rounded-xs ${isMenActive ? 'text-primary font-bold bg-brand-surface/40' : 'text-brand-text'}`}
            >
              Men
            </Link>
            <Link
              to="/products?category=Women"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-2 py-2 hover:bg-brand-surface rounded-xs ${isWomenActive ? 'text-primary font-bold bg-brand-surface/40' : 'text-brand-text'}`}
            >
              Women
            </Link>
            <Link
              to="/products?category=Accessories"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-2 py-2 hover:bg-brand-surface rounded-xs ${isAccessoriesActive ? 'text-primary font-bold bg-brand-surface/40' : 'text-brand-text'}`}
            >
              Accessories
            </Link>
            <Link
              to="/products?category=Sale"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-2 py-2 hover:bg-brand-surface rounded-xs ${isSaleActive ? 'text-primary font-bold bg-brand-surface/40' : 'text-primary'}`}
            >
              Sale
            </Link>
          </div>
        )}
      </header>

      {/* Floating Search Overlay Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center pt-24 px-4 sm:px-6 animate-fade-in">
          <div className="bg-brand-bg w-full max-w-2xl border border-brand-border/60 rounded-xs shadow-2xl overflow-hidden animate-slide-in-up">
            <form onSubmit={handleSearchSubmit} className="flex items-center p-4 border-b border-brand-border">
              <Search className="w-5 h-5 text-brand-muted mr-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search collection (e.g. jacket, cashmere, boots)..."
                className="flex-1 bg-transparent border-0 outline-hidden text-brand-text placeholder-brand-muted text-base"
                autoFocus
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
                className="p-1 rounded-full text-brand-muted hover:text-brand-text hover:bg-brand-surface cursor-pointer"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>
            </form>

            {/* Live Search Results */}
            {searchQuery && (
              <div className="p-4 max-h-96 overflow-y-auto">
                <h3 className="text-xs uppercase tracking-wider text-brand-muted font-semibold mb-3">
                  Suggested Products ({searchResults.length})
                </h3>
                {searchResults.length === 0 ? (
                  <p className="text-sm text-brand-muted py-2">No items found matching "{searchQuery}"</p>
                ) : (
                  <div className="space-y-3">
                    {searchResults.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => handleSearchResultClick(item.id)}
                        className="flex items-center gap-3 p-2 hover:bg-brand-surface rounded-xs cursor-pointer transition-colors"
                      >
                        <img
                          src={item.images[0]}
                          alt={item.title}
                          className="w-12 h-16 object-cover bg-brand-surface rounded-xs border border-brand-border/40"
                        />
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-brand-text line-clamp-1">{item.title}</h4>
                          <p className="text-xs text-brand-muted mt-0.5">{item.category} • {formatPrice(item.price)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
