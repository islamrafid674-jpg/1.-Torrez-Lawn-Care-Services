import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Phone, CalendarCheck, FileText, CheckCircle, Award, ArrowRight } from 'lucide-react';

export default function Home() {
  const processSteps = [
    {
      icon: <CalendarCheck className="w-8 h-8 text-primary" />,
      title: 'In-Person Appointment',
      description: 'We visit your property to understand your specific needs and assess the scope of work.'
    },
    {
      icon: <FileText className="w-8 h-8 text-primary" />,
      title: 'Written Estimates',
      description: 'Receive a clear, detailed, and transparent quote with no hidden fees.'
    },
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: 'Professional Service',
      description: 'Our experienced team executes the work efficiently and to the highest standards.'
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-primary" />,
      title: 'Final Inspection',
      description: 'We walk through the completed job with you to ensure 100% satisfaction.'
    }
  ];

  const services = [
    {
      title: 'Lawn Care',
      description: 'Regular mowing, edging, and blowing to keep your yard looking pristine year-round.',
      image: 'https://sunlightwaterandus.com/wp-content/uploads/2023/04/What-Is-the-Best-Time-To-Seed-Lawn-in-NJ-500x383.png'
    },
    {
      title: 'Landscaping',
      description: 'Transform your outdoor space with our professional landscaping design and installation.',
      image: 'https://mikesbackyardnursery.com/wp-content/uploads/2014/03/rsz_dsc_0034.jpg'
    },
    {
      title: 'Pressure Washing',
      description: 'Restore the beauty of your driveways, walkways, and home exterior with high-pressure cleaning.',
      image: 'https://www.hotsyab.com/wp-content/uploads/2019/05/Hotsy_Pressure_Washer_PSI_vs_GPM.jpg'
    },
    {
      title: 'Property Builds',
      description: 'Custom outdoor structures and property enhancements to elevate your living space.',
      image: 'https://assets.savills.com/properties/GBCBRSCKS260004/CKS260004_01_l_lis.jpg'
    },
    {
      title: 'Maintenance',
      description: 'Comprehensive property maintenance to ensure everything functions perfectly.',
      image: 'https://img.freepik.com/free-photo/man-installs-heating-system-house-checks-pipes-with-wrench_169016-55822.jpg?semt=ais_hybrid&w=740&q=80'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center pt-24">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ 
            backgroundImage: 'url("https://images.pexels.com/photos/158063/bellingrath-gardens-alabama-landscape-scenic-158063.jpeg?cs=srgb&dl=pexels-pixabay-158063.jpg&fm=jpg")',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-zinc-950/70 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="flex items-center space-x-2 mb-6">
              <span className="w-8 h-[2px] bg-primary"></span>
              <span className="text-primary-light text-sm font-bold tracking-widest uppercase">
                Torrez Lawn Care Services
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
              Reliable Lawn Care & Landscaping <span className="text-primary">You Can Trust</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed font-light">
              Professional lawn maintenance, landscaping, and property care in Hammond, LA & surrounding areas. We bring your outdoor vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="tel:985-662-4350" 
                className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-[0_0_20px_rgba(0,171,103,0.3)] hover:shadow-[0_0_30px_rgba(0,171,103,0.5)] hover:-translate-y-1 flex items-center justify-center"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call or Text Us
              </a>
              <Link 
                to="/request" 
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:-translate-y-1 flex items-center justify-center"
              >
                Request Service
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Us Teaser & Trust Banner */}
      <section className="pt-12 pb-24 bg-white">
        {/* Trust Banner */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 mb-16">
          <div className="bg-zinc-900/95 backdrop-blur-md border border-white/10 py-6 px-8 rounded-2xl shadow-2xl">
            <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 text-gray-300 text-sm md:text-base font-medium">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-primary mr-2" />
                Licensed & Insured
              </div>
              <div className="hidden md:block w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-primary mr-2" />
                Free Written Estimates
              </div>
              <div className="hidden md:block w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-primary mr-2" />
                100% Satisfaction Guarantee
              </div>
              <div className="hidden md:block w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-primary mr-2" />
                Locally Owned & Operated
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-primary/10 rounded-[2rem] transform -rotate-3"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img 
                  src="https://images.pexels.com/photos/2982449/pexels-photo-2982449.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Torrez Lawn Care Team" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">About Our Company</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6 leading-tight">
                Dedicated to Excellence in Every Yard
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Torrez Lawn Care Services is a locally owned and operated landscaping company based in Hammond, Louisiana. We take pride in transforming ordinary yards into beautiful, well-maintained outdoor spaces.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                With years of experience, our team understands the unique climate and soil conditions of Louisiana, allowing us to provide tailored care that ensures your lawn and garden thrive.
              </p>
              <Link 
                to="/about" 
                className="inline-flex items-center font-semibold text-primary hover:text-primary-dark transition-colors text-lg group"
              >
                Read Our Story 
                <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How We Can Help (Process) */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">How We Can Help</h2>
            <p className="text-gray-600 text-lg">Our simple 4-step process ensures you get exactly what you need, with no surprises.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 relative group"
              >
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center text-xl font-bold text-gray-200 border border-gray-100 shadow-sm group-hover:text-primary transition-colors">
                  {index + 1}
                </div>
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 transform group-hover:-translate-y-2 transition-transform duration-300">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-zinc-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">What We Do</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-4">Our Premium Services</h3>
              <p className="text-gray-600 text-lg">Comprehensive lawn and landscaping solutions to keep your property looking its absolute best.</p>
            </div>
            <Link to="/services" className="hidden md:flex items-center text-primary font-semibold hover:text-primary-dark transition-colors group">
              View All Services <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-3xl overflow-hidden bg-zinc-50 hover:bg-white border border-transparent hover:border-gray-100 hover:shadow-2xl transition-all duration-500 flex flex-col"
              >
                <div className="h-56 overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 flex-1 flex flex-col relative z-20">
                  <h4 className="text-2xl font-bold text-zinc-900 mb-3">{service.title}</h4>
                  <p className="text-gray-600 mb-8 flex-1 leading-relaxed">{service.description}</p>
                  <Link to="/services" className="inline-flex items-center text-zinc-900 font-semibold group-hover:text-primary transition-colors mt-auto">
                    Learn more <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link to="/services" className="inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-colors">
              View All Services <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Teaser */}
      <section className="py-24 bg-zinc-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">Client Reviews</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">Don't Just Take Our Word For It</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "Torrez Lawn Care completely transformed our backyard. Their attention to detail is unmatched.", name: "Sarah M.", area: "Hammond, LA" },
              { text: "Reliable, professional, and they always leave the property looking immaculate. Highly recommend!", name: "James T.", area: "Ponchatoula, LA" },
              { text: "The landscaping design they created for our new home exceeded all expectations.", name: "Emily R.", area: "Madisonville, LA" }
            ].map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl"
              >
                <div className="flex text-primary mb-4">
                  {[...Array(5)].map((_, i) => <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                </div>
                <p className="text-gray-300 mb-6 italic">"{review.text}"</p>
                <div>
                  <p className="font-bold text-white">{review.name}</p>
                  <p className="text-sm text-gray-500">{review.area}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/testimonials" className="inline-flex items-center font-semibold text-primary hover:text-primary-light transition-colors group">
              Read More Reviews <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-24 bg-primary relative overflow-hidden">
        {/* Abstract pattern background */}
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
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">Ready for a Better Lawn?</h2>
          <p className="text-xl text-primary-light mb-10 font-light max-w-2xl mx-auto">Contact us today for a free estimate and let us transform your outdoor space into something extraordinary.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="tel:985-662-4350" 
              className="bg-zinc-950 hover:bg-zinc-800 text-white px-8 py-4 rounded-full font-bold text-lg transition-all inline-flex items-center justify-center shadow-xl hover:-translate-y-1"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call (985) 662-4350 Today
            </a>
            <Link 
              to="/request" 
              className="bg-white hover:bg-gray-50 text-zinc-900 px-8 py-4 rounded-full font-bold text-lg transition-all inline-flex items-center justify-center shadow-xl hover:-translate-y-1"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
