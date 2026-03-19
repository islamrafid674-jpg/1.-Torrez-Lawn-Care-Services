import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Send, Phone, CheckCircle } from 'lucide-react';

export default function RequestService() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a backend
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-zinc-50 py-24">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-[2rem] shadow-2xl text-center max-w-lg mx-auto border border-gray-100"
        >
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-12 h-12 text-primary" />
          </div>
          <h2 className="text-4xl font-bold text-zinc-900 mb-4">Request Received!</h2>
          <p className="text-gray-600 text-lg mb-10 leading-relaxed">
            Thank you for contacting Torrez Lawn Care Services. We have received your request and will be in touch shortly to schedule your free estimate.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="bg-zinc-950 hover:bg-primary text-white px-8 py-4 rounded-full font-bold transition-colors duration-300 shadow-lg hover:shadow-primary/30"
          >
            Submit Another Request
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Page Header */}
      <div className="bg-zinc-950 pt-40 pb-24 md:pt-48 md:pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 mb-6"
          >
            <span className="w-8 h-[2px] bg-primary"></span>
            <span className="text-primary-light text-sm font-bold tracking-widest uppercase">
              Free Estimate
            </span>
            <span className="w-8 h-[2px] bg-primary"></span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight"
          >
            Request Service
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Fill out the form below and we'll get back to you with a personalized quote for your property.
          </motion.p>
        </div>
      </div>

      <div className="py-24 bg-zinc-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            
            {/* Form Section */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-primary-light"></div>
              <div className="p-8 md:p-12">
                <h3 className="text-3xl font-bold text-zinc-900 mb-8">Tell Us About Your Project</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-zinc-700 mb-2">Full Name *</label>
                      <input 
                        type="text" 
                        id="name" 
                        required
                        className="w-full px-5 py-4 bg-zinc-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-zinc-700 mb-2">Phone Number *</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        required
                        className="w-full px-5 py-4 bg-zinc-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                        placeholder="(985) 555-0123"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-zinc-700 mb-2">Email Address</label>
                      <input 
                        type="email" 
                        id="email" 
                        className="w-full px-5 py-4 bg-zinc-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="service" className="block text-sm font-semibold text-zinc-700 mb-2">Service Needed *</label>
                      <select 
                        id="service" 
                        required
                        className="w-full px-5 py-4 bg-zinc-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none"
                      >
                        <option value="">Select a service...</option>
                        <option value="lawn-maintenance">Lawn Maintenance</option>
                        <option value="mulch">Mulch Installation</option>
                        <option value="pine-straw">Pine Straw Installation</option>
                        <option value="garden">Garden Maintenance</option>
                        <option value="tree-trimming">Tree Trimming</option>
                        <option value="other">Other / Multiple Services</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="address" className="block text-sm font-semibold text-zinc-700 mb-2">Property Address *</label>
                    <input 
                      type="text" 
                      id="address" 
                      required
                      className="w-full px-5 py-4 bg-zinc-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      placeholder="123 Main St, Hammond, LA 70401"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-zinc-700 mb-2">Additional Details</label>
                    <textarea 
                      id="message" 
                      rows={4}
                      className="w-full px-5 py-4 bg-zinc-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                      placeholder="Tell us more about what you need..."
                    ></textarea>
                  </div>

                  <div className="pt-6">
                    <button 
                      type="submit" 
                      className="w-full bg-zinc-950 text-white font-bold py-4 px-8 rounded-xl hover:bg-primary transition-colors duration-300 shadow-lg hover:shadow-primary/30 flex items-center justify-center space-x-2 group"
                    >
                      <span>Request Your Free Estimate</span>
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-8"
            >
              <div className="bg-white p-8 rounded-[2rem] shadow-lg border border-gray-100">
                <h3 className="text-2xl font-bold text-zinc-900 mb-6">Need Immediate Assistance?</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Skip the form and give us a call or text right now. We're ready to answer your questions.
                </p>
                <a 
                  href="tel:985-662-4350" 
                  className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-white font-bold py-4 px-6 rounded-xl transition-colors duration-300 flex items-center justify-center space-x-3 group"
                >
                  <Phone className="w-5 h-5" />
                  <span>(985) 662-4350</span>
                </a>
              </div>

              <div className="bg-zinc-950 p-8 rounded-[2rem] shadow-xl text-white">
                <h3 className="text-2xl font-bold mb-6">Why Choose Us?</h3>
                <ul className="space-y-4">
                  {[
                    'Licensed & Insured Professionals',
                    'Free, No-Obligation Estimates',
                    'Reliable & On-Time Service',
                    '100% Satisfaction Guarantee'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
}
