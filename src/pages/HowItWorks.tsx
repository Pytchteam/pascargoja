import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle, 
  Clock, 
  ShieldCheck, 
  MessageCircle, 
  FileText, 
  AlertCircle,
  Info,
  Ship,
  Truck,
  Globe,
  Package
} from 'lucide-react';
import { Section } from '../components/Section';
import { PasCaptain } from '../components/PasCaptain';

const HowItWorks = () => {
  const steps = [
    {
      title: 'Choose Your Path',
      description: 'Select the shipping segment that fits your needs: Barrel, Business, China, or Complex Cargo.',
      icon: <Package className="w-8 h-8 text-primary" />,
      details: 'Each path has its own set of requirements and processes. We guide you through the one that matters to you.'
    },
    {
      title: 'Get a Clear Quote',
      description: 'Provide your shipment details and receive an all-in quote with no hidden fees.',
      icon: <FileText className="w-8 h-8 text-primary" />,
      details: 'We factor in all predictable costs so you aren\'t surprised at the wharf. Transparency is our core promise.'
    },
    {
      title: 'Guided Documentation',
      description: 'We tell you exactly what documents you need before you even start.',
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      details: 'Our experts review your paperwork to ensure it meets Jamaica Customs requirements, avoiding costly delays.'
    },
    {
      title: 'Cargo Movement',
      description: 'Your cargo moves from the origin to Jamaica with proactive updates at every milestone.',
      icon: <Ship className="w-8 h-8 text-primary" />,
      details: 'You\'ll know when it leaves, when it docks, and when the customs process begins.'
    },
    {
      title: 'Frictionless Clearance',
      description: 'We handle the technical talk with customs so you don\'t have to.',
      icon: <Truck className="w-8 h-8 text-primary" />,
      details: 'Once cleared, your cargo is ready for collection or delivery to your door.'
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="bg-secondary text-white pt-40 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 skew-x-12 transform origin-top-right" />
        <div className="container mx-auto relative z-10 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary font-medium text-sm mb-8">
            <Clock size={16} />
            <span>The PAS Process</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight mb-8">
            Shipping Made <span className="text-primary">Understandable.</span>
          </h1>
          <p className="text-xl text-white/60 leading-relaxed mb-12">
            We've virtualized and simplified the shipping process so you always know what's happening. No more guessing games at the wharf.
          </p>
          <Link to="/quote" className="btn-primary inline-flex items-center gap-2 text-lg">
            Start Your Journey <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Steps Section */}
      <Section className="bg-white py-32">
        <div className="space-y-32">
          {steps.map((step, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col lg:flex-row items-center gap-20 ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="lg:w-1/2">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-20 h-20 rounded-3xl bg-primary/10 text-primary flex items-center justify-center font-display font-bold text-3xl shadow-sm">
                    {i + 1}
                  </div>
                  <div className="h-0.5 w-16 bg-primary/20" />
                  <span className="text-primary font-bold uppercase tracking-widest text-sm">Step {i + 1}</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-secondary">{step.title}</h2>
                <p className="text-xl text-secondary/70 leading-relaxed mb-10">
                  {step.description}
                </p>
                <div className="p-10 bg-orange-50 rounded-[40px] border border-primary/10 flex gap-8 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex-shrink-0 w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                    {React.cloneElement(step.icon as React.ReactElement, { className: 'w-10 h-10 text-primary' })}
                  </div>
                  <div>
                    <div className="text-primary font-bold uppercase tracking-widest text-xs mb-2">Expert Tip</div>
                    <p className="text-sm text-secondary/60 leading-relaxed italic">
                      "{step.details}"
                    </p>
                  </div>
                </div>
              </div>
              <div className="lg:w-1/2 relative">
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="aspect-video rounded-[60px] overflow-hidden shadow-2xl border-[12px] border-white"
                >
                  <img 
                    src={`https://picsum.photos/seed/step-${i}/800/600`} 
                    alt={step.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                {i === 2 && (
                  <div className="absolute -bottom-10 -right-10 z-20">
                    <PasCaptain size="lg" withBubble="This is the most important step! Good docs = fast shipping." />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Proactive Updates Section */}
      <Section className="bg-secondary text-white rounded-[80px] mx-6 mb-20 py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(255,107,0,0.15)_0%,transparent_70%)]" />
        
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-primary font-bold text-xs uppercase tracking-widest mb-6">
              <ShieldCheck size={14} />
              <span>Trust & Transparency</span>
            </div>
            <h2 className="text-5xl font-display font-bold mb-8">What "Proactive Updates" <br />Actually Means</h2>
            <p className="text-white/60 text-xl max-w-2xl mx-auto">
              We don't wait for you to call us. We update you at these critical moments so you can plan with confidence.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Booking Confirmed', desc: 'We\'ve received your request and started the prep.' },
              { title: 'Cargo Received', desc: 'Your items are safe in our Miami warehouse.' },
              { title: 'In Transit', desc: 'Your cargo has left the origin port.' },
              { title: 'Clearance Started', desc: 'We are talking to customs on your behalf.' }
            ].map((update, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -10 }}
                className="p-10 rounded-[40px] bg-white/5 border border-white/10 text-left hover:bg-white/10 transition-colors"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/20 text-primary flex items-center justify-center mb-8">
                  <CheckCircle size={28} />
                </div>
                <h4 className="text-xl font-bold mb-4 text-primary">{update.title}</h4>
                <p className="text-sm text-white/40 leading-relaxed">{update.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-display font-bold mb-8">Ready to experience the PAS difference?</h2>
          <p className="text-secondary/60 text-lg mb-12">
            Join thousands of Jamaicans who trust us for clarity and speed.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/quote" className="btn-primary px-10 py-4 rounded-2xl font-bold text-lg hover:bg-secondary hover:text-white transition-all shadow-xl">
              Get Your Quote Now
            </Link>
            <a href="https://wa.me/18765550123" className="btn-outline flex items-center justify-center gap-2 text-lg">
              <MessageCircle size={20} /> WhatsApp PAS
            </a>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default HowItWorks;
