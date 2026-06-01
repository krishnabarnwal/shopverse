import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, AtSign, ChevronDown, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  // Handle Form Validation & Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      // Simulate API call
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: "", email: "", message: "" });
      }, 3000);
    }
  };

  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const faqs = [
    { q: "Do you ship internationally?", a: "Currently, we ship within India, but international shipping is coming soon!" },
    { q: "What is your return policy?", a: "We offer a 7-day hassle-free return policy on all unworn fashion items and sealed electronics." },
    { q: "How can I track my order?", a: "Once your order is dispatched, you will receive a tracking link via email and SMS." }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      
      {/* Hero Section */}
      <motion.div 
        initial="hidden" animate="visible" variants={fadeUp}
        className="max-w-7xl mx-auto text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-gray-900">
          Get in Touch with ShopVerse
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Whether you have a question about our latest electronics, fashion collections, or need help with an order, we are here for you.
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        
        {/* Left Col: Contact Info Cards */}
        <motion.div 
          variants={staggerContainer} initial="hidden" animate="visible"
          className="space-y-6"
        >
          <motion.div variants={fadeUp} className="bg-white border border-gray-200 p-8 rounded-2xl shadow-sm">
            <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
            <div className="space-y-6">
              
              {/* Info Items */}
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Support Email</p>
                  <p className="font-medium">shopversee@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Personal Email</p>
                  <p className="font-medium">krishnaaaaa@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                  <AtSign size={22} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Social Media</p>
                  <p className="font-medium">@shopverse1289</p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-medium">Ghaziabad, Uttar Pradesh</p>
                </div>
              </div>

            </div>
          </motion.div>
        </motion.div>

        {/* Right Col: Contact Form */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible">
          <form 
            onSubmit={handleSubmit}
            className="bg-white border border-gray-200 p-8 rounded-2xl shadow-sm flex flex-col gap-5"
          >
            <h3 className="text-2xl font-bold mb-2">Send us a Message</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input 
                type="text" name="name" value={formData.name} onChange={handleChange}
                className={`w-full bg-gray-50 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
                placeholder="Your Name"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input 
                type="text" name="email" value={formData.email} onChange={handleChange}
                className={`w-full bg-gray-50 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
                placeholder="your@email.com"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Message</label>
              <textarea 
                name="message" value={formData.message} onChange={handleChange} rows="4"
                className={`w-full bg-gray-50 border ${errors.message ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none`}
                placeholder="How can we help you?"
              />
              {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-md flex items-center justify-center gap-2 transition-all mt-2"
            >
              {isSubmitted ? "Message Sent!" : <><Send size={18} /> Send Message</>}
            </motion.button>
          </form>
        </motion.div>
      </div>

      {/* FAQ Section */}
      <motion.div 
        initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
        className="max-w-4xl mx-auto mb-20"
      >
        <h3 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details key={index} className="group bg-white border border-gray-200 rounded-xl p-6 cursor-pointer marker:content-[''] shadow-sm hover:shadow-md transition-shadow">
              <summary className="flex justify-between items-center font-semibold text-lg">
                {faq.q}
                <ChevronDown className="transition-transform group-open:rotate-180 text-gray-400" />
              </summary>
              <p className="mt-4 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </motion.div>

    </div>
  );
}