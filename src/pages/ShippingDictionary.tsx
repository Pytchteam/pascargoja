import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Search, 
  BookOpen, 
  ArrowRight, 
  ChevronRight,
  Info
} from 'lucide-react';
import { Section } from '../components/Section';
import { PasCaptain } from '../components/PasCaptain';
import dictionaryData from '../data/dictionary.json';
import { DictionaryTerm } from '../types';

const ShippingDictionary = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTerms = useMemo(() => {
    return (dictionaryData as DictionaryTerm[]).filter(item => 
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.definition.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-secondary text-white pt-40 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 skew-x-12 transform origin-top-right" />
        <div className="container mx-auto relative z-10 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary font-medium text-sm mb-8">
            <BookOpen size={16} />
            <span>Shipping Dictionary</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight mb-8">
            The <span className="text-primary">Glossary.</span>
          </h1>
          <p className="text-xl text-white/60 leading-relaxed mb-12">
            Shipping jargon can be confusing. We've translated the most common terms into simple, everyday language.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-white/40">
              <Search size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Search for a term (e.g. BOL, LCL, Customs)..."
              className="w-full bg-white/10 border border-white/20 rounded-2xl py-5 pl-16 pr-6 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all backdrop-blur-md"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Content Section */}
      <Section className="bg-white">
        <div className="grid lg:grid-cols-3 gap-16">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-32">
              <div className="p-10 bg-orange-50 rounded-[40px] border border-primary/10">
                <PasCaptain size="md" className="mb-6" />
                <h3 className="text-2xl font-display font-bold mb-4">Why this matters</h3>
                <p className="text-sm text-secondary/60 leading-relaxed mb-8">
                  Understanding these terms helps you stay in control of your shipment and avoid costly mistakes at the wharf.
                </p>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold">!</div>
                    <p className="text-xs text-secondary/70 italic">
                      "Knowledge is the best cargo you can carry." — PasCaptain
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Terms List */}
          <div className="lg:col-span-2">
            {filteredTerms.length > 0 ? (
              <div className="space-y-8">
                {filteredTerms.map((item, i) => (
                  <motion.div
                    key={item.term}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-10 rounded-[40px] border border-black/5 bg-white hover:border-primary/20 hover:shadow-xl transition-all group"
                  >
                    <h3 className="text-3xl font-display font-bold mb-4 group-hover:text-primary transition-colors">{item.term}</h3>
                    <p className="text-lg text-secondary/80 leading-relaxed mb-8">
                      {item.definition}
                    </p>
                    
                    <div className="p-6 bg-black/5 rounded-2xl border border-black/5 flex gap-4 mb-8">
                      <Info className="text-primary flex-shrink-0" />
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-secondary/40 mb-1">Why it matters</h4>
                        <p className="text-sm text-secondary/60 leading-relaxed">{item.whyItMatters}</p>
                      </div>
                    </div>

                    {item.relatedSlug && (
                      <Link 
                        to={`/knowledge-hub/${item.relatedSlug}`}
                        className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:gap-3 transition-all"
                      >
                        Read Related Guide <ArrowRight size={16} />
                      </Link>
                    )}
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-black/5 rounded-[40px]">
                <BookOpen size={48} className="mx-auto text-secondary/20 mb-6" />
                <h3 className="text-xl font-bold mb-2">No terms found</h3>
                <p className="text-secondary/40">Try searching for something else.</p>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-primary text-white text-center rounded-[60px] mx-6 mb-20">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-display font-bold mb-6">Still have questions?</h2>
          <p className="text-white/80 mb-10">
            Our experts are ready to explain any part of the shipping process to you.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/contact" className="bg-white text-primary px-10 py-4 rounded-2xl font-bold hover:bg-secondary hover:text-white transition-all">
              Contact Us
            </Link>
            <a href="https://wa.me/18765550123" className="bg-secondary text-white px-10 py-4 rounded-2xl font-bold hover:bg-black transition-all">
              WhatsApp PAS
            </a>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default ShippingDictionary;
