import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Package, 
  Briefcase, 
  Globe, 
  Truck, 
  CheckCircle, 
  Clock, 
  ShieldCheck, 
  MessageCircle, 
  BookOpen, 
  Users,
  Ship,
  Star,
  Quote as QuoteIcon,
  Zap,
  Anchor,
  Compass,
  Map
} from 'lucide-react';
import { Section } from '../components/Section';
import { PasCaptain } from '../components/PasCaptain';
import { ShipmentReadinessQuiz } from '../components/ShipmentReadinessQuiz';

const Home = () => {
  const segments = [
    {
      title: 'Send Love Home',
      description: 'Family & barrel shipping made simple. We guide you through every document.',
      icon: <Package className="w-10 h-10 text-orange-500" />,
      path: '/send-love-home',
      color: 'bg-orange-50',
      accent: 'border-orange-200'
    },
    {
      title: 'Ship Smart for Business',
      description: 'Reliable logistics for Jamaican businesses. Predictable timelines and clear fees.',
      icon: <Briefcase className="w-10 h-10 text-blue-500" />,
      path: '/business-shipping',
      color: 'bg-blue-50',
      accent: 'border-blue-200'
    },
    {
      title: 'Ship Smart from China',
      description: 'Import from China with expert guidance. We coordinate with your suppliers.',
      icon: <Globe className="w-10 h-10 text-emerald-500" />,
      path: '/ship-from-china',
      color: 'bg-emerald-50',
      accent: 'border-emerald-200'
    },
    {
      title: 'Complex Cargo',
      description: 'Oversized or special handling? We simplify the most difficult shipments.',
      icon: <Truck className="w-10 h-10 text-purple-500" />,
      path: '/complex-cargo',
      color: 'bg-purple-50',
      accent: 'border-purple-200'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Get a Clear Quote',
      description: 'Tell us what you are shipping. We provide an all-in quote with no hidden surprises.'
    },
    {
      number: '02',
      title: 'Guided Prep',
      description: 'We tell you exactly what documents you need before you even start.'
    },
    {
      number: '03',
      title: 'Proactive Updates',
      description: 'You get notified at every milestone. No more guessing where your cargo is.'
    },
    {
      number: '04',
      title: 'Easy Collection',
      description: 'Collect from our secure facility or have it delivered to your door.'
    }
  ];

  const testimonials = [
    {
      name: "Beverly Thompson",
      location: "Kingston, Jamaica",
      text: "PAS Cargo JA made sending my barrel so easy. I knew exactly where it was every step of the way. No more guessing!",
      rating: 5
    },
    {
      name: "Mark Sterling",
      location: "Montego Bay, Jamaica",
      text: "As a business owner, I need reliability. PAS delivers that with their proactive updates. Best shipping partner I've had.",
      rating: 5
    },
    {
      name: "Sandra Williams",
      location: "Ocho Rios, Jamaica",
      text: "The Knowledge Hub is a lifesaver. I finally understand the customs process thanks to PAS Cargo JA's clear guides.",
      rating: 5
    }
  ];

  const trustPhrases = [
    "No Hidden Fees",
    "Proactive Communication",
    "Jamaica's Shipping Expert",
    "Frictionless Logistics",
    "Guided Documentation",
    "Real-Time Updates",
    "Trusted by Thousands",
    "Shipping Simplified"
  ];

  return (
    <div className="overflow-hidden pt-24">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center pt-10 pb-24 px-6">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-primary/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest mb-8">
              <ShieldCheck size={16} />
              <span>Jamaica's Most Trusted Shipping Expert</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-bold leading-[1.1] text-secondary mb-8">
              Affordable Shipping to Jamaica, <br />
              <span className="text-primary italic">Made Crystal Clear.</span>
            </h1>
            <p className="text-xl text-secondary/70 leading-relaxed mb-10 max-w-xl">
              Affordable shipping doesn't have to be confusing. We make it understandable, predictable, and easy through education and proactive communication.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <motion.div
                animate={{ 
                  scale: [1, 1.02, 1],
                  boxShadow: [
                    "0 0 0px rgba(255,107,0,0)",
                    "0 0 20px rgba(255,107,0,0.4)",
                    "0 0 0px rgba(255,107,0,0)"
                  ]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative group"
              >
                <Link to="/quote" className="btn-primary flex items-center justify-center gap-3 text-xl px-12 py-6 rounded-[32px] relative z-10 overflow-hidden">
                  <span className="relative z-10">Start Shipping</span>
                  <ArrowRight size={24} className="relative z-10 group-hover:translate-x-2 transition-transform" />
                  <motion.div 
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                  />
                </Link>
              </motion.div>
              <a href="https://wa.me/18765550123" className="btn-outline flex items-center justify-center gap-3 text-xl px-12 py-6 rounded-[32px] border-2">
                <MessageCircle size={24} /> WhatsApp PAS
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-[12px] border-white">
              <img 
                src="https://picsum.photos/seed/shipping-expert/800/600" 
                alt="Reliable Shipping to Jamaica" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent" />
            </div>
            <div className="absolute -bottom-10 -left-10 z-20">
              <PasCaptain size="lg" withBubble="Hey! I'm PasCaptain. Let me guide you through your next shipment." />
            </div>
            
            {/* Floating Stats */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 z-20 bg-white p-6 rounded-3xl shadow-xl border border-black/5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <Star fill="currentColor" size={20} />
                </div>
                <div>
                  <div className="text-lg font-bold text-secondary">4.9/5</div>
                  <div className="text-xs text-secondary/40">Customer Rating</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Running Headline (Marquee) */}
      <div className="bg-primary py-6 overflow-hidden flex whitespace-nowrap border-y border-white/10">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 items-center"
        >
          {[...trustPhrases, ...trustPhrases].map((phrase, i) => (
            <div key={i} className="flex items-center gap-4 text-white font-display font-bold text-xl uppercase tracking-wider">
              <Anchor size={20} className="text-secondary" />
              <span>{phrase}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Trust Bar */}
      <div className="bg-white py-20 px-6 border-b border-black/5 relative overflow-hidden">
        <div className="container mx-auto flex flex-wrap justify-center gap-8 lg:gap-12">
          {[
            { icon: <Clock size={20} />, text: 'Proactive Updates' },
            { icon: <CheckCircle size={20} />, text: 'Clear Process' },
            { icon: <Users size={20} />, text: 'Guided by Experts' },
            { icon: <Ship size={20} />, text: 'Multiple Ways' }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05, rotate: [0, -1, 1, 0] }}
              className="flex items-center gap-4 px-8 py-4 bg-primary/5 rounded-full border border-primary/10 shadow-sm hover:shadow-md transition-all group cursor-default"
            >
              <div className="text-primary group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <span className="uppercase tracking-[0.2em] text-xs font-black text-primary">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Segment Router */}
      <Section className="bg-white py-32">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest mb-6">
            <Compass size={14} />
            <span>Shipping Paths</span>
          </div>
          <h2 className="text-5xl font-display font-bold mb-6">How are you shipping today?</h2>
          <p className="text-secondary/60 max-w-2xl mx-auto text-lg">
            Choose your path and let us guide you through the process step-by-step.
          </p>
        </div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="initial"
          whileHover="hovered"
        >
          {segments.map((segment, i) => (
            <motion.div
              key={i}
              layout
              variants={{
                initial: { scale: 1, opacity: 1 },
                hovered: { scale: 0.95, opacity: 0.7 }
              }}
              whileHover={{ 
                scale: 1.1, 
                opacity: 1,
                y: -30,
                zIndex: 20,
                transition: { type: "spring", stiffness: 400, damping: 15 }
              }}
              className="h-full"
            >
              <Link 
                to={segment.path}
                className={`group p-10 rounded-[40px] border-2 ${segment.accent} ${segment.color} hover:shadow-[0_40px_80px_rgba(0,0,0,0.15)] transition-all duration-500 flex flex-col h-full relative overflow-hidden`}
              >
                <div className="absolute -right-4 -top-4 w-32 h-32 bg-white/50 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                
                <div className={`w-24 h-24 rounded-3xl bg-white shadow-md flex items-center justify-center mb-10 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 relative z-10`}>
                  {segment.icon}
                </div>
                <h3 className="text-3xl font-display font-bold mb-4 relative z-10 group-hover:text-primary transition-colors">{segment.title}</h3>
                <p className="text-secondary/60 text-base leading-relaxed mb-10 flex-grow relative z-10">
                  {segment.description}
                </p>
                <div className="flex items-center gap-3 text-primary font-black text-sm uppercase tracking-widest relative z-10">
                  Explore Path <ArrowRight size={20} className="group-hover:translate-x-3 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Bottom Running Headline */}
      <div className="bg-secondary py-10 overflow-hidden flex whitespace-nowrap border-y border-white/5">
        <motion.div 
          animate={{ x: [-1000, 0] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex gap-16 items-center"
        >
          {[...trustPhrases, ...trustPhrases].map((phrase, i) => (
            <div key={i} className="flex items-center gap-6 text-white/20 font-display font-bold text-4xl uppercase tracking-tighter">
              <Zap size={32} className="text-primary/30" />
              <span>{phrase}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Shipment Readiness Quiz Section */}
      <Section className="bg-orange-50 py-32 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_10%_20%,#FF6B00_0%,transparent_40%)] opacity-5" />
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest mb-8">
              <Zap size={14} />
              <span>Guided Preparation</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-display font-bold text-secondary leading-[1.1] mb-8">
              Are you <span className="text-primary italic">Ready</span> to Ship?
            </h2>
            <p className="text-xl text-secondary/60 leading-relaxed mb-12">
              Don't let missing documents or expired IDs slow you down. Take our 30-second readiness quiz and get a personalized checklist for your next shipment.
            </p>
            <div className="space-y-6">
              {[
                'Avoid unexpected storage fees',
                'Ensure smooth customs clearance',
                'Get a personalized readiness checklist'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-lg font-medium text-secondary">
                  <div className="w-8 h-8 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <CheckCircle size={18} />
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div>
            <ShipmentReadinessQuiz />
          </div>
        </div>
      </Section>

      {/* How PAS Works */}
      <Section className="bg-secondary text-white overflow-hidden relative py-32">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 skew-x-12 transform origin-top-right" />
        
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-primary font-bold text-xs uppercase tracking-widest mb-8">
              <Map size={14} />
              <span>The PAS Way</span>
            </div>
            <h2 className="text-5xl font-display font-bold mb-8">Predictable & <span className="text-primary italic">Simple</span></h2>
            <p className="text-white/60 text-lg mb-12 leading-relaxed">
              We've virtualized and simplified the shipping process so you always know what's happening. No more guessing games at the wharf.
            </p>
            <div className="space-y-10">
              {steps.map((step, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex gap-8 group"
                >
                  <div className="text-6xl font-display font-bold text-primary/10 group-hover:text-primary group-hover:scale-110 transition-all duration-500">{step.number}</div>
                  <div>
                    <h4 className="text-2xl font-display font-bold mb-3 group-hover:text-primary transition-colors">{step.title}</h4>
                    <p className="text-white/40 text-sm leading-relaxed max-w-md">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative">
            <motion.div 
              initial={{ rotate: -2 }}
              whileHover={{ rotate: 0 }}
              className="bg-white/5 backdrop-blur-xl p-10 rounded-[60px] border border-white/10 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-10">
                <h4 className="font-bold text-xl">Live Process Tracker</h4>
                <div className="px-4 py-1.5 bg-primary/20 text-primary rounded-full text-xs font-bold uppercase tracking-widest">Active Shipment</div>
              </div>
              <div className="space-y-10">
                {[
                  { label: 'Booking Confirmed', status: 'completed' },
                  { label: 'Cargo Received in Miami', status: 'completed' },
                  { label: 'In Transit to Kingston', status: 'active' },
                  { label: 'Customs Clearance', status: 'pending' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-6">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                      item.status === 'completed' ? 'bg-primary' : 
                      item.status === 'active' ? 'bg-primary animate-pulse' : 'bg-white/10'
                    }`}>
                      {item.status === 'completed' && <CheckCircle size={18} className="text-white" />}
                    </div>
                    <span className={`text-lg font-medium ${item.status === 'pending' ? 'text-white/30' : 'text-white'}`}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-12 p-8 bg-primary rounded-[32px] shadow-xl">
                <p className="text-sm font-bold mb-2 flex items-center gap-2">
                  <MessageCircle size={16} /> PasCaptain Update:
                </p>
                <p className="text-sm opacity-90 leading-relaxed italic">"Your cargo is currently on the vessel 'Caribbean Star'. Expected arrival in Kingston is Friday morning!"</p>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Testimonials Section */}
      <Section className="bg-white py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-secondary mb-6">Trusted by <span className="text-primary italic">Thousands</span></h2>
            <p className="text-xl text-secondary/60 max-w-2xl mx-auto">Real stories from real people who trust PAS Cargo JA with their most important shipments.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-orange-50 p-10 rounded-[40px] border border-black/5 flex flex-col hover:shadow-xl transition-shadow"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-primary text-primary" />
                  ))}
                </div>
                <QuoteIcon className="text-primary/20 w-12 h-12 mb-6" />
                <p className="text-xl text-secondary/80 italic leading-relaxed mb-8 flex-grow">"{t.text}"</p>
                <div>
                  <div className="text-secondary font-bold text-lg">{t.name}</div>
                  <div className="text-secondary/40 text-sm">{t.location}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Knowledge Hub Preview */}
      <Section className="bg-white py-32">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div>
            <h2 className="text-5xl font-display font-bold mb-4">The Teaching Brand</h2>
            <p className="text-secondary/60 max-w-xl text-lg">
              We believe an educated customer is a happy customer. Explore our guides to master Jamaican shipping.
            </p>
          </div>
          <Link to="/knowledge-hub" className="btn-outline flex items-center gap-2 px-8 py-4">
            View All Guides <BookOpen size={18} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'How to Ship a Barrel to Jamaica Without Confusion',
              category: 'Barrel Shipping',
              image: 'https://picsum.photos/seed/barrel/600/400'
            },
            {
              title: 'What Documents Do I Need Before Shipping?',
              category: 'Documentation',
              image: 'https://picsum.photos/seed/docs/600/400'
            },
            {
              title: 'Shipping from China: What First-Time Importers Must Know',
              category: 'China Importing',
              image: 'https://picsum.photos/seed/china/600/400'
            }
          ].map((post, i) => (
            <Link key={i} to="/knowledge-hub" className="group rounded-[40px] overflow-hidden border border-black/5 hover:shadow-2xl transition-all">
              <div className="aspect-video overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              </div>
              <div className="p-10">
                <div className="text-primary text-xs font-bold uppercase tracking-widest mb-4">{post.category}</div>
                <h4 className="text-2xl font-bold mb-8 group-hover:text-primary transition-colors leading-tight">{post.title}</h4>
                <div className="flex items-center gap-2 text-sm font-bold text-primary">
                  Read Guide <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-primary text-white text-center rounded-[80px] mx-6 mb-20 py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_0%,transparent_70%)]" />
        
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="text-5xl lg:text-6xl font-display font-bold mb-8">Ready for a frictionless shipping experience?</h2>
          <p className="text-white/80 text-xl mb-12">
            Join thousands of Jamaicans who trust PAS Cargo JA for clarity, speed, and proactive updates.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/quote" className="bg-white text-primary px-12 py-6 rounded-3xl font-bold text-xl hover:bg-secondary hover:text-white transition-all shadow-2xl">
              Get Your Quote Now
            </Link>
            <a href="https://wa.me/18765550123" className="bg-secondary text-white px-12 py-6 rounded-3xl font-bold text-xl hover:bg-black transition-all shadow-2xl flex items-center justify-center gap-3">
              <MessageCircle size={24} /> WhatsApp PAS
            </a>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Home;
