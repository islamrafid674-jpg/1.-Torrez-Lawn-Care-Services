import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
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
              Our Story
            </span>
            <span className="w-8 h-[2px] bg-primary"></span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight"
          >
            About Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Dedicated to providing top-tier lawn care and landscaping services in Hammond, Louisiana.
          </motion.p>
        </div>
      </div>

      {/* Who We Are */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-primary/10 rounded-[2rem] transform -rotate-3"></div>
              <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://instagram.fdac2-2.fna.fbcdn.net/v/t39.30808-6/484508012_1215724673886907_4083255862637308941_n.jpg?stp=c0.0.1440.1079a_cp6_dst-jpg_e35_s1080x1080_tt6&_nc_cat=101&ig_cache_key=MzA4NzY2ODIxMDc0NTE2OTA4Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTA4MC5zZHIuQzMifQ%3D%3D&_nc_ohc=E2kGhnfHYeMQ7kNvwEjDjEN&_nc_oc=Adl0RjgmDXvgyVPs6gTdfWX-JK7Tp9xhVNrEfF0ru8Oi75PhUxLm4-yRdyrzPbnbfdg&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=-4_eNL-9aEW4QWl_Ff-v5Q&_nc_ss=8&oh=00_AfytcLYIngwVvfX7tPvpc_FlJwnCl3t6b_BBQw0AH4qUCw&oe=69BD15DC" 
                  alt="Lawn care professional at work" 
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">Who We Are</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-8 leading-tight">
                Rooted in Quality, <br />Growing with Trust
              </h3>
              <div className="prose prose-lg text-gray-600">
                <p className="mb-6 leading-relaxed">
                  Torrez Lawn Care Services is a locally owned and operated landscaping company based in Hammond, Louisiana. We take pride in transforming ordinary yards into beautiful, well-maintained outdoor spaces that our clients can enjoy year-round.
                </p>
                <p className="mb-6 leading-relaxed">
                  With years of experience in the industry, our team of dedicated professionals understands the unique climate and soil conditions of Louisiana. This local expertise allows us to provide tailored care that ensures your lawn and garden thrive.
                </p>
                <p className="leading-relaxed">
                  Whether you need routine maintenance, a complete landscape overhaul, or seasonal cleanups, we approach every job with the same level of commitment, attention to detail, and respect for your property.
                </p>
              </div>
              
              <div className="mt-10 pt-10 border-t border-gray-100 flex items-center space-x-6">
                <div className="flex -space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-gray-500 font-bold text-sm">5+</div>
                  <div className="w-12 h-12 rounded-full bg-primary border-2 border-white flex items-center justify-center text-white font-bold text-xs text-center leading-tight">Yrs<br/>Exp</div>
                </div>
                <div>
                  <p className="font-bold text-zinc-900">Trusted Local Experts</p>
                  <p className="text-sm text-gray-500">Serving Hammond & Beyond</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Torrez Lawn Care */}
      <section className="py-24 bg-zinc-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">The Torrez Difference</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6">Why Choose Us?</h3>
            <p className="text-gray-600 text-lg">We don't just cut grass; we cultivate lasting relationships with our clients through exceptional service and unwavering reliability.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: 'Reliability You Can Count On',
                desc: 'We show up on time, every time. When you schedule a service with us, you can rest assured that your property is in good hands.'
              },
              {
                title: 'Attention to Detail',
                desc: 'We treat your lawn as if it were our own. From perfectly straight mower lines to meticulously edged walkways, we sweat the small stuff.'
              },
              {
                title: 'Transparent Pricing',
                desc: 'No hidden fees or surprise charges. We provide clear, written estimates before any work begins.'
              },
              {
                title: 'Local Expertise',
                desc: 'As a Hammond-based business, we know exactly what local lawns need to survive and thrive in the Louisiana climate.'
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex items-start group"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mr-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <CheckCircle2 className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-zinc-900 mb-3">{item.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
