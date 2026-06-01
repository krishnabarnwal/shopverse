import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Truck, ShieldCheck, ChevronLeft, Smartphone, Tag } from 'lucide-react';
import { useCart } from '../CartContext'; 

const Checkout = () => {
  const { cartItems, clearCart } = useCart(); 
  const navigate = useNavigate();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', address: '', city: '', zipCode: '', upiId: ''
  });

  // Calculate Pricing & Savings
  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const originalTotal = cartItems.reduce((total, item) => total + ((item.originalPrice || item.price) * item.quantity), 0);
  const totalSavings = originalTotal - cartTotal;
  
  // 18% GST for India
  const tax = cartTotal * 0.18;
  const grandTotal = cartTotal + tax;

  useEffect(() => {
    if (cartItems.length === 0 && !isProcessing) {
      navigate('/cart');
    }
  }, [cartItems, navigate, isProcessing]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    setTimeout(() => {
      clearCart();
      setIsProcessing(false);
      alert(`Order placed successfully using ${paymentMethod.toUpperCase()}! Thank you for shopping with ShopVerse.`);
      navigate('/products'); 
    }, 2000);
  };

  if (cartItems.length === 0 && !isProcessing) return null;

  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center gap-4 mb-10">
          <Link to="/cart" className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-100 transition-colors text-gray-600">
            <ChevronLeft size={24} />
          </Link>
          <h1 className="text-4xl font-extrabold text-gray-900">Checkout</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left Column: Form (Remains the same) */}
          <div className="w-full lg:w-2/3">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Truck className="text-blue-600" /> Shipping Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2"><label className="text-sm font-semibold text-gray-700">First Name</label><input required type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="John" /></div>
                  <div className="space-y-2"><label className="text-sm font-semibold text-gray-700">Last Name</label><input required type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Doe" /></div>
                  <div className="space-y-2 md:col-span-2"><label className="text-sm font-semibold text-gray-700">Email Address</label><input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="john@example.com" /></div>
                  <div className="space-y-2 md:col-span-2"><label className="text-sm font-semibold text-gray-700">Street Address</label><input required type="text" name="address" value={formData.address} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="123 Main St" /></div>
                  <div className="space-y-2"><label className="text-sm font-semibold text-gray-700">City</label><input required type="text" name="city" value={formData.city} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="New Delhi" /></div>
                  <div className="space-y-2"><label className="text-sm font-semibold text-gray-700">PIN Code</label><input required type="text" name="zipCode" value={formData.zipCode} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="110001" /></div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <CreditCard className="text-blue-600" /> Payment Method
                </h2>
                
                <div className="space-y-4">
                  <div className={`border-2 rounded-xl transition-all ${paymentMethod === 'upi' ? 'border-blue-600 bg-blue-50' : 'border-gray-100 hover:border-gray-200'}`}>
                    <label className="flex items-center p-4 cursor-pointer">
                      <input type="radio" name="payment" value="upi" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="w-5 h-5 text-blue-600" />
                      <Smartphone className="ml-3 text-gray-500" size={20} />
                      <span className="ml-3 font-semibold text-gray-900">UPI (GPay, PhonePe, Paytm)</span>
                    </label>
                    {paymentMethod === 'upi' && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="px-4 pb-4 pl-12">
                        <input type="text" name="upiId" value={formData.upiId} onChange={handleInputChange} required placeholder="Enter UPI ID (e.g., name@okhdfcbank)" className="w-full bg-white border border-gray-300 text-gray-900 px-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                      </motion.div>
                    )}
                  </div>

                  <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${paymentMethod === 'credit' ? 'border-blue-600 bg-blue-50' : 'border-gray-100 hover:border-gray-200'}`}>
                    <input type="radio" name="payment" value="credit" checked={paymentMethod === 'credit'} onChange={() => setPaymentMethod('credit')} className="w-5 h-5 text-blue-600" />
                    <span className="ml-3 font-semibold text-gray-900">Credit or Debit Card</span>
                  </label>
                  
                  <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-blue-600 bg-blue-50' : 'border-gray-100 hover:border-gray-200'}`}>
                    <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="w-5 h-5 text-blue-600" />
                    <span className="ml-3 font-semibold text-gray-900">Cash on Delivery</span>
                  </label>
                </div>
              </div>
              <div className="hidden lg:block"></div>
            </form>
          </div>

          {/* Right Column: Order Summary & Savings */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sticky top-28">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Order Review</h3>
              
              {/* Items List with Original Prices */}
              <div className="space-y-4 mb-6 border-b border-gray-100 pb-6 max-h-60 overflow-y-auto pr-2 scrollbar-hide">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-3">
                       <span className="font-bold text-gray-900 bg-gray-100 px-2 py-1 rounded-md">{item.quantity}x</span>
                       <span className="text-gray-700 truncate w-32 font-medium" title={item.name}>{item.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-gray-900 block">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                      {item.originalPrice && (
                        <span className="text-xs text-gray-400 line-through block">₹{(item.originalPrice * item.quantity).toLocaleString('en-IN')}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 text-gray-600 mb-6 border-b border-gray-100 pb-6 text-sm">
                <div className="flex justify-between">
                  <span>Total MRP</span>
                  <span className="text-gray-400 line-through">₹{originalTotal.toLocaleString('en-IN')}</span>
                </div>
                {totalSavings > 0 && (
                  <div className="flex justify-between text-green-600 font-bold">
                    <span>Discount</span>
                    <span>-₹{totalSavings.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-900 font-medium pt-2">
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST (18%)</span>
                  <span className="font-medium text-gray-900">₹{tax.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-bold text-green-600">Free</span>
                </div>
              </div>

              {/* Grand Total */}
              <div className="flex justify-between items-end mb-4">
                <span className="text-lg font-bold text-gray-900">Total to Pay</span>
                <span className="text-3xl font-extrabold text-blue-600">
                  ₹{grandTotal.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Savings Badge */}
              {totalSavings > 0 && (
                <div className="mb-6 flex items-center justify-center gap-2 bg-green-50 text-green-700 py-2 rounded-lg font-bold text-sm">
                  <Tag size={16} /> Total Savings: ₹{totalSavings.toLocaleString('en-IN')}
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  const form = document.querySelector('form');
                  if(form.reportValidity()) {
                    handleSubmit(e);
                  }
                }}
                disabled={isProcessing}
                className={`w-full py-4 rounded-xl font-bold text-lg text-white transition-all flex items-center justify-center gap-2 shadow-lg ${
                  isProcessing ? 'bg-blue-400 cursor-not-allowed' : 'bg-gray-900 hover:bg-gray-800'
                }`}
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </span>
                ) : (
                  <>
                    <ShieldCheck size={20} /> Secure Checkout
                  </>
                )}
              </motion.button>
              
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;