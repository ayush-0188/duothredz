import React, { useState } from 'react';
import { ShoppingCart, Star } from 'lucide-react';

// =====================================================
// PRODUCT CARD COMPONENT
// =====================================================
const ProductCard = ({ product, onAddToCart }) => (
  <div className="group">
    <div className="bg-gray-800 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-500 transform hover:-translate-y-3">
      <div className="relative overflow-hidden h-96">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <button 
          onClick={() => onAddToCart(product)}
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white text-black px-8 py-3 rounded-full font-bold opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2"
        >
          <ShoppingCart size={20} /> Add to Cart
        </button>
        <span className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
          {product.color}
        </span>
      </div>
      <div className="p-6">
        <h3 className="text-white text-2xl font-bold mb-3">{product.name}</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} className="text-yellow-400 fill-current" />
            ))}
          </div>
          <span className="text-purple-400 text-3xl font-black">${product.price}</span>
        </div>
      </div>
    </div>
  </div>
);

// =====================================================
// SHOP PAGE COMPONENT
// =====================================================
const ShopPage = ({ products, onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-6xl font-black text-white mb-4">Our Collection</h1>
            <p className="text-gray-400 text-xl">Discover your next favorite piece</p>
          </div>
          
          <div className="flex gap-3 flex-wrap">
            {['all', 'hoodie', 'tshirt'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-3 rounded-full font-bold capitalize transition-all duration-300 ${
                  selectedCategory === cat 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white scale-105' 
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {cat === 'all' ? 'All Products' : cat + 's'}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

        {/* No Products Message */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-xl">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopPage;