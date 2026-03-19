import { motion } from 'motion/react';
import { Star, Quote, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Jenkins',
      location: 'Hammond, LA',
      text: 'Torrez Lawn Care has completely transformed our front yard. They are always on time, very professional, and the attention to detail is unmatched. Highly recommend their weekly maintenance service!',
      rating: 5
    },
    {
      name: 'Michael Boudreaux',
      location: 'Ponchatoula, LA',
      text: 'I hired them for a massive pine straw installation and some tree trimming. The crew worked incredibly fast, cleaned up everything perfectly, and the price was exactly what was quoted. Great local business.',
      rating: 5
    },
    {
      name: 'Emily Chen',
      location: 'Mandeville, LA',
      text: 'After struggling to find a reliable lawn service, finding Torrez was a blessing. They communicate well, show up when they say they will, and my flower beds have never looked better.',
      rating: 5
    },
    {
      name: 'David Thompson',
      location: 'Covington, LA',
      text: 'Excellent service from start to finish. The owner came out personally to give the estimate and the crew did a fantastic job with our spring cleanup and fresh mulch. Will definitely use them again.',
      rating: 5
    },
    {
      name: 'Jessica Landry',
      location: 'Madisonville, LA',
      text: 'Very impressed with their professionalism. They don\'t just mow and leave; they take the time to edge properly and blow off all the concrete. It\'s the little things that make a big difference.',
      rating: 5
    }
  ];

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
              Client Reviews
            </span>
            <span className="w-8 h-[2px] bg-primary"></span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight"
          >
            Don't Just Take Our Word For It
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed"
          >
            See what your neighbors in Hammond and surrounding areas have to say about our premium lawn care and landscaping services.
          </motion.p>
        </div>
      </div>

      {/* Testimonials Grid */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 relative break-inside-avoid"
              >
                <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/10" />
                <div className="flex mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed relative z-10">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xl mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="pattern-circles" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="2" fill="currentColor" />
              </pattern>
            </defs>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)" />
          </svg>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Ready to become our next satisfied customer?</h2>
          <p className="text-xl text-primary-light mb-10 font-light max-w-2xl mx-auto">
            Join hundreds of happy homeowners who trust Torrez Lawn Care Services with their properties.
          </p>
          <Link 
            to="/request" 
            className="inline-flex items-center bg-zinc-950 hover:bg-zinc-800 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl hover:-translate-y-1"
          >
            Request Your Free Estimate
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
