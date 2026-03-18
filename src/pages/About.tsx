import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle, 
  Clock, 
  ShieldCheck, 
  MessageCircle, 
  Users,
  Target,
  Heart,
  Globe
} from 'lucide-react';
import { Section } from '../components/Section';
import { PasCaptain } from '../components/PasCaptain';

const About = () => {
  const values = [
    {
      title: 'Education First',
      description: 'We believe an educated customer is a happy customer. We teach you how shipping works.',
      icon: <Target className="w-8 h-8 text-primary" />
    },
    {
      title: 'Proactive Trust',
      description: 'We update you before you ask. Transparency is the foundation of our relationship.',
      icon: <ShieldCheck className="w-8 h-8 text-primary" />
    },
    {
      title: 'Caribbean Heart',
      description: 'We understand the unique needs of the Jamaican diaspora and local businesses.',
      icon: <Heart className="w-8 h-8 text-primary" />
    },
    {
      title: 'Global Reach',
      description: 'From China to Miami to Kingston, we bridge the gap with expert logistics.',
      icon: <Globe className="w-8 h-8 text-primary" />
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="bg-secondary text-white pt-40 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 skew-x-12 transform origin-top-right" />
        <div className="container mx-auto relative z-10 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary font-medium text-sm mb-8">
            <Users size={16} />
            <span>Our Story</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight mb-8">
            Jamaica's <span className="text-primary">Shipping Expert.</span>
          </h1>
          <p className="text-xl text-white/60 leading-relaxed mb-12">
            PAS Cargo JA was built to solve a simple problem: shipping to Jamaica was too confusing. We're here to make it clear, guided, and predictable.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <Section className="bg-white">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl font-display font-bold mb-8">Shifting the Narrative</h2>
            <p className="text-lg text-secondary/70 leading-relaxed mb-8">
              For too long, freight forwarding has been about the "cheapest rate" and reactive support. We're changing that.
            </p>
            <p className="text-lg text-secondary/70 leading-relaxed mb-10">
              PAS Cargo JA wins through education, trust, and proactive communication. We don't just move boxes; we move your business and your love for family with crystal-clear clarity.
            </p>
            <div className="flex gap-6">
              <div className="text-center">
                <div className="text-4xl font-display font-bold text-primary mb-2">10k+</div>
                <div className="text-xs font-bold uppercase tracking-widest text-secondary/40">Shipments</div>
              </div>
              <div className="w-px h-12 bg-black/5" />
              <div className="text-center">
                <div className="text-4xl font-display font-bold text-primary mb-2">98%</div>
                <div className="text-xs font-bold uppercase tracking-widest text-secondary/40">Satisfaction</div>
              </div>
              <div className="w-px h-12 bg-black/5" />
              <div className="text-center">
                <div className="text-4xl font-display font-bold text-primary mb-2">24/7</div>
                <div className="text-xs font-bold uppercase tracking-widest text-secondary/40">Support</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/about-pas/800/600" 
              alt="PAS Cargo JA Team" 
              className="rounded-[40px] shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -left-10 z-20">
              <PasCaptain size="lg" withBubble="We're a team of experts dedicated to making your shipping experience frictionless." />
            </div>
          </div>
        </div>
      </Section>

      {/* Values Section */}
      <Section className="bg-orange-50">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-display font-bold mb-6">Our Core Values</h2>
          <p className="text-secondary/60 max-w-2xl mx-auto text-lg">
            These principles guide every decision we make and every shipment we handle.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, i) => (
            <div key={i} className="p-8 rounded-3xl border border-primary/10 bg-white hover:shadow-lg transition-all">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-8">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{value.title}</h3>
              <p className="text-secondary/60 text-sm leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-primary text-white text-center rounded-[60px] mx-6 mb-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-8">Ready to experience the PAS difference?</h2>
          <p className="text-white/80 text-xl mb-12">
            Join thousands of Jamaicans who trust us for clarity and speed.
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

export default About;
