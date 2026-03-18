import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Globe, 
  CheckCircle, 
  Clock, 
  ShieldCheck, 
  MessageCircle, 
  FileText, 
  AlertCircle,
  Info,
  Truck,
  Ship
} from 'lucide-react';
import { Section } from '../components/Section';
import { PasCaptain } from '../components/PasCaptain';

const ShipFromChina = () => {
  const steps = [
    {
      title: 'Supplier Coordination',
      description: 'We talk to your Chinese suppliers directly to confirm dimensions and paperwork.'
    },
    {
      title: 'Consolidation',
      description: 'If you have multiple orders, we can group them to save you money.'
    },
    {
      title: 'In Transit',
      description: 'Sea freight from China typically takes 35-45 days. We update you at every milestone.'
    },
    {
      title: 'Customs Clearance',
      description: 'We handle the technical talk with Jamaica Customs so you don\'t have to.'
    }
  ];

  const docs = [
    'Commercial Invoice (Detailed)',
    'Tax Registration Number (TRN)',
    'Import License (for restricted items)',
    'Packing List (Detailed)'
  ];

  const risks = [
    'Inaccurate dimensions from suppliers.',
    'Missing or incorrect paperwork.',
    'Restricted items that require special licenses.',
    'Vague descriptions on packing lists.'
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="bg-emerald-50 pt-32 pb-24 px-6">
        <div className="container mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-8">
              <Globe size={16} />
              <span>Ship Smart from China</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-display font-bold leading-[1.1] text-secondary mb-8">
              Import from China, <br />
              <span className="text-primary text-opacity-90">With Expert Guidance.</span>
            </h1>
            <p className="text-xl text-secondary/70 leading-relaxed mb-10 max-w-xl">
              Importing from China is a massive opportunity, but the logistics can be tricky. We act as your bridge between Chinese suppliers and Jamaican delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/quote" className="btn-primary flex items-center justify-center gap-2 text-lg">
                Start Shipping <ArrowRight size={20} />
              </Link>
              <a href="https://wa.me/18765550123" className="btn-outline flex items-center justify-center gap-2 text-lg">
                <MessageCircle size={20} /> WhatsApp PAS
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://picsum.photos/seed/china-shipping/800/600" 
                alt="Shipping from China to Jamaica" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 z-20">
              <PasCaptain size="lg" withBubble="China importing is about coordination. Let's make sure your supply chain is crystal clear." />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <Section className="bg-white">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-display font-bold mb-6">The Simple 4-Step Process</h2>
          <p className="text-secondary/60 max-w-2xl mx-auto text-lg">
            We've refined the China shipping journey to be as frictionless as possible.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="p-8 rounded-3xl border border-black/5 bg-white hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 font-display font-bold text-xl">
                {i + 1}
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-secondary/60 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Docs & Risks */}
      <Section className="bg-secondary text-white rounded-[60px] mx-6 mb-20">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <div className="flex items-center gap-3 text-primary font-bold mb-6 uppercase tracking-wider text-sm">
              <FileText size={18} />
              <span>Required Documents</span>
            </div>
            <h2 className="text-4xl font-display font-bold mb-8">What you need ready</h2>
            <p className="text-white/60 mb-10 text-lg">
              Having these documents ready before you ship ensures we can clear your cargo through Jamaica Customs without delays.
            </p>
            <ul className="space-y-4">
              {docs.map((doc, i) => (
                <li key={i} className="flex items-center gap-4 text-white/80">
                  <CheckCircle size={20} className="text-primary flex-shrink-0" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white/5 backdrop-blur-xl p-10 rounded-[40px] border border-white/10">
            <div className="flex items-center gap-3 text-red-400 font-bold mb-6 uppercase tracking-wider text-sm">
              <AlertCircle size={18} />
              <span>Common Risks</span>
            </div>
            <h3 className="text-2xl font-display font-bold mb-8">Avoid these common pitfalls</h3>
            <ul className="space-y-6">
              {risks.map((risk, i) => (
                <li key={i} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-red-400/20 text-red-400 flex items-center justify-center flex-shrink-0 mt-1">
                    <X size={14} />
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">{risk}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 p-6 bg-primary/20 rounded-2xl border border-primary/30">
              <div className="flex gap-4">
                <Info className="text-primary flex-shrink-0" />
                <p className="text-sm text-white/90">
                  <strong>Pro-Tip:</strong> We can coordinate directly with your suppliers to ensure all dimensions and paperwork are correct before the cargo leaves the origin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-primary text-white text-center rounded-[60px] mx-6 mb-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-8">Ready to ship smart from China?</h2>
          <p className="text-white/80 text-xl mb-12">
            Get a clear quote today and experience the PAS Cargo JA difference.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/quote" className="bg-white text-primary px-10 py-5 rounded-2xl font-bold text-lg hover:bg-secondary hover:text-white transition-all shadow-xl">
              Get Your Quote Now
            </Link>
            <a href="https://wa.me/18765550123" className="bg-secondary text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-black transition-all shadow-xl flex items-center justify-center gap-2">
              <MessageCircle size={20} /> WhatsApp PAS
            </a>
          </div>
        </div>
      </Section>
    </div>
  );
};

const X = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

export default ShipFromChina;
