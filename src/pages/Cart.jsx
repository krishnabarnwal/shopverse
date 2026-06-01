import { useCart } from "../CartContext";
import { Trash2, Minus, Plus, Tag, ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const navigate = useNavigate();

  // Calculate totals and savings
  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const originalTotal = cartItems.reduce((total, item) => total + ((item.originalPrice || item.price) * item.quantity), 0);
  const totalSavings = originalTotal - cartTotal;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center bg-slate-50 p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }} 
          className="flex flex-col items-center"
        >
          <div className="w-24 h-24 bg-slate-200 text-slate-400 rounded-full flex items-center justify-center mb-6">
            <ShoppingBag size={48} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Your Cart is Empty</h1>
          <p className="text-slate-500 mb-8 text-center max-w-md">Looks like you haven't added anything to your cart yet. Discover our premium collections.</p>
          <Link to="/products">
            <motion.button 
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30"
            >
              Continue Shopping
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-8">Shopping Cart</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Column: Cart Items List */}
          <div className="flex-grow">
            <div className="bg-white shadow-sm rounded-2xl overflow-hidden border border-slate-200">
              <ul className="divide-y divide-slate-100">
                <AnimatePresence>
                  {cartItems.map((item) => (
                    <motion.li 
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, x: -20 }}
                      transition={{ duration: 0.2 }}
                      key={item.id} 
                      className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6 hover:bg-slate-50/50 transition-colors"
                    >
                      
                      {/* Image and Title */}
                      <div className="flex items-center gap-6 flex-1 w-full sm:w-auto">
                        <img 
                          src={item.images ? item.images[0] : item.image} 
                          alt={item.name} 
                          className="w-24 h-24 object-cover rounded-xl bg-slate-100 flex-shrink-0 border border-slate-200" 
                        />
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">{item.name}</h3>
                          
                          {/* Item Pricing & Discount */}
                          <div className="flex items-center gap-3 mt-1">
                            <p className="text-slate-900 font-bold text-lg">₹{item.price.toLocaleString('en-IN')}</p>
                            {item.originalPrice && (
                              <p className="text-sm text-slate-400 line-through">₹{item.originalPrice.toLocaleString('en-IN')}</p>
                            )}
                          </div>
                          {item.originalPrice && (
                            <p className="text-green-600 text-sm font-bold mt-1 flex items-center gap-1">
                              <Tag size={14} /> 
                              You save ₹{((item.originalPrice - item.price) * item.quantity).toLocaleString('en-IN')}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Quantity Controls & Remove Button */}
                      <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                        
                        <div className="flex items-center bg-white rounded-full p-1 border border-slate-200 shadow-sm">
                          <motion.button 
                            whileTap={{ scale: 0.9 }}
                            onClick={() => updateQuantity(item.id, item.quantity - 1)} 
                            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition-all text-slate-600"
                          >
                            <Minus size={16} />
                          </motion.button>
                          
                          <span className="w-10 text-center font-bold text-slate-900">{item.quantity}</span>
                          
                          <motion.button 
                            whileTap={{ scale: 0.9 }}
                            onClick={() => updateQuantity(item.id, item.quantity + 1)} 
                            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition-all text-slate-600"
                          >
                            <Plus size={16} />
                          </motion.button>
                        </div>

                        <motion.button 
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeFromCart(item.id)} 
                          className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-full transition-colors flex-shrink-0" 
                          title="Remove item"
                        >
                          <Trash2 size={22} />
                        </motion.button>

                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>
          </div>

          {/* Right Column: Order Summary Sidebar */}
          <div className="w-full lg:w-96 flex-shrink-0">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-28">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 text-sm text-slate-600 mb-6 border-b border-slate-100 pb-6">
                <div className="flex justify-between">
                  <span>Total MRP</span>
                  <span className="font-medium text-slate-500 line-through">₹{originalTotal.toLocaleString('en-IN')}</span>
                </div>
                
                {totalSavings > 0 && (
                  <div className="flex justify-between text-green-600 font-bold">
                    <span>Discount on MRP</span>
                    <span>-₹{totalSavings.toLocaleString('en-IN')}</span>
                  </div>
                )}
                
                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  <span className="font-bold text-green-600">FREE</span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-6">
                <span className="text-slate-900 font-bold">Total Amount</span>
                <div className="text-right">
                  <span className="text-3xl font-extrabold text-slate-900 block">₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Big Savings Badge */}
              {totalSavings > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 bg-green-50 border border-green-200 text-green-700 p-3 rounded-xl text-center font-bold text-sm"
                >
                  🎉 You are saving ₹{totalSavings.toLocaleString('en-IN')} on this order!
                </motion.div>
              )}
              
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/checkout')}
                className="w-full bg-slate-900 text-white font-bold py-4 px-6 rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20"
              >
                Proceed to Checkout
              </motion.button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}