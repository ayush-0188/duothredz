import React, { useState } from 'react';
import { CreditCard, Lock, MapPin, User, Mail, Phone, Package, ArrowLeft, CheckCircle } from 'lucide-react';

// =====================================================
// CHECKOUT PAGE COMPONENT
// =====================================================
const CheckoutPage = ({ cartItems, navigate, onClearCart }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    // Shipping Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    
    // Payment Info
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    
    // Additional
    saveInfo: false,
    shippingMethod: 'standard'
  });

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingCost = formData.shippingMethod === 'express' ? 15 : formData.shippingMethod === 'overnight' ? 25 : 5;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (currentStep === 1) {
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.address) {
        alert('Please fill in all required shipping fields');
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (!formData.cardNumber || !formData.cardName || !formData.expiryDate || !formData.cvv) {
        alert('Please fill in all payment fields');
        return;
      }
      
      // Simulate order processing
      setOrderPlaced(true);
      setTimeout(() => {
        onClearCart();
      }, 3000);
    }
  };

  // Order Success Screen
  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 pt-32 pb-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-32 h-32 rounded-full mx-auto mb-8 flex items-center justify-center animate-scaleIn">
            <CheckCircle size={64} className="text-white" />
          </div>
          <h1 className="text-5xl font-black text-white mb-4">Order Confirmed!</h1>
          <p className="text-gray-400 text-xl mb-8">
            Thank you for your purchase. We've sent a confirmation email to <span className="text-purple-400">{formData.email}</span>
          </p>
          
          <div className="bg-gray-800 rounded-3xl p-8 mb-8">
            <div className="grid grid-cols-2 gap-4 text-left">
              <div>
                <p className="text-gray-500 text-sm mb-1">Order Number</p>
                <p className="text-white font-bold">#DT{Math.floor(Math.random() * 1000000)}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Total Amount</p>
                <p className="text-white font-bold">${total.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Estimated Delivery</p>
                <p className="text-white font-bold">
                  {formData.shippingMethod === 'overnight' ? '1 day' : formData.shippingMethod === 'express' ? '2-3 days' : '5-7 days'}
                </p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Shipping To</p>
                <p className="text-white font-bold">{formData.city}, {formData.state}</p>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navigate('/shop')}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-xl font-bold hover:scale-105 transition-all"
            >
              Continue Shopping
            </button>
            <button
              onClick={() => navigate('/')}
              className="bg-gray-800 text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-700 transition-all"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Empty Cart Check
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-black pt-32 pb-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <Package size={64} className="mx-auto text-gray-700 mb-4" />
          <h1 className="text-4xl font-black text-white mb-4">Your cart is empty</h1>
          <p className="text-gray-400 text-lg mb-8">Add some items before checking out</p>
          <button
            onClick={() => navigate('/shop')}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-xl font-bold hover:scale-105 transition-all inline-flex items-center gap-2"
          >
            <ArrowLeft size={20} />
            Go to Shop
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <button
            onClick={() => navigate('/shop')}
            className="text-purple-400 hover:text-purple-300 flex items-center gap-2 mb-4 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Shop
          </button>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">Checkout</h1>
          
          {/* Progress Steps */}
          <div className="flex items-center gap-4 mt-8">
            <div className={`flex items-center gap-2 ${currentStep >= 1 ? 'text-purple-400' : 'text-gray-600'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${currentStep >= 1 ? 'bg-purple-500 text-white' : 'bg-gray-800'}`}>
                1
              </div>
              <span className="font-semibold hidden sm:inline">Shipping</span>
            </div>
            <div className="flex-1 h-0.5 bg-gray-800"></div>
            <div className={`flex items-center gap-2 ${currentStep >= 2 ? 'text-purple-400' : 'text-gray-600'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${currentStep >= 2 ? 'bg-purple-500 text-white' : 'bg-gray-800'}`}>
                2
              </div>
              <span className="font-semibold hidden sm:inline">Payment</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              {/* Step 1: Shipping Information */}
              {currentStep === 1 && (
                <div className="bg-gray-800 rounded-3xl p-8 mb-6">
                  <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2">
                    <MapPin size={24} className="text-purple-400" />
                    Shipping Information
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-purple-400 mb-2 font-semibold">First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full bg-gray-900 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-purple-400 mb-2 font-semibold">Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full bg-gray-900 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-purple-400 mb-2 font-semibold">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-gray-900 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-purple-400 mb-2 font-semibold">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-gray-900 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-purple-400 mb-2 font-semibold">Address *</label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        className="w-full bg-gray-900 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-purple-400 mb-2 font-semibold">City *</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full bg-gray-900 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-purple-400 mb-2 font-semibold">State *</label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        className="w-full bg-gray-900 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-purple-400 mb-2 font-semibold">ZIP Code *</label>
                      <input
                        type="text"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleChange}
                        className="w-full bg-gray-900 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-purple-400 mb-2 font-semibold">Country</label>
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full bg-gray-900 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      >
                        <option>United States</option>
                        <option>Canada</option>
                        <option>United Kingdom</option>
                        <option>Australia</option>
                      </select>
                    </div>
                  </div>

                  {/* Shipping Method */}
                  <div className="mt-8">
                    <h3 className="text-xl font-bold text-white mb-4">Shipping Method</h3>
                    <div className="space-y-3">
                      {[
                        { value: 'standard', label: 'Standard Shipping', time: '5-7 business days', cost: 5 },
                        { value: 'express', label: 'Express Shipping', time: '2-3 business days', cost: 15 },
                        { value: 'overnight', label: 'Overnight Shipping', time: 'Next day', cost: 25 }
                      ].map(method => (
                        <label key={method.value} className="flex items-center gap-4 bg-gray-900 p-4 rounded-xl cursor-pointer hover:bg-gray-700 transition-colors">
                          <input
                            type="radio"
                            name="shippingMethod"
                            value={method.value}
                            checked={formData.shippingMethod === method.value}
                            onChange={handleChange}
                            className="w-5 h-5"
                          />
                          <div className="flex-1">
                            <div className="text-white font-semibold">{method.label}</div>
                            <div className="text-gray-400 text-sm">{method.time}</div>
                          </div>
                          <div className="text-purple-400 font-bold">${method.cost}</div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl font-bold text-lg hover:scale-105 transition-all"
                  >
                    Continue to Payment
                  </button>
                </div>
              )}

              {/* Step 2: Payment Information */}
              {currentStep === 2 && (
                <div className="bg-gray-800 rounded-3xl p-8">
                  <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2">
                    <CreditCard size={24} className="text-purple-400" />
                    Payment Information
                  </h2>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-purple-400 mb-2 font-semibold">Card Number *</label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        placeholder="1234 5678 9012 3456"
                        maxLength="19"
                        className="w-full bg-gray-900 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-purple-400 mb-2 font-semibold">Cardholder Name *</label>
                      <input
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full bg-gray-900 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-purple-400 mb-2 font-semibold">Expiry Date *</label>
                        <input
                          type="text"
                          name="expiryDate"
                          value={formData.expiryDate}
                          onChange={handleChange}
                          placeholder="MM/YY"
                          maxLength="5"
                          className="w-full bg-gray-900 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-purple-400 mb-2 font-semibold">CVV *</label>
                        <input
                          type="text"
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleChange}
                          placeholder="123"
                          maxLength="4"
                          className="w-full bg-gray-900 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-6">
                      <input
                        type="checkbox"
                        name="saveInfo"
                        checked={formData.saveInfo}
                        onChange={handleChange}
                        className="w-5 h-5"
                      />
                      <label className="text-gray-400">Save payment information for future purchases</label>
                    </div>

                    <div className="bg-gray-900 p-4 rounded-xl flex items-center gap-3 mt-6">
                      <Lock size={20} className="text-green-500" />
                      <p className="text-gray-400 text-sm">Your payment information is encrypted and secure</p>
                    </div>
                  </div>

                  <div className="flex gap-4 mt-8">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="flex-1 bg-gray-700 text-white py-4 rounded-xl font-bold hover:bg-gray-600 transition-all"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl font-bold hover:scale-105 transition-all"
                    >
                      Place Order
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-3xl p-8 sticky top-32">
              <h2 className="text-2xl font-black text-white mb-6">Order Summary</h2>
              
              {/* Cart Items */}
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {cartItems.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-xl" />
                    <div className="flex-1">
                      <h3 className="text-white font-semibold text-sm">{item.name}</h3>
                      <p className="text-gray-400 text-xs">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-purple-400 font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-700 pt-6 space-y-3">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span>${shippingCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-700 pt-3 flex justify-between text-2xl font-black">
                  <span className="text-white">Total</span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;