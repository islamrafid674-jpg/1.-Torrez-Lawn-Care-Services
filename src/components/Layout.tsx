import { useState, useEffect, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Facebook, Instagram, MapPin, ChevronRight } from 'lucide-react';

export default function Layout({ children }: { children: ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <div className="bg-zinc-950 text-gray-300 text-xs tracking-wide py-2.5 hidden md:block border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-8">
            <a href="tel:985-662-4350" className="flex items-center hover:text-primary transition-colors">
              <Phone className="w-3.5 h-3.5 mr-2 text-primary" />
              (985) 662-4350
            </a>
            <a href="mailto:torrezlawncareservices@gmail.com" className="flex items-center hover:text-primary transition-colors">
              <Mail className="w-3.5 h-3.5 mr-2 text-primary" />
              torrezlawncareservices@gmail.com
            </a>
          </div>
          <div className="flex items-center space-x-6">
            <span className="flex items-center">
              <MapPin className="w-3.5 h-3.5 mr-2 text-primary" />
              Hammond, LA & Surrounding Areas
            </span>
            <div className="flex items-center space-x-4 border-l border-white/20 pl-6">
              <a href="https://web.facebook.com/lawnservicestorrez/?ref=PRODASH_UPSELL_xav_ig_profile_page_web#" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://www.instagram.com/torrezlawnservices_91" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-zinc-950/95 backdrop-blur-md shadow-lg border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img 
                src="https://i.imgur.com/x5jBMMf.png" 
                alt="Torrez Lawn Care Services" 
                className="h-16 md:h-20 w-auto object-contain transition-all duration-300" 
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors ${
                    location.pathname === link.path ? 'text-primary' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/request"
                className={`px-7 py-2.5 rounded-full font-semibold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 ${
                  isScrolled
                    ? 'bg-primary hover:bg-primary-dark text-white'
                    : 'bg-white text-zinc-950 hover:bg-gray-100'
                }`}
              >
                Request Service
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="focus:outline-none transition-colors text-white hover:text-gray-200"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-zinc-950 border-t border-white/10 shadow-lg absolute w-full">
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`block px-3 py-3 rounded-md text-base font-medium ${
                    location.pathname === link.path
                      ? 'bg-white/10 text-primary'
                      : 'text-white/80 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/request"
                className="block w-full text-center mt-4 bg-primary text-white px-4 py-3 rounded-md font-medium"
              >
                Request Service
              </Link>
              <div className="mt-6 pt-6 border-t border-white/10 flex flex-col space-y-4 px-3">
                <a href="tel:985-662-4350" className="flex items-center text-gray-300 hover:text-white">
                  <Phone className="w-5 h-5 mr-3 text-primary" />
                  (985) 662-4350
                </a>
                <a href="mailto:torrezlawncareservices@gmail.com" className="flex items-center text-gray-300 hover:text-white">
                  <Mail className="w-5 h-5 mr-3 text-primary" />
                  torrezlawncareservices@gmail.com
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow -mt-24">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-zinc-950 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="flex flex-col mb-8">
                <img src="https://i.imgur.com/x5jBMMf.png" alt="Torrez Lawn Care Services" className="h-24 w-auto object-contain object-left opacity-90" />
              </div>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Professional lawn maintenance, landscaping, and property care in Hammond, LA & surrounding areas. Reliable service you can trust.
              </p>
              <div className="flex space-x-4">
                <a href="https://web.facebook.com/lawnservicestorrez/?ref=PRODASH_UPSELL_xav_ig_profile_page_web#" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://www.instagram.com/torrezlawnservices_91" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-gray-400 hover:text-primary transition-colors flex items-center">
                      <ChevronRight className="w-4 h-4 mr-2" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6">Our Services</h3>
              <ul className="space-y-3">
                {['Lawn Care', 'Landscaping', 'Pressure Washing', 'Property Builds', 'Maintenance'].map((service) => (
                  <li key={service}>
                    <Link to="/services" className="text-gray-400 hover:text-primary transition-colors flex items-center">
                      <ChevronRight className="w-4 h-4 mr-2" />
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 mr-3 text-primary shrink-0 mt-1" />
                  <span className="text-gray-400">Hammond, LA<br />Serving a 45-mile radius</span>
                </li>
                <li className="flex items-center">
                  <Phone className="w-5 h-5 mr-3 text-primary shrink-0" />
                  <a href="tel:985-662-4350" className="text-gray-400 hover:text-white transition-colors">(985) 662-4350</a>
                </li>
                <li className="flex items-center">
                  <Mail className="w-5 h-5 mr-3 text-primary shrink-0" />
                  <a href="mailto:torrezlawncareservices@gmail.com" className="text-gray-400 hover:text-white transition-colors break-all">torrezlawncareservices@gmail.com</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} Torrez Lawn Care Services. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-500">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Call Button (Mobile) */}
      <div className="md:hidden fixed bottom-0 left-0 w-full z-40 flex">
        <a 
          href="tel:985-662-4350" 
          className="flex-1 bg-black text-white py-4 flex justify-center items-center font-medium border-r border-gray-800"
        >
          <Phone className="w-5 h-5 mr-2" />
          Call Now
        </a>
        <Link 
          to="/request" 
          className="flex-1 bg-primary text-white py-4 flex justify-center items-center font-medium"
        >
          Request Service
        </Link>
      </div>
      {/* Spacer for mobile sticky button */}
      <div className="h-[56px] md:hidden"></div>
    </div>
  );
}
