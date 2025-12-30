import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import CartButton from './Cart';

// =====================================================
// NAVIGATION COMPONENT
// =====================================================
const Navigation = ({ currentRoute, navigate, cartItems, cartCount, onUpdateQuantity, onRemoveItem, scrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/shop', label: 'Shop' },
    { path: '/collections', label: 'Collections' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-black/95 backdrop-blur-md shadow-lg shadow-purple-500/20' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div 
            className="text-3xl font-black tracking-tighter cursor-pointer hover:scale-105 transition-transform"
            onClick={() => navigate('/')}
          >
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400 bg-clip-text text-transparent">
              DUO THREDZ
            </span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navItems.map(item => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`relative text-white font-semibold hover:text-purple-400 transition-all duration-300 group ${
                  currentRoute === item.path ? 'text-purple-400' : ''
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full ${
                  currentRoute === item.path ? 'w-full' : ''
                }`}></span>
              </button>
            ))}
          </div>

          {/* Cart & Mobile Menu Toggle */}
          <div className="flex items-center space-x-4">
            <CartButton 
              cartItems={cartItems}
              cartCount={cartCount}
              onUpdateQuantity={onUpdateQuantity}
              onRemoveItem={onRemoveItem}
              navigate={navigate}
            />
            
            <button 
              className="md:hidden text-white" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-gray-800 animate-slideDown">
          {navItems.map(item => (
            <button
              key={item.path}
              onClick={() => { 
                navigate(item.path); 
                setMobileMenuOpen(false); 
              }}
              className={`block w-full text-left px-4 py-4 text-white hover:bg-purple-900/30 font-semibold hover:translate-x-2 transition-all duration-300 ${
                currentRoute === item.path ? 'bg-purple-900/20 text-purple-400' : ''
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navigation;