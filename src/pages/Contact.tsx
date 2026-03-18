import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageCircle, 
  ArrowRight, 
  CheckCircle, 
  Clock, 
  ShieldCheck,
  Send
} from 'lucide-react';
import { Section } from '../components/Section';
import { PasCaptain } from '../components/PasCaptain';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6 text-primary" />,
      title: 'Phone',
      value: '+1 (876) 555-0123',
      desc: 'Mon-Fri, 9am - 5pm EST'
    },
    {
      icon: <Mail className="w-6 h-6 text-primary" />,
      title: 'Email',
      value: 'hello@pascargoja.com',
      desc: 'We respond within 24 hours'
    },
    {
      icon: <MapPin className="w-6 h-6 text-primary" />,
      title: 'Office',
      value: 'Kingston, Jamaica',
      desc: 'Visit us for local collection'
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-secondary text-white pt-40 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 skew-x-12 transform origin-top-right" />
        <div className="container mx-auto relative z-10 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary font-medium text-sm mb-8">
            <MessageCircle size={16} />
            <span>Get in Touch</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight mb-8">
            We're Here to <span className="text-primary">Guide You.</span>
          </h1>
          <p className="text-xl text-white/60 leading-relaxed mb-12">
            Have a question about a shipment, a document, or a fee? Our experts are ready to provide clear answers.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <Section className="bg-white">
        <div className="grid lg:grid-cols-3 gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            {contactInfo.map((info, i) => (
              <div key={i} className="p-8 rounded-3xl border border-black/5 bg-white hover:border-primary/20 hover:shadow-xl transition-all">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  {info.icon}
                </div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-secondary/40 mb-2">{info.title}</h3>
                <div className="text-xl font-display font-bold mb-2 text-secondary">{info.value}</div>
                <p className="text-sm text-secondary/60 leading-relaxed">{info.desc}</p>
              </div>
            ))}

            <div className="p-10 bg-orange-50 rounded-[40px] border border-primary/10">
              <PasCaptain size="md" className="mb-6" />
              <h3 className="text-2xl font-display font-bold mb-4">Instant Support</h3>
              <p className="text-sm text-secondary/60 leading-relaxed mb-8">
                Need a quick answer? Chat with us on WhatsApp for instant guidance.
              </p>
              <a href="https://wa.me/18765550123" className="btn-primary w-full flex items-center justify-center gap-2">
                <MessageCircle size={18} /> WhatsApp PAS
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            {!isSubmitted ? (
              <div className="bg-white p-10 rounded-[40px] shadow-xl border border-black/5">
                <h2 className="text-3xl font-display font-bold mb-8">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-secondary">Full Name</label>
                    <input 
                      type="text" name="name" required
                      className="w-full bg-black/5 border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/50 outline-none"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-secondary">Email Address</label>
                    <input 
                      type="email" name="email" required
                      className="w-full bg-black/5 border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/50 outline-none"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-secondary">Phone Number</label>
                    <input 
                      type="tel" name="phone" required
                      className="w-full bg-black/5 border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/50 outline-none"
                      placeholder="+1 (876) ..."
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-secondary">Subject</label>
                    <select 
                      name="subject" required
                      className="w-full bg-black/5 border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/50 outline-none appearance-none"
                      value={formData.subject}
                      onChange={handleInputChange}
                    >
                      <option value="">Select Subject</option>
                      <option value="quote">Quote Inquiry</option>
                      <option value="tracking">Tracking Update</option>
                      <option value="documents">Documentation Help</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="md:col-span-2 space-y-4">
                    <label className="block text-sm font-bold text-secondary">Your Message</label>
                    <textarea 
                      name="message" rows={6} required
                      className="w-full bg-black/5 border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/50 outline-none resize-none"
                      placeholder="How can we help you today?"
                      value={formData.message}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="md:col-span-2 pt-4">
                    <button type="submit" className="btn-primary w-full py-5 text-lg flex items-center justify-center gap-2 shadow-xl shadow-primary/20">
                      Send Message <Send size={20} />
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-12 rounded-[40px] shadow-2xl border border-black/5 text-center"
              >
                <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle size={48} />
                </div>
                <h1 className="text-4xl font-display font-bold mb-6">Message Sent!</h1>
                <p className="text-xl text-secondary/60 mb-12 max-w-xl mx-auto">
                  Thank you, {formData.name.split(' ')[0]}. We've received your message and our experts will get back to you within 24 hours.
                </p>
                <button onClick={() => setIsSubmitted(false)} className="btn-outline">
                  Send Another Message
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Contact;
