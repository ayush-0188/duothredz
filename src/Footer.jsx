import React, { useState } from 'react';
import { Instagram, Facebook, Twitter } from 'lucide-react';

// =====================================================
// FOOTER COMPONENT
// =====================================================
const Footer = ({ navigate }) => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Thanks for subscribing with ${email}!`);
      setEmail('');
    }
  };

  const socialLinks = [
    { icon: <Instagram size={20} />, label: 'Instagram' },
    { icon: <Facebook size={20} />, label: 'Facebook' },
    { icon: <Twitter size={20} />, label: 'Twitter' }
  ];

  const shopLinks = [
    { label: 'New Arrivals', path: '/shop' },
    { label: 'Hoodies', path: '/shop' },
    { label: 'T-Shirts', path: '/shop' },
    { label: 'Sale', path: '/shop' }
  ];

  const companyLinks = [
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
    { label: 'Collections', path: '/collections' },
    { label: 'Our Story', path: '/about' }
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-400 py-16 px-4 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Section */}
          <div>
            <div className="text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent mb-4">
              DUO THREDZ
            </div>
            <p className="text-gray-500 mb-6 leading-relaxed">
              Elevating streetwear since 2020. Join our community of style innovators.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => (
                <button 
                  key={idx}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 transition-all text-white hover:scale-110 transform"
                  aria-label={social.label}
                >
                  {social.icon}
                </button>
              ))}
            </div>
          </div>
          
          {/* Shop Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Shop</h3>
            <ul className="space-y-3">
              {shopLinks.map((link, idx) => (
                <li key={idx}>
                  <button 
                    onClick={() => navigate(link.path)} 
                    className="hover:text-purple-400 transition-colors hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Company Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              {companyLinks.map((link, idx) => (
                <li key={idx}>
                  <button 
                    onClick={() => navigate(link.path)} 
                    className="hover:text-purple-400 transition-colors hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Newsletter</h3>
            <p className="text-gray-500 mb-4">
              Get the latest drops and exclusive offers straight to your inbox
            </p>
            <div className="flex gap-2">
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email" 
                className="flex-1 bg-gray-800 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              />
              <button 
                onClick={handleNewsletterSubmit}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg font-bold hover:scale-105 transition-transform"
              >
                Join
              </button>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              &copy; 2025 Duo Thredz. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <button className="hover:text-purple-400 transition-colors">Privacy Policy</button>
              <button className="hover:text-purple-400 transition-colors">Terms of Service</button>
              <button className="hover:text-purple-400 transition-colors">Shipping Policy</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;