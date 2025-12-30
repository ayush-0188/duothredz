import React, { useState } from 'react';
import { ShoppingCart, X, Plus, Minus, Trash2 } from 'lucide-react';

// =====================================================
// CART BUTTON COMPONENT
// =====================================================
const CartButton = ({ cartItems, onUpdateQuantity, onRemoveItem, cartCount, navigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    setIsOpen(false);
    navigate('/checkout');
  };

  return (
    <>
      {/* Cart Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative text-white hover:text-purple-400 transition-colors hover:scale-110 transform duration-300"
        aria-label="Shopping Cart"
      >
        <ShoppingCart size={24} />
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-gradient-to-r from-pink-500 to-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold animate-bounce">
            {cartCount}
          </span>
        )}
      </button>

      {/* Cart Dropdown/Modal */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsOpen(false)}
          ></div>

          {/* Cart Panel */}
          <div className="fixed top-0 right-0 h-full w-full md:w-96 bg-gray-900 shadow-2xl z-50 transform transition-transform duration-300">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-800">
                <h2 className="text-2xl font-black text-white flex items-center gap-2">
                  <ShoppingCart size={24} />
                  Your Cart
                </h2>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6">
                {cartItems.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart size={64} className="mx-auto text-gray-700 mb-4" />
                    <p className="text-gray-400 text-lg">Your cart is empty</p>
                    <p className="text-gray-600 text-sm mt-2">Add some items to get started!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="bg-gray-800 rounded-2xl p-4 flex gap-4">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-xl"
                        />
                        <div className="flex-1">
                          <h3 className="text-white font-bold mb-1">{item.name}</h3>
                          <p className="text-gray-400 text-sm mb-2">{item.color}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-purple-400 font-bold">${item.price}</span>
                            
                            {/* Quantity Controls */}
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                className="w-7 h-7 bg-gray-700 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors"
                                disabled={item.quantity <= 1}
                              >
                                <Minus size={14} />
                              </button>
                              <span className="text-white font-bold w-8 text-center">{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                className="w-7 h-7 bg-gray-700 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors"
                              >
                                <Plus size={14} />
                              </button>
                              <button
                                onClick={() => onRemoveItem(item.id)}
                                className="w-7 h-7 bg-red-600/20 rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors ml-2"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer with Total and Checkout */}
              {cartItems.length > 0 && (
                <div className="border-t border-gray-800 p-6 space-y-4">
                  <div className="flex items-center justify-between text-lg">
                    <span className="text-gray-400">Subtotal:</span>
                    <span className="text-white font-bold">${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Shipping:</span>
                    <span className="text-gray-400">Calculated at checkout</span>
                  </div>
                  <div className="flex items-center justify-between text-2xl border-t border-gray-800 pt-4">
                    <span className="text-white font-black">Total:</span>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 font-black">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                  <button 
                    onClick={handleCheckout}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl font-bold text-lg hover:scale-105 transition-all duration-300 shadow-xl"
                  >
                    Proceed to Checkout
                  </button>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="w-full bg-gray-800 text-white py-3 rounded-xl font-semibold hover:bg-gray-700 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default CartButton;