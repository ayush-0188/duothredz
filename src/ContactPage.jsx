import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

// =====================================================
// CONTACT INFO CARD COMPONENT
// =====================================================
const ContactInfoCard = ({ icon, title, lines }) => (
  <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 shadow-xl hover:scale-105 transition-transform">
    <div className="flex items-start gap-6">
      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
        {lines.map((line, idx) => (
          <p 
            key={idx} 
            className={`text-lg ${idx === lines.length - 1 ? 'text-gray-500 text-sm mt-1' : 'text-gray-400'}`}
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  </div>
);

// =====================================================
// CONTACT PAGE COMPONENT
// =====================================================
const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const contactInfo = [
    { 
      icon: <Mail className="text-white" size={28} />, 
      title: 'Email', 
      lines: ['hello@duothredz.com', 'support@duothredz.com', 'Response within 24 hours']
    },
    { 
      icon: <Phone className="text-white" size={28} />, 
      title: 'Phone', 
      lines: ['+1 (555) 123-4567', '+1 (555) 987-6543', 'Mon-Fri, 9am-6pm EST']
    },
    { 
      icon: <MapPin className="text-white" size={28} />, 
      title: 'Location', 
      lines: ['123 Streetwear Ave', 'New York, NY 10001', 'United States']
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      alert(`Thanks ${formData.name}! We'll get back to you soon.`);
      setFormData({ name: '', email: '', message: '' });
    } else {
      alert('Please fill in all fields.');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-6xl md:text-7xl font-black text-white mb-4">Let's Connect</h1>
          <p className="text-gray-400 text-xl">We'd love to hear from you</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur-lg rounded-3xl p-8 border border-purple-500/20 shadow-2xl">
              <h2 className="text-3xl font-bold text-white mb-8">Get in Touch</h2>
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-purple-400 mb-3 font-bold text-lg">
                    Name
                  </label>
                  <input 
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full bg-black/50 text-white rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all" 
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-purple-400 mb-3 font-bold text-lg">
                    Email
                  </label>
                  <input 
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full bg-black/50 text-white rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all" 
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-purple-400 mb-3 font-bold text-lg">
                    Message
                  </label>
                  <textarea 
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5" 
                    placeholder="Tell us what's on your mind..."
                    className="w-full bg-black/50 text-white rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none"
                  ></textarea>
                </div>
                <button 
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl font-bold text-lg hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-purple-500/50 flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Send Message
                </button>
              </div>
            </div>
          </div>

          {/* Contact Info Cards */}
          <div className="space-y-6">
            {contactInfo.map((info, idx) => (
              <ContactInfoCard 
                key={idx}
                icon={info.icon}
                title={info.title}
                lines={info.lines}
              />
            ))}

            {/* Map Placeholder */}
            <div className="bg-gray-800 rounded-3xl overflow-hidden h-64 relative">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900/40 to-pink-900/40">
                <div className="text-center">
                  <MapPin size={48} className="text-white mx-auto mb-2" />
                  <p className="text-white font-bold text-lg">Visit Our Store</p>
                  <p className="text-gray-300 text-sm">123 Streetwear Ave, NYC</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;