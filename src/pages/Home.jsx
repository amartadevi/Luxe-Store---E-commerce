import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ShoppingBag, Star, RefreshCw } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';

export const Home = () => {
  const navigate = useNavigate();
  
  // State variables for featured products fetching
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);

  // Animation states
  const [heroAnimated, setHeroAnimated] = useState(false);
  const [parallaxY, setParallaxY] = useState(0);
  const [email, setEmail] = useState('');

  // Limit per fetch page
  const fetchLimit = 6;

  // Trigger hero staggering on mount
  useEffect(() => {
    const timer = setTimeout(() => setHeroAnimated(true), 150);
    return () => clearTimeout(timer);
  }, []);

  // Fetch initial page of featured products
  const fetchFeaturedProducts = (pageNum, append = false) => {
    if (pageNum === 1) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }
    setError(null);

    fetch(`/api/products?featured=true&limit=${fetchLimit}&page=${pageNum}`)
      .then((res) => {
        if (!res.ok) throw new Error('Could not retrieve featured collection.');
        return res.json();
      })
      .then((data) => {
        if (data.length < fetchLimit) {
          setHasMore(false);
        } else {
          setHasMore(true);
        }

        if (append) {
          setFeaturedProducts((prev) => [...prev, ...data]);
        } else {
          setFeaturedProducts(data);
        }
        setLoading(false);
        setLoadingMore(false);
      })
      .catch((err) => {
        console.error("Featured fetch error: ", err);
        setError(err.message);
        setLoading(false);
        setLoadingMore(false);
      });
  };

  useEffect(() => {
    fetchFeaturedProducts(1, false);
  }, []);

  // Load more trigger
  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchFeaturedProducts(nextPage, true);
  };

  // Parallax scroll listener for editorial banner
  useEffect(() => {
    const handleParallax = () => {
      const banner = document.getElementById('editorial-banner');
      if (banner) {
        const rect = banner.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const speed = 0.12;
          setParallaxY((window.innerHeight - rect.top) * speed);
        }
      }
    };
    window.addEventListener('scroll', handleParallax, { passive: true });
    return () => window.removeEventListener('scroll', handleParallax);
  }, []);

  // IntersectionObserver for scroll reveal sections
  useEffect(() => {
    if (loading || featuredProducts.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-12');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.reveal-section');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [loading, featuredProducts]);

  // Newsletter subscription submit
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      toast.error('Please enter a valid email address.');
      return;
    }
    toast.success('Thank you for joining the EMBER circle.', {
      icon: '✉️',
    });
    setEmail('');
  };

  // Pre-configured assets and configurations
  const categories = [
    {
      name: "MEN",
      image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80",
      link: "/products?category=Men",
    },
    {
      name: "WOMEN",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
      link: "/products?category=Women",
    },
    {
      name: "ACCESSORIES",
      image: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&w=800&q=80",
      link: "/products?category=Accessories",
    },
    {
      name: "SALE",
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80",
      link: "/products?category=Sale",
      highlight: true,
    },
    {
      name: "NEW IN",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
      link: "/products",
    },
  ];

  const marqueeImages = [
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80"
  ];

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-screen bg-[#1A1410] overflow-hidden flex items-center">
        {/* Full-bleed background image with lazy loading protection */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1920&q=80"
            alt="Ember Lookbook Hero"
            className="w-full h-full object-cover object-center opacity-45 dark:opacity-30"
          />
          {/* Editorial dark left gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1410]/95 via-[#1A1410]/60 to-transparent" />
        </div>

        {/* Hero content container */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 w-full text-white flex flex-col items-start select-none">
          {/* 1. Badge (Fades up first) */}
          <span
            className={`font-sans text-[10px] tracking-[0.25em] font-bold uppercase text-brand-gold bg-brand-gold/10 px-4 py-1.5 rounded-full border border-brand-gold/20 mb-6 transition-all duration-1000 ease-out transform ${
              heroAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            VOLCANIC SILHOUETTES • AUTUMN 2026
          </span>

          {/* 2. Editorial Headline Line 1 */}
          <h1
            className={`font-serif text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] overflow-hidden mb-2 transition-all duration-1000 ease-out delay-200 transform ${
              heroAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Organic Textures
          </h1>

          {/* 3. Editorial Headline Line 2 (Gold highlight) */}
          <h1
            className={`font-serif text-5xl sm:text-7xl lg:text-8xl font-bold italic tracking-tight text-brand-gold leading-[1.05] mb-6 transition-all duration-1000 ease-out delay-400 transform ${
              heroAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            & Ember Accents.
          </h1>

          {/* 4. Subtext */}
          <p
            className={`font-sans text-sm sm:text-base text-neutral-300 max-w-md font-light leading-relaxed mb-8 transition-all duration-1000 ease-out delay-600 transform ${
              heroAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Luxury apparel engineered for longevity. Inspired by the raw texture of volcanic sands, clay minerals, and primary warm glowing coals.
          </p>

          {/* 5. Two CTA buttons scaling in */}
          <div
            className={`flex flex-wrap gap-4 transition-all duration-1000 ease-out delay-800 transform ${
              heroAnimated ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
          >
            <button
              onClick={() => navigate('/products')}
              className="px-8 py-4 bg-brand-accent text-white font-sans text-xs tracking-[0.2em] hover:bg-white hover:text-[#1A1410] transition-colors duration-300 rounded-none shadow-lg cursor-pointer uppercase font-semibold"
            >
              Shop Collection
            </button>
            <button
              onClick={() => navigate('/products?category=Sale')}
              className="px-8 py-4 bg-transparent border border-white/30 text-white font-sans text-xs tracking-[0.2em] hover:bg-white/10 transition-colors duration-300 rounded-none cursor-pointer uppercase font-semibold"
            >
              Private Previews
            </button>
          </div>
        </div>

        {/* Bouncing scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-10 text-white/50 hover:text-white transition-colors duration-300">
          <span className="font-mono text-[9px] tracking-[0.3em] uppercase">Scroll</span>
          <ArrowDown className="w-4 h-4 animate-bounce-slow" />
        </div>
      </section>

      {/* 2. HORIZONTAL CATEGORY STRIP */}
      <section className="py-12 bg-brand-bg border-b border-brand-border/40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <h2 className="font-sans text-[11px] font-bold tracking-[0.25em] text-brand-muted uppercase mb-6">Collections</h2>
          {/* Scrollable Categories List */}
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin scroll-smooth select-none">
            {categories.map((cat, idx) => (
              <Link
                key={idx}
                to={cat.link}
                className="group relative flex-shrink-0 w-64 aspect-[4/5] overflow-hidden bg-[#1A1410] rounded-none shadow-xs"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover object-center opacity-85 group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex justify-between items-center text-white z-10">
                  <div>
                    <h3 className="font-serif font-bold italic text-base tracking-wide">{cat.name}</h3>
                    <span className={`font-sans text-[9px] font-bold tracking-widest uppercase ${cat.highlight ? 'text-brand-accent' : 'text-brand-gold'}`}>
                      {cat.highlight ? 'Limited Offers' : 'Explore Category'}
                    </span>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-white/10 group-hover:bg-brand-accent flex items-center justify-center transition-colors duration-300">
                    <ArrowRight className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS (Asymmetric Grid) */}
      <section className="py-20 sm:py-28 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          
          <div className="flex flex-col sm:flex-row justify-between items-baseline gap-4 mb-16">
            <div className="space-y-2">
              <span className="font-sans text-[10px] font-bold tracking-[0.25em] text-brand-accent uppercase block">Curated Curation</span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-text">Featured Items</h2>
            </div>
            <Link
              to="/products"
              className="font-sans text-[11px] font-bold tracking-widest text-brand-accent hover:text-brand-text hover:underline transition-colors uppercase"
            >
              Browse Full Catalog →
            </Link>
          </div>

          {/* Loader State */}
          {loading && page === 1 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16 lg:gap-y-24">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="space-y-4 rounded-none overflow-hidden">
                  <div className="aspect-[3/4] w-full animate-shimmer rounded-none" />
                  <div className="h-4 bg-brand-surface w-3/4 rounded-xs animate-shimmer" />
                  <div className="h-4 bg-brand-surface w-1/2 rounded-xs animate-shimmer" />
                </div>
              ))}
            </div>
          ) : error ? (
            /* Error State */
            <div className="text-center py-16 px-4 border border-brand-border/40 bg-brand-surface/20 max-w-lg mx-auto">
              <p className="font-serif italic text-lg text-brand-text mb-4">{error}</p>
              <p className="text-xs text-brand-muted mb-6">Unable to retrieve catalog data. Please check your local network connection.</p>
              <button
                onClick={() => { setPage(1); fetchFeaturedProducts(1, false); }}
                className="px-6 py-2.5 bg-brand-accent text-white font-sans text-[11px] font-bold tracking-widest uppercase hover:bg-brand-text transition-colors duration-300 flex items-center gap-2 mx-auto cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Retry loading
              </button>
            </div>
          ) : featuredProducts.length === 0 ? (
            /* Empty State */
            <div className="text-center py-16 px-4 border border-brand-border/40 bg-brand-surface/20 max-w-lg mx-auto">
              <p className="font-serif italic text-lg text-brand-text">No featured items found.</p>
              <p className="text-xs text-brand-muted mt-2">Check back later for seasonal lookbook drops.</p>
            </div>
          ) : (
            /* Product asymmetric layout */
            <div className="space-y-16 lg:space-y-24">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16 lg:gap-y-24 pb-[60px]">
                {featuredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="reveal-section opacity-0 translate-y-12 transition-all duration-1000 ease-out"
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>

              {/* Load More pagination button */}
              {hasMore && (
                <div className="flex justify-center pt-8">
                  <button
                    onClick={handleLoadMore}
                    disabled={loadingMore}
                    className="px-10 py-4 border border-brand-border text-brand-text hover:bg-brand-text hover:text-white transition-colors duration-300 font-sans text-xs font-semibold tracking-widest uppercase flex items-center gap-3 cursor-pointer disabled:opacity-50"
                  >
                    {loadingMore ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        Loading Items...
                      </>
                    ) : (
                      'Load More'
                    )}
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      </section>

      {/* 4. EDITORIAL PARALLAX BANNER */}
      <section className="reveal-section opacity-0 translate-y-12 transition-all duration-1000 ease-out bg-brand-surface py-0 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-2 items-center gap-12 py-16 md:py-24">
          {/* Left column info */}
          <div className="space-y-6 max-w-md">
            <span className="font-sans text-[10px] font-bold tracking-[0.25em] text-brand-accent uppercase block">Editorial Lookbook</span>
            <h3 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-brand-text">
              Crafted for the modern iconoclast.
            </h3>
            <p className="font-sans text-sm text-brand-muted leading-relaxed font-light">
              Every detail is engineered with organic raw textiles, designed to outlast season-bound trends. We believe in modular wardrobe blocks that speak of quiet luxury, texture depth, and deliberate silhouettes.
            </p>
            <div className="pt-2">
              <Link
                to="/products"
                className="inline-block px-8 py-3.5 bg-brand-accent text-white font-sans text-xs font-semibold tracking-widest hover:bg-brand-text transition-colors duration-300 rounded-none uppercase"
              >
                Explore Suede & Cashmere
              </Link>
            </div>
          </div>

          {/* Right column parallax container */}
          <div
            id="editorial-banner"
            className="relative h-[350px] sm:h-[450px] overflow-hidden rounded-none shadow-xl bg-[#1A1410]"
          >
            <img
              src="https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=1200&q=80"
              alt="Editorial Parallax Frame"
              style={{ transform: `translateY(${parallaxY - 60}px) scale(1.25)` }}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-150 ease-out opacity-90"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 5. INFINITE AUTO-SCROLLING MARQUEE */}
      <section className="reveal-section opacity-0 translate-y-12 transition-all duration-1000 ease-out py-16 bg-brand-bg">
        <div className="overflow-hidden py-8 bg-brand-surface/30 border-y border-brand-border/40 select-none">
          <div className="animate-marquee flex gap-8">
            {/* Iteration 1 */}
            {marqueeImages.map((img, idx) => (
              <div key={`m1-${idx}`} className="w-40 h-56 flex-shrink-0 bg-brand-surface relative overflow-hidden group">
                <img
                  src={img}
                  alt={`Marquee Thumbnail ${idx}`}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 rounded-none"
                  loading="lazy"
                />
              </div>
            ))}
            {/* Iteration 2 (Looping duplicate) */}
            {marqueeImages.map((img, idx) => (
              <div key={`m2-${idx}`} className="w-40 h-56 flex-shrink-0 bg-brand-surface relative overflow-hidden group">
                <img
                  src={img}
                  alt={`Marquee Loop Thumbnail ${idx}`}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 rounded-none"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DARK NEWSLETTER SECTION */}
      <section className="reveal-section opacity-0 translate-y-12 transition-all duration-1000 ease-out py-20 sm:py-28 bg-[#1A1410] text-[#F5EFE6] relative">
        <div className="max-w-2xl mx-auto px-6 text-center space-y-8 z-10 relative">
          <span className="font-sans text-[10px] font-bold tracking-[0.25em] text-brand-gold uppercase block">Exclusive Circular</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">Stay within the cycle</h2>
          <p className="font-sans text-sm text-[#9E968D] leading-relaxed max-w-md mx-auto font-light">
            Subscribe to receive private seasonal previews, lookbook campaigns, and invitations to store collection debuts.
          </p>

          <form onSubmit={handleSubscribe} className="relative max-w-md mx-auto pt-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                className="flex-1 bg-[#241D19] border border-[#332B26] outline-hidden py-3.5 px-4 text-sm text-[#F5EFE6] placeholder-[#9E968D] focus:ring-2 focus:ring-brand-accent focus:border-brand-accent focus:shadow-[0_0_15px_rgba(200,68,10,0.25)] transition-all duration-300 rounded-none font-sans"
              />
              <button
                type="submit"
                className="bg-brand-accent hover:bg-white hover:text-[#1A1410] text-white px-8 py-3.5 transition-colors duration-300 font-sans text-xs font-semibold tracking-widest uppercase cursor-pointer rounded-none"
              >
                Subscribe
              </button>
            </div>
          </form>
        </div>
      </section>

    </div>
  );
};

export default Home;
