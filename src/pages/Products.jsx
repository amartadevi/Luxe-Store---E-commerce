import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ArrowUpDown, X, ChevronLeft, ChevronRight, Star, RefreshCw } from 'lucide-react';
import useProducts from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import filterProducts from '../utils/filterProducts';
import formatPrice from '../utils/formatPrice';

export const Products = () => {
  const { products, loading } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter States
  const [category, setCategory] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 350]);
  const [size, setSize] = useState('All');
  const [color, setColor] = useState('All');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('newest');

  // Mobile Filter Drawer Toggle
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Handle updates from Search URL Parameters
  useEffect(() => {
    const urlCategory = searchParams.get('category');
    const urlSearch = searchParams.get('search');

    if (urlCategory) {
      setCategory(urlCategory);
    } else {
      setCategory('All');
    }
    
    // Reset page number on filter changes
    setCurrentPage(1);
  }, [searchParams]);

  // Clean URL search/category when resetting filters manually
  const handleResetFilters = () => {
    setCategory('All');
    setPriceRange([0, 350]);
    setSize('All');
    setColor('All');
    setMinRating(0);
    setSortBy('newest');
    setSearchParams({}); // Clear parameters
    setCurrentPage(1);
  };

  // Filter and Sort Logic
  const searchQuery = searchParams.get('search') || '';
  
  // Filter
  let filtered = filterProducts(products, {
    category,
    priceRange,
    size,
    color,
    rating: minRating,
  });

  // Apply search query filter if exists
  if (searchQuery.trim()) {
    filtered = filtered.filter(p => 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating.rate - a.rating.rate;
    // 'newest' default
    return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
  });

  // Paginate
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sorted.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sorted.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter Assets arrays
  const categoriesList = ['All', 'Men', 'Women', 'Accessories', 'Sale'];
  const sizesList = ['All', 'XS', 'S', 'M', 'L', 'XL', 'OS'];
  const colorsList = [
    { name: 'All', value: 'transparent' },
    { name: 'Ember', value: '#e8540a' },
    { name: 'Sand', value: '#fde8d0' },
    { name: 'Charcoal', value: '#1a0a00' },
    { name: 'Amber', value: '#f5c842' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 min-h-screen">
      
      {/* Top Banner/Header */}
      <div className="border-b border-brand-border/40 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-brand-text">
            {searchQuery ? `Search Results for "${searchQuery}"` : category === 'All' ? 'Full Collection' : `${category} Drops`}
          </h1>
          <p className="text-sm text-brand-muted">
            Showing {loading ? 0 : sorted.length} curated wardrobe items.
          </p>
        </div>

        {/* Toolbar controls */}
        <div className="flex items-center justify-between md:justify-end gap-4 w-full md:w-auto">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="md:hidden flex items-center gap-2 px-4 py-2 border border-brand-border rounded-xs text-sm font-semibold text-brand-text hover:bg-brand-surface transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>

          {/* Sorting */}
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-brand-muted" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-brand-surface border border-brand-border text-brand-text text-xs font-semibold py-2 px-3 rounded-xs outline-hidden cursor-pointer"
            >
              <option value="newest">Sort: Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating: Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid Layout (Sidebar Filters + Cards Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Desktop Sidebar Filters */}
        <aside className="hidden md:block space-y-8 border-r border-brand-border/40 pr-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-brand-text">Filter Catalog</h2>
            <button
              onClick={handleResetFilters}
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              Reset All
            </button>
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-muted">Category</h3>
            <div className="flex flex-col gap-2">
              {categoriesList.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSearchParams(cat === 'All' ? {} : { category: cat })}
                  className={`text-sm text-left transition-colors cursor-pointer ${
                    category === cat ? 'text-primary font-bold' : 'text-brand-text hover:text-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-bold uppercase tracking-widest text-brand-muted">Price Range</h3>
              <span className="text-xs font-bold text-brand-text">{formatPrice(priceRange[1])} max</span>
            </div>
            <input
              type="range"
              min="0"
              max="350"
              step="10"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="w-full h-1 bg-brand-border rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-xs text-brand-muted">
              <span>{formatPrice(0)}</span>
              <span>{formatPrice(350)}</span>
            </div>
          </div>

          {/* Sizing Toggles */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-muted">Size</h3>
            <div className="flex flex-wrap gap-2">
              {sizesList.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSize(sz)}
                  className={`px-3 py-1.5 border text-xs font-bold rounded-xs cursor-pointer transition-colors ${
                    size === sz
                      ? 'bg-brand-text border-brand-text text-brand-bg'
                      : 'border-brand-border hover:border-brand-text text-brand-text bg-brand-surface/40'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Color swatches */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-muted">Colors</h3>
            <div className="flex flex-wrap gap-2.5">
              {colorsList.map((col) => (
                <button
                  key={col.name}
                  onClick={() => setColor(col.name)}
                  title={col.name}
                  className={`w-6 h-6 rounded-full border flex items-center justify-center cursor-pointer transition-transform hover:scale-110 ${
                    color === col.name ? 'border-primary border-2 scale-110' : 'border-brand-border'
                  }`}
                  style={{ backgroundColor: col.value === 'transparent' ? '' : col.value }}
                >
                  {col.name === 'All' && <span className="text-[9px] font-bold text-brand-text">ALL</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Star rating selector */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-muted">Minimum Rating</h3>
            <div className="flex flex-col gap-2">
              {[4.8, 4.6, 4.4, 0].map((rateVal) => (
                <button
                  key={rateVal}
                  onClick={() => setMinRating(rateVal)}
                  className={`text-sm text-left flex items-center gap-1.5 transition-colors cursor-pointer ${
                    minRating === rateVal ? 'text-primary font-bold' : 'text-brand-text hover:text-primary'
                  }`}
                >
                  {rateVal === 0 ? (
                    <span>All ratings</span>
                  ) : (
                    <>
                      <div className="flex text-accent">
                        <Star className="w-3.5 h-3.5 fill-accent" />
                      </div>
                      <span>{rateVal}+ Stars</span>
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <main className="col-span-1 md:col-span-3 space-y-12">
          
          {loading ? (
            /* Skeleton grid */
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="space-y-4 animate-pulse">
                  <div className="aspect-3/4 bg-brand-surface rounded-xs" />
                  <div className="h-4 bg-brand-surface w-3/4 rounded-xs" />
                  <div className="h-4 bg-brand-surface w-1/4 rounded-xs" />
                </div>
              ))}
            </div>
          ) : currentItems.length === 0 ? (
            <div className="h-96 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-brand-surface flex items-center justify-center text-brand-muted">
                <SlidersHorizontal className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-brand-text">No items match your filters</h3>
                <p className="text-sm text-brand-muted mt-1">Try loosening your price slider or choosing another color.</p>
              </div>
              <button
                onClick={handleResetFilters}
                className="px-6 py-2.5 bg-brand-text text-brand-bg font-semibold rounded-xs hover:bg-primary hover:text-white transition-colors cursor-pointer text-sm"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <>
              {/* Cards Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {currentItems.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>

              {/* Pagination controls */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-1.5 pt-8 border-t border-brand-border/20">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 border border-brand-border rounded-xs text-brand-text hover:bg-brand-surface disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  
                  {Array.from({ length: totalPages }).map((_, idx) => (
                    <button
                      key={idx + 1}
                      onClick={() => handlePageChange(idx + 1)}
                      className={`w-9 h-9 border text-xs font-bold rounded-xs cursor-pointer transition-colors ${
                        currentPage === idx + 1
                          ? 'bg-brand-text border-brand-text text-brand-bg'
                          : 'border-brand-border hover:border-brand-text text-brand-text bg-brand-surface/40'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2 border border-brand-border rounded-xs text-brand-text hover:bg-brand-surface disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer"
                    aria-label="Next page"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Mobile Filters Drawer Overlay */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden animate-fade-in">
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          {/* mobile drawer panels */}
          <div className="relative w-full max-w-xs h-full bg-brand-bg p-6 shadow-2xl flex flex-col z-10 overflow-y-auto animate-slide-in-right">
            <div className="flex justify-between items-center pb-4 border-b border-brand-border mb-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-brand-text">Filter Catalog</h2>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 rounded-full text-brand-muted hover:text-brand-text cursor-pointer"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Category */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-brand-muted">Category</h3>
                <div className="flex flex-wrap gap-2">
                  {categoriesList.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setSearchParams(cat === 'All' ? {} : { category: cat });
                        setMobileFiltersOpen(false);
                      }}
                      className={`px-3 py-1.5 border text-xs font-bold rounded-xs cursor-pointer ${
                        category === cat
                          ? 'bg-primary border-primary text-white'
                          : 'border-brand-border text-brand-text bg-brand-surface/40'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-brand-muted">Price</h3>
                  <span className="text-xs font-bold text-brand-text">{formatPrice(priceRange[1])}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="350"
                  step="10"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full h-1 bg-brand-border rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              {/* Sizes */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-brand-muted">Sizes</h3>
                <div className="flex flex-wrap gap-2">
                  {sizesList.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSize(sz)}
                      className={`px-3 py-1.5 border text-xs font-bold rounded-xs cursor-pointer ${
                        size === sz
                          ? 'bg-brand-text border-brand-text text-brand-bg'
                          : 'border-brand-border text-brand-text bg-brand-surface/40'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-brand-muted">Colors</h3>
                <div className="flex flex-wrap gap-2.5">
                  {colorsList.map((col) => (
                    <button
                      key={col.name}
                      onClick={() => setColor(col.name)}
                      className={`w-6 h-6 rounded-full border flex items-center justify-center cursor-pointer ${
                        color === col.name ? 'border-primary border-2 scale-105' : 'border-brand-border'
                      }`}
                      style={{ backgroundColor: col.value === 'transparent' ? '' : col.value }}
                    >
                      {col.name === 'All' && <span className="text-[9px] font-bold">ALL</span>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Rating */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-brand-muted">Rating</h3>
                <div className="flex flex-col gap-2">
                  {[4.8, 4.6, 4.4, 0].map((rateVal) => (
                    <button
                      key={rateVal}
                      onClick={() => setMinRating(rateVal)}
                      className={`text-sm text-left flex items-center gap-1.5 cursor-pointer ${
                        minRating === rateVal ? 'text-primary font-bold' : 'text-brand-text'
                      }`}
                    >
                      {rateVal === 0 ? (
                        <span>All ratings</span>
                      ) : (
                        <>
                          <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                          <span>{rateVal}+ Stars</span>
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-brand-border/40 grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    handleResetFilters();
                    setMobileFiltersOpen(false);
                  }}
                  className="py-2.5 border border-brand-border text-xs uppercase font-bold text-brand-text bg-brand-surface/40 hover:bg-brand-surface rounded-xs"
                >
                  Reset
                </button>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="py-2.5 bg-primary text-white text-xs uppercase font-bold hover:bg-primary-hover rounded-xs"
                >
                  Apply
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Products;
