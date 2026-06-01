import { motion } from 'framer-motion';
import { Target, Heart, Globe, ShieldCheck } from 'lucide-react';

const About = () => {
  // Animation variants for scroll reveals
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const values = [
    {
      icon: <Globe size={32} />,
      title: "Eco-Friendly Mission",
      description: "We rigorously research and source products that minimize environmental impact without sacrificing quality."
    },
    {
      icon: <Heart size={32} />,
      title: "Customer First",
      description: "Our dedicated support team ensures your experience is seamless from checkout to delivery."
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "Premium Dependability",
      description: "Every item in our store goes through strict quality control to guarantee lasting durability."
    },
    {
      icon: <Target size={32} />,
      title: "Avant-Garde Curation",
      description: "We don't just follow trends; we source unique, cutting-edge designs that stand out."
    }
  ];

  return (
    <div className="min-h-screen bg-white pb-24">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80" 
            alt="Our Team" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gray-900/70"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 font-medium"
          >
            Driven by passion, defined by exceptional quality.
          </motion.p>
        </div>
      </section>

      {/* The Origin Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="w-full lg:w-1/2"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img 
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=80" 
                alt="ShopVerse Office" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border-4 border-white/20 rounded-3xl z-10 pointer-events-none"></div>
            </div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="w-full lg:w-1/2"
          >
            <motion.h2 variants={fadeUpVariant} className="text-4xl font-extrabold text-gray-900 mb-6">
              Who We Are
            </motion.h2>
            <motion.div variants={fadeUpVariant} className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                Welcome to <strong><b>ShopVerse</b></strong>, from <strong>Krishna Kumar Barnwal</strong> and teams your ultimate destination for premium electronics and avant-garde fashion. We are dedicated to giving you the very best products, with an unwavering focus on dependability, customer service, and absolute uniqueness.
              </p>
              <p>
                Founded in 2026, ShopVerse has come a long way from its humble beginnings in a small home office. When we first started out, our shared passion for eco-friendly gadgets and minimalist design drove us to do intense research, quit our day jobs, and turn hard work and inspiration into to a booming online store. 
              </p>
              <p>
                Today, we are thrilled to serve a global community of forward-thinking customers, and we are proud to be a part of the eco-conscious wing of the modern tech and fashion industry.
              </p>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* Core Values Section */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeUpVariant}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-500">
              The principles that guide everything we do, from product curation to customer support.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value, index) => (
              <motion.div 
                key={index}
                variants={fadeUpVariant}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default About;