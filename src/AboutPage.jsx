import React from 'react';
import { Heart, Zap, Shield } from 'lucide-react';

// =====================================================
// VALUE CARD COMPONENT
// =====================================================
const ValueCard = ({ icon, title, desc }) => (
  <div className="text-center group">
    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
      <div className="text-white">{icon}</div>
    </div>
    <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
    <p className="text-gray-400 text-lg leading-relaxed">{desc}</p>
  </div>
);

// =====================================================
// ABOUT PAGE COMPONENT
// =====================================================
const AboutPage = () => {
  const values = [
    { 
      icon: <Heart size={40} />, 
      title: 'Passion', 
      desc: 'We pour our heart into every design, creating pieces that resonate with your style' 
    },
    { 
      icon: <Zap size={40} />, 
      title: 'Innovation', 
      desc: 'Always pushing creative boundaries to bring you fresh, cutting-edge streetwear' 
    },
    { 
      icon: <Shield size={40} />, 
      title: 'Quality', 
      desc: 'Premium materials and exceptional craftsmanship in every single piece' 
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-900/20 to-black pt-32 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-6xl md:text-7xl font-black text-white mb-6">Our Story</h1>
          <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto"></div>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-20">
          <div className="order-2 md:order-1">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl transform rotate-6"></div>
              <img 
                src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600" 
                alt="Duo Thredz Story" 
                className="relative rounded-3xl shadow-2xl w-full"
              />
            </div>
          </div>
          
          <div className="order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Born from Passion</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Duo Thredz started in 2020 with a simple mission: to create streetwear that combines uncompromising quality with bold, authentic designs. We believe fashion is a form of self-expression, and everyone deserves to look and feel their best.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Every piece in our collection is designed with care, crafted with premium materials, and made to last. We're not just selling clothes—we're building a community of individuals who dare to stand out.
            </p>
            <p className="text-gray-400 text-base italic">
              "Style is a way to say who you are without having to speak." - Our Philosophy
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-black text-white text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((value, idx) => (
              <ValueCard 
                key={idx}
                icon={value.icon}
                title={value.title}
                desc={value.desc}
              />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '5000+', label: 'Happy Customers' },
            { number: '200+', label: 'Products' },
            { number: '50+', label: 'Countries' },
            { number: '4.9', label: 'Rating' }
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;