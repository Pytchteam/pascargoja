import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Ship, 
  Menu, 
  X, 
  MessageCircle, 
  ArrowRight, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Twitter, 
  ChevronDown,
  Package,
  Briefcase,
  Globe,
  Truck,
  Star
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const services = [
  { 
    name: 'Send Love Home', 
    path: '/send-love-home', 
    icon: <Package className="w-8 h-8 text-orange-500" />, 
    desc: 'Barrels & Family Care' 
  },
  { 
    name: 'Business Shipping', 
    path: '/business-shipping', 
    icon: <Briefcase className="w-8 h-8 text-blue-500" />, 
    desc: 'Commercial & LCL' 
  },
  { 
    name: 'Ship from China', 
    path: '/ship-from-china', 
    icon: <Globe className="w-8 h-8 text-emerald-500" />, 
    desc: 'Supplier Coordination' 
  },
  { 
    name: 'Complex Cargo', 
    path: '/complex-cargo', 
    icon: <Truck className="w-8 h-8 text-purple-500" />, 
    desc: 'Oversized & Special' 
  },
];

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { name: 'How it Works', path: '/how-it-works' },
    { name: 'Knowledge Hub', path: '/knowledge-hub' },
    { name: 'Dictionary', path: '/shipping-dictionary' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Sticky Navbar */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
              <Ship className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-display font-bold tracking-tight text-secondary">
              PAS<span className="text-primary">CARGO JA</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link 
              to="/"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === '/' ? 'text-primary' : 'text-secondary/70'
              }`}
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                onMouseEnter={() => setIsServicesOpen(true)}
                className={`flex items-center gap-1 text-sm font-bold uppercase tracking-widest transition-colors hover:text-primary ${
                  services.some(s => location.pathname === s.path) ? 'text-primary' : 'text-secondary/70'
                }`}
              >
                Services <ChevronDown size={14} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95 }}
                    onMouseLeave={() => setIsServicesOpen(false)}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[640px] bg-white rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-black/5 p-8 grid grid-cols-2 gap-6"
                  >
                    {services.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        className="flex items-center gap-5 p-5 rounded-[32px] hover:bg-primary/5 transition-all duration-300 group border border-transparent hover:border-primary/10"
                      >
                        <div className="w-16 h-16 bg-white rounded-2xl shadow-md border border-black/5 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                          {React.cloneElement(service.icon as React.ReactElement, { className: 'w-10 h-10' })}
                        </div>
                        <div>
                          <div className="font-display font-bold text-lg text-secondary group-hover:text-primary transition-colors">{service.name}</div>
                          <div className="text-xs text-secondary/40 font-medium uppercase tracking-wider">{service.desc}</div>
                        </div>
                      </Link>
                    ))}
                    <div className="col-span-2 mt-4 pt-6 border-t border-black/5 flex justify-between items-center">
                      <p className="text-xs text-secondary/40 font-medium italic">Need help choosing? <Link to="/contact" className="text-primary font-bold not-italic hover:underline">Ask PasCaptain</Link></p>
                      <Link to="/quote" className="text-xs font-bold text-primary flex items-center gap-1 hover:gap-2 transition-all">
                        Get a Quick Quote <ArrowRight size={14} />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === link.path ? 'text-primary' : 'text-secondary/70'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/quote" className="btn-primary py-2 px-5 text-sm">
              Start Shipping
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden p-2 text-secondary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 lg:hidden overflow-y-auto"
          >
            <nav className="flex flex-col gap-6 pb-12">
              <Link to="/" className="text-2xl font-display font-bold text-secondary">Home</Link>
              
              <div className="space-y-4">
                <div className="text-xs font-bold uppercase tracking-widest text-secondary/40">Our Services</div>
                <div className="grid grid-cols-1 gap-4">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="flex items-center gap-4 p-4 rounded-2xl bg-black/5"
                    >
                      <div className="p-2 bg-white rounded-lg shadow-sm">
                        {service.icon}
                      </div>
                      <div className="font-bold text-secondary">{service.name}</div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="h-px bg-black/5 my-2" />

              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  className="text-2xl font-display font-bold text-secondary"
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/quote" className="btn-primary text-center py-4 text-lg">
                Start Shipping
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-secondary text-white pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Ship className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-display font-bold tracking-tight">
                  PAS<span className="text-primary">CARGO JA</span>
                </span>
              </Link>
              <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                Jamaica's shipping expert. We make logistics understandable, predictable, and easy through education and proactive communication.
              </p>
              <div className="flex gap-4">
                {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-display font-bold mb-6">Shipping Paths</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li><Link to="/send-love-home" className="hover:text-primary transition-colors">Send Love Home (Barrels)</Link></li>
                <li><Link to="/business-shipping" className="hover:text-primary transition-colors">Ship Smart for Business</Link></li>
                <li><Link to="/ship-from-china" className="hover:text-primary transition-colors">Ship Smart from China</Link></li>
                <li><Link to="/complex-cargo" className="hover:text-primary transition-colors">Complex Cargo Solutions</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold mb-6">Resources</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li><Link to="/knowledge-hub" className="hover:text-primary transition-colors">Knowledge Hub</Link></li>
                <li><Link to="/shipping-dictionary" className="hover:text-primary transition-colors">Shipping Dictionary</Link></li>
                <li><Link to="/faq" className="hover:text-primary transition-colors">Frequently Asked Questions</Link></li>
                <li><Link to="/track-or-update-process" className="hover:text-primary transition-colors">Track Your Process</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold mb-6">Contact Us</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li>Kingston, Jamaica</li>
                <li>+1 (876) 555-0123</li>
                <li>hello@pascargoja.com</li>
                <li className="pt-4">
                  <Link to="/quote" className="btn-primary inline-flex items-center gap-2 py-2 px-4 text-xs">
                    Get a Quote <ArrowRight size={14} />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-white/40">
            <p>© 2026 PAS Cargo JA. All rights reserved.</p>
            <div className="flex gap-8">
              <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a 
        href="https://wa.me/18765550123" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-transform flex items-center gap-2 group"
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-medium whitespace-nowrap">
          WhatsApp PAS
        </span>
        <MessageCircle fill="white" size={24} />
      </a>
    </div>
  );
};
