import React, { useState, useEffect } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
import HomePage from './HomePage';
import ShopPage from './ShopPage';
import CollectionsPage from './CollectionsPage';
import AboutPage from './AboutPage';
import ContactPage from './ContactPage';
import CheckoutPage from './CheckoutPage';

// =====================================================
// ROUTER UTILITY
// =====================================================
const useRouter = () => {
  const [route, setRoute] = useState(window.location.hash.slice(1) || '/');
  
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash.slice(1) || '/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (path) => {
    window.location.hash = path;
    setRoute(path);
    window.scrollTo(0, 0);
  };

  return { route, navigate };
};

// =====================================================
// PRODUCT DATA
// =====================================================
const PRODUCTS = [
  {
    id: 1,
    name: 'Urban Legend Hoodie',
    price: 89,
    category: 'hoodie',
    color: 'Black',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800'
  },
  {
    id: 2,
    name: 'Midnight Vibes Tee',
    price: 45,
    category: 'tshirt',
    color: 'Navy',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800'
  },
  {
    id: 3,
    name: 'Neon Dreams Hoodie',
    price: 95,
    category: 'hoodie',
    color: 'Purple',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800'
  },
  {
    id: 4,
    name: 'Street Classic Tee',
    price: 39,
    category: 'tshirt',
    color: 'White',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800'
  },
  {
    id: 5,
    name: 'Shadow Hoodie',
    price: 92,
    category: 'hoodie',
    color: 'Gray',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800'
  },
  {
    id: 6,
    name: 'Electric Pulse Tee',
    price: 48,
    category: 'tshirt',
    color: 'Black',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800'
  },
  {
    id: 7,
    name: 'Cosmic Energy Hoodie',
    price: 99,
    category: 'hoodie',
    color: 'Blue',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800'
  },
  {
    id: 8,
    name: 'Retro Wave Tee',
    price: 42,
    category: 'tshirt',
    color: 'Pink',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800'
  },
  {
    id: 9,
    name: 'Phantom Hoodie',
    price: 88,
    category: 'hoodie',
    color: 'Black',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800'
  }
];

// =====================================================
// MAIN APP COMPONENT
// =====================================================
const App = () => {
  const { route, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Add item to cart
  const handleAddToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        // Item already in cart, increase quantity
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // New item, add to cart
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
    
    // Show success message
    const itemName = product.name.length > 20 
      ? product.name.substring(0, 20) + '...' 
      : product.name;
    alert(`✓ ${itemName} added to cart!`);
  };

  // Update item quantity
  const handleUpdateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // Remove item from cart
  const handleRemoveItem = (itemId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  // Clear entire cart
  const handleClearCart = () => {
    setCartItems([]);
  };

  // Calculate total cart count
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const renderPage = () => {
    switch (route) {
      case '/':
        return <HomePage navigate={navigate} />;
      case '/shop':
        return <ShopPage products={PRODUCTS} onAddToCart={handleAddToCart} />;
      case '/collections':
        return <CollectionsPage navigate={navigate} />;
      case '/about':
        return <AboutPage />;
      case '/contact':
        return <ContactPage />;
      case '/checkout':
        return <CheckoutPage cartItems={cartItems} navigate={navigate} onClearCart={handleClearCart} />;
      default:
        return <HomePage navigate={navigate} />;
    }
  };

  return (
    <div className="bg-black min-h-screen">
      <Navigation 
        currentRoute={route} 
        navigate={navigate} 
        cartItems={cartItems}
        cartCount={cartCount}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        scrolled={scrolled}
      />
      
      <main>
        {renderPage()}
      </main>
      
      <Footer navigate={navigate} />
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
        
        .animate-scaleIn {
          animation: scaleIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default App;