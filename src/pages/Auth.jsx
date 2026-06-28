import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, User, ShieldAlert, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

export const Auth = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // 'login' or 'register'

  // Input states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, password, confirmPassword } = formData;

    // Common Email validations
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

    // Common password length validation
    if (!password || password.length < 6) {
      toast.error('Password must be at least 6 characters long.', {
        style: {
          background: 'var(--brand-surface)',
          color: 'var(--brand-text)',
          border: '1px solid var(--brand-border)',
        },
      });
      return;
    }

    if (mode === 'login') {
      // Mock Login success
      toast.success(`Welcome back, ${email.split('@')[0]}!`, {
        icon: '👋',
        style: {
          background: 'var(--brand-surface)',
          color: 'var(--brand-text)',
          border: '1px solid var(--brand-border)',
        },
      });
      navigate('/');
    } else {
      // Register Validations
      if (!name) {
        toast.error('Please enter your full name.', {
          style: {
            background: 'var(--brand-surface)',
            color: 'var(--brand-text)',
            border: '1px solid var(--brand-border)',
          },
        });
        return;
      }
      if (password !== confirmPassword) {
        toast.error('Passwords do not match.', {
          style: {
            background: 'var(--brand-surface)',
            color: 'var(--brand-text)',
            border: '1px solid var(--brand-border)',
          },
        });
        return;
      }

      // Mock registration success
      toast.success('Account created successfully! Please sign in.', {
        icon: '🎉',
        style: {
          background: 'var(--brand-surface)',
          color: 'var(--brand-text)',
          border: '1px solid var(--brand-border)',
        },
      });
      setMode('login');
      setFormData({ name: '', email: '', password: '', confirmPassword: '' });
    }
  };

  const handleSocialLogin = (platform) => {
    toast.success(`Authenticated securely via ${platform} (Mock UI)`, {
      style: {
        background: 'var(--brand-surface)',
        color: 'var(--brand-text)',
        border: '1px solid var(--brand-border)',
      },
    });
    navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex items-center justify-center min-h-[80vh]">
      
      {/* Auth Card wrapper */}
      <div className="w-full max-w-md bg-brand-surface/20 border border-brand-border/40 p-6 sm:p-8 rounded-xs shadow-md space-y-6 text-left animate-fade-in">
        
        {/* Toggle Headings */}
        <div className="flex border-b border-brand-border/30 text-sm font-semibold uppercase tracking-wider text-brand-muted">
          <button
            onClick={() => {
              setMode('login');
              setFormData({ name: '', email: '', password: '', confirmPassword: '' });
            }}
            className={`flex-1 py-3 border-b-2 -mb-[1px] transition-colors cursor-pointer ${
              mode === 'login' ? 'border-primary text-primary font-bold' : 'border-transparent hover:text-brand-text'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => {
              setMode('register');
              setFormData({ name: '', email: '', password: '', confirmPassword: '' });
            }}
            className={`flex-1 py-3 border-b-2 -mb-[1px] transition-colors cursor-pointer ${
              mode === 'register' ? 'border-primary text-primary font-bold' : 'border-transparent hover:text-brand-text'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Brand details short */}
        <div className="text-center space-y-1">
          <h2 className="text-xl font-serif font-black tracking-widest text-brand-text">
            EMBER STORE
          </h2>
          <p className="text-xs text-brand-muted">
            {mode === 'login' ? 'Sign in to access your wishlist and history.' : 'Register to checkout faster.'}
          </p>
        </div>

        {/* Input Forms */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Name Field (Register only) */}
          {mode === 'register' && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-brand-muted uppercase">Full Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-brand-muted">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInput}
                  placeholder="John Doe"
                  className="w-full bg-brand-surface border border-brand-border rounded-xs pl-10 pr-4 py-2.5 text-sm text-brand-text outline-hidden focus:border-brand-text"
                  required
                />
              </div>
            </div>
          )}

          {/* Email Field */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-brand-muted uppercase">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-brand-muted">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInput}
                placeholder="name@example.com"
                className="w-full bg-brand-surface border border-brand-border rounded-xs pl-10 pr-4 py-2.5 text-sm text-brand-text outline-hidden focus:border-brand-text"
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-brand-muted uppercase">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-brand-muted">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInput}
                placeholder="••••••"
                className="w-full bg-brand-surface border border-brand-border rounded-xs pl-10 pr-4 py-2.5 text-sm text-brand-text outline-hidden focus:border-brand-text"
                required
              />
            </div>
          </div>

          {/* Confirm Password (Register only) */}
          {mode === 'register' && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-brand-muted uppercase">Confirm Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-brand-muted">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInput}
                  placeholder="••••••"
                  className="w-full bg-brand-surface border border-brand-border rounded-xs pl-10 pr-4 py-2.5 text-sm text-brand-text outline-hidden focus:border-brand-text"
                  required
                />
              </div>
            </div>
          )}

          {/* Submit Action */}
          <button
            type="submit"
            className="w-full py-3 bg-brand-text text-brand-bg hover:bg-primary hover:text-white font-bold text-xs uppercase tracking-widest rounded-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            {mode === 'login' ? 'Sign In' : 'Create Account'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Separator lines */}
        <div className="relative flex items-center justify-center py-2">
          <div className="absolute inset-x-0 h-[1px] bg-brand-border/40" />
          <span className="relative bg-brand-bg px-3 text-[10px] uppercase font-bold text-brand-muted tracking-wider">
            Or continue with
          </span>
        </div>

        {/* Social auth buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => handleSocialLogin('Google')}
            className="py-2.5 border border-brand-border hover:border-brand-text rounded-xs text-xs font-bold text-brand-text bg-brand-surface/40 hover:bg-brand-surface transition-colors cursor-pointer flex justify-center items-center gap-2"
          >
            {/* Google Vector Icon */}
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12.24 10.285V13.4h6.887c-.648 2.41-2.519 4.113-5.136 4.113-3.072 0-5.568-2.496-5.568-5.568s2.496-5.568 5.568-5.568c1.373 0 2.635.494 3.616 1.414l2.39-2.39C18.17 3.512 15.352 2.5 12.24 2.5 6.75 2.5 2.25 7 2.25 12.5S6.75 22.5 12.24 22.5c5.38 0 9.76-3.87 9.76-9.5 0-.585-.05-1.17-.15-1.715h-9.61z" />
            </svg>
            Google
          </button>

          <button
            onClick={() => handleSocialLogin('Facebook')}
            className="py-2.5 border border-brand-border hover:border-brand-text rounded-xs text-xs font-bold text-brand-text bg-brand-surface/40 hover:bg-brand-surface transition-colors cursor-pointer flex justify-center items-center gap-2"
          >
            {/* Facebook Vector Icon */}
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
            </svg>
            Facebook
          </button>
        </div>

      </div>

    </div>
  );
};

export default Auth;
