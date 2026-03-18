import React, { useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Clock, 
  User, 
  Tag, 
  ArrowRight, 
  MessageCircle, 
  BookOpen,
  ChevronRight
} from 'lucide-react';
import { Section } from '../components/Section';
import { PasCaptain } from '../components/PasCaptain';
import knowledgeData from '../data/knowledge-hub.json';
import { Article } from '../types';

const ArticleDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const article = useMemo(() => {
    return (knowledgeData as Article[]).find(a => a.slug === slug);
  }, [slug]);

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    return (knowledgeData as Article[])
      .filter(a => a.category === article.category && a.id !== article.id)
      .slice(0, 2);
  }, [article]);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <BookOpen size={48} className="mx-auto text-secondary/20 mb-6" />
          <h1 className="text-3xl font-display font-bold mb-4">Article not found</h1>
          <Link to="/knowledge-hub" className="text-primary font-bold flex items-center justify-center gap-2">
            <ArrowLeft size={16} /> Back to Knowledge Hub
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Header Section */}
      <section className="bg-orange-50 pt-40 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 skew-x-12 transform origin-top-right" />
        <div className="container mx-auto relative z-10 max-w-4xl">
          <Link 
            to="/knowledge-hub" 
            className="inline-flex items-center gap-2 text-sm font-bold text-secondary/40 hover:text-primary transition-colors mb-12"
          >
            <ArrowLeft size={16} /> Back to Knowledge Hub
          </Link>
          
          <div className="flex items-center gap-3 mb-8">
            <div className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full">
              {article.category}
            </div>
            <div className="flex items-center gap-1 text-[10px] text-secondary/40 font-medium">
              <Clock size={12} />
              <span>{article.publishedAt}</span>
            </div>
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-display font-bold leading-tight mb-8">
            {article.title}
          </h1>
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-white">
              <User size={20} />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-secondary/40">Author</div>
              <div className="font-bold text-secondary">{article.author}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <Section className="bg-white">
        <div className="grid lg:grid-cols-3 gap-16">
          {/* Article Body */}
          <div className="lg:col-span-2">
            <div className="prose prose-lg prose-orange max-w-none">
              <p className="text-xl text-secondary/70 leading-relaxed mb-12 font-medium italic border-l-4 border-primary pl-8">
                {article.excerpt}
              </p>
              
              <div className="text-secondary/80 leading-relaxed space-y-8 whitespace-pre-line">
                {article.content}
              </div>
            </div>

            {/* PasCaptain Tip */}
            <div className="mt-16 p-10 bg-secondary text-white rounded-[40px] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 skew-x-12 transform origin-top-right" />
              <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
                <PasCaptain size="lg" />
                <div>
                  <h4 className="text-2xl font-display font-bold mb-4 text-primary">PasCaptain's Clarity Tip:</h4>
                  <p className="text-lg text-white/80 leading-relaxed mb-6">
                    "Documentation is the #1 reason for shipping delays. If you're ever unsure about a form, just snap a photo of it and send it to us on WhatsApp. We'll tell you if it's ready for customs!"
                  </p>
                  <a href="https://wa.me/18765550123" className="btn-primary py-2 px-6 text-sm flex items-center gap-2">
                    <MessageCircle size={16} /> WhatsApp for Help
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-32 space-y-12">
              {/* Related Articles */}
              {relatedArticles.length > 0 && (
                <div>
                  <h3 className="text-xl font-display font-bold mb-8 flex items-center gap-2">
                    <BookOpen size={18} className="text-primary" /> Related Guides
                  </h3>
                  <div className="space-y-6">
                    {relatedArticles.map(a => (
                      <Link 
                        key={a.id} 
                        to={`/knowledge-hub/${a.slug}`}
                        className="group block p-6 rounded-3xl border border-black/5 hover:border-primary/20 hover:shadow-lg transition-all"
                      >
                        <div className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2">{a.category}</div>
                        <h4 className="font-bold text-secondary group-hover:text-primary transition-colors leading-tight">
                          {a.title}
                        </h4>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA Card */}
              <div className="p-8 bg-orange-50 rounded-[40px] border border-primary/10">
                <h3 className="text-2xl font-display font-bold mb-4">Ready to ship?</h3>
                <p className="text-sm text-secondary/60 leading-relaxed mb-8">
                  Now that you've learned the basics, let's get your shipment started with a clear quote.
                </p>
                <Link to="/quote" className="btn-primary w-full flex items-center justify-center gap-2">
                  Get a Quote <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {/* Footer CTA */}
      <Section className="bg-white border-t border-black/5">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-display font-bold mb-4">Still have questions?</h2>
            <p className="text-secondary/60 text-lg">
              Our experts are ready to guide you through any part of the shipping process.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link to="/contact" className="btn-outline">Contact Us</Link>
            <a href="https://wa.me/18765550123" className="btn-secondary flex items-center justify-center gap-2">
              <MessageCircle size={20} /> WhatsApp PAS
            </a>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default ArticleDetail;
