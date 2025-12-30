import React from 'react';
import { ChevronRight } from 'lucide-react';

// =====================================================
// COLLECTION CARD COMPONENT
// =====================================================
const CollectionCard = ({ collection, navigate }) => (
  <div 
    className="group relative h-96 rounded-3xl overflow-hidden cursor-pointer" 
    onClick={() => navigate('/shop')}
  >
    <img 
      src={collection.image} 
      alt={collection.title} 
      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
    />
    <div className={`absolute inset-0 bg-gradient-to-t ${collection.gradient} opacity-60 group-hover:opacity-80 transition-opacity duration-300`}></div>
    <div className="absolute inset-0 flex flex-col justify-end p-8">
      <span className="text-white/80 text-sm font-bold mb-2 uppercase tracking-wider">
        {collection.items}
      </span>
      <h3 className="text-4xl font-black text-white mb-2">{collection.title}</h3>
      <p className="text-white/90 text-lg mb-4">{collection.desc}</p>
      <button className="bg-white text-black px-6 py-3 rounded-full font-bold w-fit group-hover:scale-105 transition-transform flex items-center gap-2">
        View Collection <ChevronRight size={20} />
      </button>
    </div>
  </div>
);

// =====================================================
// COLLECTIONS PAGE COMPONENT
// =====================================================
const CollectionsPage = ({ navigate }) => {
  const collections = [
    { 
      title: 'Hoodie Heaven', 
      desc: 'Stay cozy in style',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800',
      items: '12 Items',
      gradient: 'from-purple-600 to-blue-600'
    },
    { 
      title: 'Tee Time', 
      desc: 'Classic meets contemporary',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
      items: '18 Items',
      gradient: 'from-pink-600 to-orange-600'
    },
    { 
      title: 'Limited Edition', 
      desc: 'Exclusive drops',
      image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800',
      items: '5 Items',
      gradient: 'from-green-600 to-teal-600'
    },
    { 
      title: 'Essentials', 
      desc: 'Wardrobe staples',
      image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800',
      items: '20 Items',
      gradient: 'from-red-600 to-pink-600'
    }
  ];

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-6xl md:text-7xl font-black text-white mb-4">Collections</h1>
          <p className="text-gray-400 text-xl">Curated styles for every vibe</p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {collections.map((collection, idx) => (
            <CollectionCard 
              key={idx}
              collection={collection}
              navigate={navigate}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 backdrop-blur-lg rounded-3xl p-12 border border-purple-500/20">
            <h2 className="text-4xl font-black text-white mb-4">Can't Find What You're Looking For?</h2>
            <p className="text-gray-300 text-lg mb-6">Browse our entire collection for more options</p>
            <button
              onClick={() => navigate('/shop')}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all duration-300 shadow-xl inline-flex items-center gap-2"
            >
              View All Products <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectionsPage;