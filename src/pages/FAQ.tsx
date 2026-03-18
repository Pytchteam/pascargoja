import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Minus, 
  Search, 
  MessageCircle, 
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import { Section } from '../components/Section';
import { PasCaptain } from '../components/PasCaptain';

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How long does shipping from Miami to Kingston take?',
      answer: 'Typically, sea freight takes 3-5 days once the vessel departs Miami. However, we always factor in 2-3 days for customs clearance in Kingston. We provide proactive updates at every milestone so you are never in the dark.'
    },
    {
      question: 'What documents do I need to clear a barrel?',
      answer: 'You will need a valid government ID (Passport or Driver\'s License), your Tax Registration Number (TRN), and a detailed packing list. If you have new items, keep the commercial invoices ready as well.'
    },
    {
      question: 'Can you pick up my cargo from my door in the US?',
      answer: 'Yes! We offer door-to-door pickup services across most major US cities. Simply request a pickup when you get your quote, and we\'ll coordinate the rest.'
    },
    {
      question: 'How do I pay for my shipment?',
      answer: 'We accept various payment methods including bank transfers, credit/debit cards, and cash at our local facilities. Your quote will include clear payment instructions.'
    },
    {
      question: 'What happens if my shipment is delayed?',
      answer: 'Delays are rare but can happen due to weather or customs inspections. Our "Proactive Update" promise means we will notify you of any delay as soon as we know, explaining the reason and the new expected timeline.'
    }
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-secondary text-white pt-40 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 skew-x-12 transform origin-top-right" />
        <div className="container mx-auto relative z-10 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary font-medium text-sm mb-8">
            <HelpCircle size={16} />
            <span>Frequently Asked Questions</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight mb-8">
            Clear Answers, <br />
            <span className="text-primary">No Confusion.</span>
          </h1>
          <p className="text-xl text-white/60 leading-relaxed mb-12">
            Everything you need to know about shipping to Jamaica with PAS Cargo JA.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-white/40">
              <Search size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Search for a question..."
              className="w-full bg-white/10 border border-white/20 rounded-2xl py-5 pl-16 pr-6 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all backdrop-blur-md"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* FAQ List Section */}
      <Section className="bg-white">
        <div className="max-w-4xl mx-auto">
          {filteredFaqs.length > 0 ? (
            <div className="space-y-6">
              {filteredFaqs.map((faq, i) => (
                <div 
                  key={i} 
                  className={`rounded-3xl border transition-all ${
                    openIndex === i ? 'border-primary bg-orange-50' : 'border-black/5 bg-white hover:border-primary/20'
                  }`}
                >
                  <button 
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full text-left p-8 flex justify-between items-center gap-6"
                  >
                    <h3 className={`text-xl font-bold ${openIndex === i ? 'text-primary' : 'text-secondary'}`}>
                      {faq.question}
                    </h3>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                      openIndex === i ? 'bg-primary text-white' : 'bg-black/5 text-secondary/40'
                    }`}>
                      {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
                    </div>
                  </button>
                  <AnimatePresence>
                    {openIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-8 pb-8 text-secondary/60 leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-black/5 rounded-[40px]">
              <HelpCircle size={48} className="mx-auto text-secondary/20 mb-6" />
              <h3 className="text-xl font-bold mb-2">No questions found</h3>
              <p className="text-secondary/40">Try searching for something else or contact us directly.</p>
            </div>
          )}
        </div>
      </Section>

      {/* PasCaptain Tip */}
      <Section className="bg-secondary text-white rounded-[60px] mx-6 mb-20">
        <div className="flex flex-col md:flex-row items-center gap-10 max-w-4xl mx-auto">
          <PasCaptain size="lg" />
          <div>
            <h4 className="text-2xl font-display font-bold mb-4 text-primary">Still confused?</h4>
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              "Shipping can be complex, but I'm here to make it simple. If your question isn't here, just send me a message on WhatsApp. I'll get you an answer in minutes!"
            </p>
            <div className="flex gap-4">
              <a href="https://wa.me/18765550123" className="btn-primary py-2 px-6 text-sm flex items-center gap-2">
                <MessageCircle size={16} /> WhatsApp PAS
              </a>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default FAQ;
