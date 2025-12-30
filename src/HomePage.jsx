import React from 'react';
import { Zap, Shield, Truck, ChevronRight } from 'lucide-react';

// =====================================================
// HERO COMPONENT
// =====================================================
const Hero = ({ navigate }) => (
  <div className="relative h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-black to-pink-900"></div>
    <div className="absolute inset-0">
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute bg-white rounded-full opacity-20"
          style={{
            width: Math.random() * 4 + 1 + 'px',
            height: Math.random() * 4 + 1 + 'px',
            top: Math.random() * 100 + '%',
            left: Math.random() * 100 + '%',
            animation: `float ${Math.random() * 10 + 5}s infinite ease-in-out`,
            animationDelay: Math.random() * 5 + 's'
          }}
        />
      ))}
    </div>
    
    <div className="relative z-10 text-center px-4">
      <h1 className="text-7xl md:text-9xl font-black text-white mb-6 tracking-tighter">
        DUO THREDZ
      </h1>
      <div className="h-1 w-32 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-6"></div>
      <p className="text-2xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300 mb-8 font-bold">
        Elevate Your Streetwear Game
      </p>
      <button
        onClick={() => navigate('/shop')}
        className="group bg-gradient-to-r from-purple-500 to-pink-500 text-white px-12 py-4 rounded-full text-xl font-bold hover:scale-110 transform transition-all duration-300 shadow-2xl hover:shadow-purple-500/50 inline-flex items-center"
      >
        Explore Collection 
        <ChevronRight className="ml-2 group-hover:translate-x-2 transition-transform" />
      </button>
    </div>
  </div>
);

// =====================================================
// FEATURE CARD COMPONENT
// =====================================================
const FeatureCard = ({ icon, title, description }) => (
  <div className="group text-center">
    <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-xl">
      <div className="text-white">{icon}</div>
    </div>
    <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
    <p className="text-gray-400 text-lg">{description}</p>
  </div>
);

// =====================================================
// HOME PAGE COMPONENT
// =====================================================
const HomePage = ({ navigate }) => {
  const features = [
    { 
      icon: <Zap size={48} />, 
      title: 'Premium Quality', 
      desc: 'Crafted with the finest materials for lasting comfort' 
    },
    { 
      icon: <Shield size={48} />, 
      title: 'Authentic Designs', 
      desc: 'Original streetwear that stands out from the crowd' 
    },
    { 
      icon: <Truck size={48} />, 
      title: 'Fast Shipping', 
      desc: 'Get your gear delivered in 2-3 business days' 
    }
  ];

  return (
    <div className="min-h-screen">
      <Hero navigate={navigate} />
      
      {/* Features Section */}
      <div className="bg-gradient-to-b from-black to-gray-900 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-black text-center text-white mb-16">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, idx) => (
              <FeatureCard 
                key={idx}
                icon={feature.icon}
                title={feature.title}
                description={feature.desc}
              />
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600"></div>
        <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px'}}></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6">Join the Movement</h2>
          <p className="text-xl text-white/90 mb-8">Be part of the Duo Thredz community and express your unique style</p>
          <button 
            onClick={() => navigate('/shop')} 
            className="bg-white text-purple-600 px-12 py-4 rounded-full text-xl font-bold hover:scale-105 transition-all duration-300 shadow-2xl"
          >
            Start Shopping
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
};

export default HomePage;