import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Search, 
  Filter, 
  BookOpen, 
  ArrowRight, 
  Clock, 
  User, 
  Tag,
  ChevronRight
} from 'lucide-react';
import { Section } from '../components/Section';
import { PasCaptain } from '../components/PasCaptain';
import knowledgeData from '../data/knowledge-hub.json';
import { Article } from '../types';

const KnowledgeHub = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    'Basics', 'Barrel', 'Business', 'China', 'Documentation', 'Fees', 'Updates'
  ];

  const filteredArticles = useMemo(() => {
    return (knowledgeData as Article[]).filter(article => {
      const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory ? article.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-secondary text-white pt-40 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 skew-x-12 transform origin-top-right" />
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary font-medium text-sm mb-8">
              <BookOpen size={16} />
              <span>The Teaching Hub</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight mb-8">
              Shipping Knowledge, <br />
              <span className="text-primary text-opacity-90">Simplified for You.</span>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed mb-12">
              We believe an educated customer is a happy customer. Explore our guides to master Jamaican shipping, documentation, and fees.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl">
              <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-white/40">
                <Search size={20} />
              </div>
              <input 
                type="text" 
                placeholder="Search for guides, documents, or shipping terms..."
                className="w-full bg-white/10 border border-white/20 rounded-2xl py-5 pl-16 pr-6 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all backdrop-blur-md"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Content Section */}
      <Section className="bg-white">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="sticky top-32">
              <div className="flex items-center gap-2 font-display font-bold mb-8 text-secondary">
                <Filter size={18} />
                <span>Filter by Category</span>
              </div>
              <div className="space-y-2">
                <button 
                  onClick={() => setSelectedCategory(null)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    selectedCategory === null ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'hover:bg-black/5 text-secondary/60'
                  }`}
                >
                  All Articles
                </button>
                {categories.map(category => (
                  <button 
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      selectedCategory === category ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'hover:bg-black/5 text-secondary/60'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="mt-16 p-6 bg-orange-50 rounded-3xl border border-primary/10">
                <PasCaptain size="sm" className="mb-4" />
                <h4 className="font-bold text-sm mb-2">Need a quick answer?</h4>
                <p className="text-xs text-secondary/60 leading-relaxed mb-4">
                  Can't find what you are looking for? Chat with us on WhatsApp for instant guidance.
                </p>
                <a href="https://wa.me/18765550123" className="text-primary text-xs font-bold flex items-center gap-1 hover:gap-2 transition-all">
                  WhatsApp PAS <ChevronRight size={14} />
                </a>
              </div>
            </div>
          </aside>

          {/* Article Grid */}
          <div className="flex-grow">
            {filteredArticles.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-8">
                {filteredArticles.map((article, i) => (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link 
                      to={`/knowledge-hub/${article.slug}`}
                      className="group block h-full p-8 rounded-[32px] border border-black/5 hover:border-primary/20 hover:shadow-xl transition-all duration-300 bg-white"
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <div className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full">
                          {article.category}
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-secondary/40 font-medium">
                          <Clock size={12} />
                          <span>{article.publishedAt}</span>
                        </div>
                      </div>
                      <h3 className="text-2xl font-display font-bold mb-4 group-hover:text-primary transition-colors leading-tight">
                        {article.title}
                      </h3>
                      <p className="text-secondary/60 text-sm leading-relaxed mb-8 line-clamp-3">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between mt-auto pt-6 border-t border-black/5">
                        <div className="flex items-center gap-2 text-xs font-medium text-secondary/40">
                          <User size={14} />
                          <span>{article.author}</span>
                        </div>
                        <div className="text-primary font-bold text-sm flex items-center gap-1">
                          Read Guide <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-black/5 rounded-[40px]">
                <BookOpen size={48} className="mx-auto text-secondary/20 mb-6" />
                <h3 className="text-xl font-bold mb-2">No articles found</h3>
                <p className="text-secondary/40">Try adjusting your search or category filter.</p>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* Dictionary CTA */}
      <Section className="bg-secondary text-white rounded-[60px] mx-6 mb-20 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-display font-bold mb-6">Confused by shipping jargon?</h2>
          <p className="text-white/60 mb-10">
            Check out our beginner-friendly dictionary to understand terms like BOL, LCL, and Customs Broker.
          </p>
          <Link to="/shipping-dictionary" className="btn-primary inline-flex items-center gap-2">
            View Dictionary <ArrowRight size={18} />
          </Link>
        </div>
      </Section>
    </div>
  );
};

export default KnowledgeHub;
