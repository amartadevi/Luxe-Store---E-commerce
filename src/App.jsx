import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context Providers
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Auth from './pages/Auth';
import Wishlist from './pages/Wishlist';

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <WishlistProvider>
          <BrowserRouter>
            <ScrollToTop />
            
            {/* Global Container with theme styles */}
            <div className="flex flex-col min-h-screen bg-brand-bg text-brand-text transition-colors duration-200">
              
              {/* Header Navigation */}
              <Navbar />

              {/* Slide-out Cart Drawer Panel */}
              <CartDrawer />

              {/* Main Content Area */}
              <main className="flex-1 w-full">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/products/:id" element={<ProductDetail />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/login" element={<Auth />} />
                  <Route path="/register" element={<Auth />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  
                  {/* Fallback path redirection */}
                  <Route path="*" element={<Home />} />
                </Routes>
              </main>

              {/* Footer columns */}
              <Footer />
            </div>

            {/* Global Toaster Alerts */}
            <Toaster
              position="bottom-right"
              toastOptions={{
                duration: 2500,
                style: {
                  background: 'var(--brand-surface)',
                  color: 'var(--brand-text)',
                  border: '1px solid var(--brand-border)',
                  fontSize: '13px',
                  fontWeight: '600',
                  borderRadius: '2px',
                  fontFamily: "'Outfit', sans-serif",
                },
              }}
            />
          </BrowserRouter>
        </WishlistProvider>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
