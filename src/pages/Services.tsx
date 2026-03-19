import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { MapPin, Check, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: 'lawn-care',
      title: 'Lawn Care',
      description: 'Keep your property looking pristine with our comprehensive lawn care programs. We offer weekly and bi-weekly schedules tailored to your lawns specific needs.',
      benefits: ['Consistent, professional mowing', 'Precision edging along walkways and driveways', 'Thorough debris blowing and cleanup', 'Healthier, thicker grass over time'],
      image: 'https://sunlightwaterandus.com/wp-content/uploads/2023/04/What-Is-the-Best-Time-To-Seed-Lawn-in-NJ-500x383.png'
    },
    {
      id: 'landscaping',
      title: 'Landscaping',
      description: 'Transform your outdoor space with our professional landscaping design and installation. We create beautiful, functional environments that increase your property value.',
      benefits: ['Custom landscape design', 'Plant, shrub, and tree installation', 'Mulch and pine straw spreading', 'Seasonal color enhancements'],
      image: 'https://mikesbackyardnursery.com/wp-content/uploads/2014/03/rsz_dsc_0034.jpg'
    },
    {
      id: 'pressure-washing',
      title: 'Pressure Washing',
      description: 'Restore the beauty of your driveways, walkways, and home exterior with our high-pressure cleaning services. We remove years of dirt, grime, and mildew.',
      benefits: ['Instantly boosts curb appeal', 'Prevents slip hazards from algae and moss', 'Protects surfaces from premature decay', 'Safe and effective cleaning methods'],
      image: 'https://www.hotsyab.com/wp-content/uploads/2019/05/Hotsy_Pressure_Washer_PSI_vs_GPM.jpg'
    },
    {
      id: 'property-builds',
      title: 'Property Builds',
      description: 'Enhance your living space with custom outdoor structures and property builds. From raised garden beds to hardscaping elements, we build to last.',
      benefits: ['Customized to fit your space', 'High-quality materials and craftsmanship', 'Increases usable outdoor living area', 'Adds significant value to your home'],
      image: 'https://assets.savills.com/properties/GBCBRSCKS260004/CKS260004_01_l_lis.jpg'
    },
    {
      id: 'maintenance',
      title: 'Maintenance',
      description: 'Comprehensive property maintenance to ensure everything functions perfectly. We handle the ongoing upkeep so you can simply enjoy your outdoor space.',
      benefits: ['Regular inspections and upkeep', 'Preventative care for plants and structures', 'Prompt attention to issues', 'Peace of mind year-round'],
      image: 'https://img.freepik.com/free-photo/man-installs-heating-system-house-checks-pipes-with-wrench_169016-55822.jpg?semt=ais_hybrid&w=740&q=80'
    }
  ];

  const serviceAreas = [
    'Hammond',
    'Ponchatoula',
    'Madisonville',
    'Covington',
    'Mandeville'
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
              What We Do
            </span>
            <span className="w-8 h-[2px] bg-primary"></span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight"
          >
            Our Premium Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Professional, reliable, and detail-oriented lawn care solutions tailored to elevate your property's curb appeal.
          </motion.p>
        </div>
      </div>

      {/* Services List */}
      <section className="py-0">
        <div className="flex flex-col">
          {services.map((service, index) => (
            <div key={service.id} className={`py-24 ${index % 2 === 1 ? 'bg-zinc-50' : 'bg-white'}`}>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 items-center`}>
                  <motion.div 
                    initial={{ opacity: 0, x: index % 2 === 1 ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="w-full lg:w-1/2"
                  >
                    <div className="relative h-[450px] rounded-[2rem] overflow-hidden shadow-2xl group">
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                      <img 
                        src={service.image} 
                        alt={service.title} 
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    initial={{ opacity: 0, x: index % 2 === 1 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="w-full lg:w-1/2"
                  >
                    <div className="flex items-center space-x-4 mb-6">
                      <span className="text-6xl font-extrabold text-gray-200/50">0{index + 1}</span>
                      <h2 className="text-4xl font-bold text-zinc-900">{service.title}</h2>
                    </div>
                    <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mb-8 hover:shadow-md transition-shadow">
                      <h3 className="text-sm font-bold text-primary tracking-widest uppercase mb-6">Key Benefits</h3>
                      <ul className="space-y-4">
                        {service.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start">
                            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mr-4 mt-0.5">
                              <Check className="w-4 h-4 text-primary" />
                            </div>
                            <span className="text-gray-700 font-medium">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <Link 
                      to="/request" 
                      className="inline-flex items-center bg-zinc-950 hover:bg-zinc-800 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 group"
                    >
                      Request this Service
                      <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="pattern-grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M0 40L40 0H20L0 20M40 40V20L20 40" fill="none" stroke="currentColor" strokeWidth="2" />
              </pattern>
            </defs>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-grid)" />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <MapPin className="w-16 h-16 mx-auto mb-8 text-white drop-shadow-md" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">Our Service Areas</h2>
          <p className="text-xl text-primary-light mb-12 max-w-2xl mx-auto font-light">
            We proudly serve a 45-mile radius around Hammond, LA, bringing top-quality lawn care to your neighborhood.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {serviceAreas.map((area, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-black/20 backdrop-blur-md border border-white/20 px-8 py-4 rounded-full text-lg font-medium text-white shadow-lg"
              >
                {area}, LA
              </motion.div>
            ))}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: serviceAreas.length * 0.1 }}
              className="bg-white text-primary px-8 py-4 rounded-full text-lg font-bold shadow-xl"
            >
              + 45-Mile Radius
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
