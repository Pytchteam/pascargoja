import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Ship, 
  Package, 
  Truck, 
  ShieldCheck,
  ArrowRight,
  MessageCircle,
  Info
} from 'lucide-react';
import { Section } from '../components/Section';
import { PasCaptain } from '../components/PasCaptain';
import trackingData from '../data/process-steps.json';
import { TrackingStep } from '../types';

const TrackProcess = () => {
  const [trackingId, setTrackingId] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId) return;
    
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setIsSearching(false);
      setShowResult(true);
    }, 1500);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-secondary text-white pt-40 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 skew-x-12 transform origin-top-right" />
        <div className="container mx-auto relative z-10 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary font-medium text-sm mb-8">
            <Clock size={16} />
            <span>Proactive Updates</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight mb-8">
            Track Your <span className="text-primary">Process.</span>
          </h1>
          <p className="text-xl text-white/60 leading-relaxed mb-12">
            Enter your PAS Tracking ID to see exactly where your shipment is in the Jamaican logistics lifecycle.
          </p>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-white/40">
              <Search size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Enter Tracking ID (e.g. PAS-123456)"
              className="w-full bg-white/10 border border-white/20 rounded-2xl py-5 pl-16 pr-32 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all backdrop-blur-md"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
            />
            <button 
              type="submit" 
              disabled={isSearching}
              className="absolute right-3 top-3 bottom-3 bg-primary text-white px-8 rounded-xl font-bold hover:bg-primary-dark transition-all disabled:opacity-50"
            >
              {isSearching ? 'Searching...' : 'Track'}
            </button>
          </form>
        </div>
      </section>

      {/* Result Section */}
      <Section className="bg-white">
        {showResult ? (
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 p-8 bg-orange-50 rounded-3xl border border-primary/10">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Tracking ID</div>
                <div className="text-2xl font-display font-bold text-secondary">{trackingId}</div>
              </div>
              <div className="flex gap-8">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-secondary/40 mb-1">Status</div>
                  <div className="flex items-center gap-2 text-primary font-bold">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    In Transit
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-secondary/40 mb-1">Origin</div>
                  <div className="font-bold text-secondary">Miami, USA</div>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-secondary/40 mb-1">Destination</div>
                  <div className="font-bold text-secondary">Kingston, JM</div>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative space-y-12 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-black/5">
              {(trackingData as TrackingStep[]).map((step, i) => (
                <motion.div 
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="relative pl-12"
                >
                  <div className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center z-10 ${
                    step.status === 'completed' ? 'bg-primary text-white' : 
                    step.status === 'current' ? 'bg-primary animate-pulse text-white' : 'bg-white border-2 border-black/5 text-secondary/20'
                  }`}>
                    {step.status === 'completed' ? <CheckCircle size={14} /> : 
                     step.status === 'current' ? <Ship size={14} /> : <div className="w-2 h-2 rounded-full bg-current" />}
                  </div>
                  
                  <div className={`p-8 rounded-3xl border transition-all ${
                    step.status === 'current' ? 'bg-white border-primary shadow-xl shadow-primary/5' : 
                    step.status === 'completed' ? 'bg-white border-black/5 opacity-60' : 'bg-black/5 border-transparent opacity-40'
                  }`}>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold">{step.label}</h3>
                      {step.date && <span className="text-xs font-bold text-secondary/40">{step.date}</span>}
                    </div>
                    <p className="text-sm text-secondary/60 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* PasCaptain Update */}
            <div className="mt-16 bg-secondary text-white p-10 rounded-[40px] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 skew-x-12 transform origin-top-right" />
              <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
                <PasCaptain size="lg" />
                <div>
                  <h4 className="text-2xl font-display font-bold mb-4 text-primary">PasCaptain's Proactive Update:</h4>
                  <p className="text-lg text-white/80 leading-relaxed mb-6">
                    "Your cargo is currently on the vessel 'Caribbean Star'. It has cleared the Miami port and is expected to dock in Kingston by Friday morning. We've already pre-filed your documentation with customs to speed up the process!"
                  </p>
                  <div className="flex gap-4">
                    <a href="https://wa.me/18765550123" className="btn-primary py-2 px-6 text-sm flex items-center gap-2">
                      <MessageCircle size={16} /> WhatsApp for Details
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 max-w-2xl mx-auto">
            <div className="w-24 h-24 bg-black/5 rounded-full flex items-center justify-center mx-auto mb-8 text-secondary/20">
              <Search size={48} />
            </div>
            <h2 className="text-3xl font-display font-bold mb-6">No tracking ID entered</h2>
            <p className="text-secondary/60 mb-12">
              Enter your PAS Tracking ID above to see your shipment's progress. If you don't have an ID yet, it means your shipment is still being processed at our warehouse.
            </p>
            <div className="p-8 bg-orange-50 rounded-3xl border border-primary/10 text-left flex gap-6">
              <Info className="text-primary flex-shrink-0" />
              <div>
                <h4 className="font-bold mb-2">Where can I find my ID?</h4>
                <p className="text-sm text-secondary/60 leading-relaxed">
                  Your Tracking ID is sent to you via email and WhatsApp as soon as your cargo is received at our Miami warehouse. It starts with "PAS-" followed by 6 digits.
                </p>
              </div>
            </div>
          </div>
        )}
      </Section>

      {/* Trust Section */}
      <Section className="bg-orange-50">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl font-display font-bold mb-8">Why our tracking is different</h2>
            <p className="text-lg text-secondary/70 leading-relaxed mb-10">
              Most freight forwarders only tell you when a package arrives. We tell you what's happening *before* it arrives.
            </p>
            <div className="space-y-8">
              {[
                { title: 'Pre-Clearance Updates', desc: 'We notify you when we start the customs process, not just when it\'s finished.' },
                { title: 'Vessel Tracking', desc: 'Real-time updates on the ship\'s location and estimated arrival time.' },
                { title: 'Direct WhatsApp Support', desc: 'One-click access to a human expert who knows your shipment details.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <ShieldCheck className="text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">{item.title}</h4>
                    <p className="text-sm text-secondary/60">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/tracking/800/600" 
              alt="Proactive Tracking" 
              className="rounded-[40px] shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-xl border border-black/5 max-w-xs">
              <p className="text-sm font-bold text-primary mb-2">Did you know?</p>
              <p className="text-xs text-secondary/60 leading-relaxed">
                90% of shipping delays are caused by missing documents. Our tracking system flags missing paperwork early so we can fix it before the ship docks.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default TrackProcess;
