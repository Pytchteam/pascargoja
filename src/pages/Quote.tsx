import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle, 
  Package, 
  Briefcase, 
  Globe, 
  Truck, 
  MessageCircle, 
  ShieldCheck, 
  FileText,
  Ship,
  FileUp,
  X,
  ChevronDown
} from 'lucide-react';
import { Section } from '../components/Section';
import { PasCaptain } from '../components/PasCaptain';

type Segment = 'barrel' | 'business' | 'china' | 'complex';

const Quote = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    segment: '' as Segment | '',
    origin: '',
    destination: '',
    category: '',
    timeline: '',
    name: '',
    phone: '',
    email: '',
    whatsapp: '',
    notes: '',
    documents: [] as File[]
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFormData(prev => ({ ...prev, documents: [...prev.documents, ...newFiles] }));
    }
  };

  const removeFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index)
    }));
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSegmentSelect = (segment: Segment) => {
    setFormData({ ...formData, segment });
    nextStep();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep();
  };

  const segments = [
    { id: 'barrel', title: 'Send Love Home', icon: <Package size={32} />, desc: 'Family & barrel shipping' },
    { id: 'business', title: 'Ship Smart for Business', icon: <Briefcase size={32} />, desc: 'Reliable business logistics' },
    { id: 'china', title: 'Ship Smart from China', icon: <Globe size={32} />, desc: 'Import from China with expert guidance' },
    { id: 'complex', title: 'Complex Cargo', icon: <Truck size={32} />, desc: 'Oversized or special handling' }
  ];

  return (
    <div className="bg-orange-50 min-h-screen pt-32 pb-24 px-6">
      <div className="container mx-auto max-w-4xl">
        {/* Progress Bar */}
        {step < 4 && (
          <div className="mb-12">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-bold uppercase tracking-widest text-primary">Step {step} of 3</span>
              <span className="text-sm font-bold uppercase tracking-widest text-secondary/40">
                {step === 1 ? 'Select Shipment Type' : step === 2 ? 'Shipment Details' : 'Contact Information'}
              </span>
            </div>
            <div className="h-3 bg-black/5 rounded-full overflow-hidden shadow-inner">
              <motion.div 
                initial={{ width: '0%' }}
                animate={{ width: `${(step / 3) * 100}%` }}
                className="h-full bg-primary shadow-[0_0_15px_rgba(255,107,0,0.5)]"
              />
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-8"
            >
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest mb-6">
                  <Package size={14} />
                  <span>Start Your Shipment</span>
                </div>
                <h1 className="text-5xl font-display font-bold mb-6">What are you shipping <span className="text-primary italic">today?</span></h1>
                <p className="text-xl text-secondary/60 max-w-xl mx-auto">Choose your path and we'll guide you through the rest with expert care.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {segments.map((s) => (
                  <motion.button
                    key={s.id}
                    whileHover={{ y: -10, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSegmentSelect(s.id as Segment)}
                    className="p-10 rounded-[40px] bg-white border border-black/5 hover:border-primary/20 hover:shadow-2xl transition-all text-left group flex items-center gap-8"
                  >
                    <div className="w-20 h-20 rounded-3xl bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                      {React.cloneElement(s.icon as React.ReactElement, { size: 40 })}
                    </div>
                    <div>
                      <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-primary transition-colors">{s.title}</h3>
                      <p className="text-sm text-secondary/60 leading-relaxed">{s.desc}</p>
                    </div>
                    <ArrowRight className="ml-auto text-primary/20 group-hover:text-primary group-hover:translate-x-2 transition-all" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-white p-12 rounded-[60px] shadow-2xl border border-black/5"
            >
              <button onClick={prevStep} className="flex items-center gap-2 text-sm font-bold text-secondary/40 hover:text-primary transition-colors mb-10">
                <ArrowLeft size={16} /> Back to Selection
              </button>
              
              <div className="mb-12">
                <div className="text-primary font-bold uppercase tracking-widest text-xs mb-2">Shipment Details</div>
                <h2 className="text-4xl font-display font-bold text-secondary">Tell us about your cargo</h2>
              </div>
              
              <form onSubmit={(e) => { e.preventDefault(); nextStep(); }} className="grid md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <label className="block text-sm font-bold text-secondary uppercase tracking-wider">Origin City / Country</label>
                  <input 
                    type="text" name="origin" required
                    className="w-full bg-black/5 border-2 border-transparent rounded-2xl py-5 px-8 focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 outline-none transition-all"
                    placeholder="e.g. Miami, USA"
                    value={formData.origin}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-4">
                  <label className="block text-sm font-bold text-secondary uppercase tracking-wider">Destination City (Jamaica)</label>
                  <input 
                    type="text" name="destination" required
                    className="w-full bg-black/5 border-2 border-transparent rounded-2xl py-5 px-8 focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 outline-none transition-all"
                    placeholder="e.g. Kingston"
                    value={formData.destination}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-4">
                  <label className="block text-sm font-bold text-secondary uppercase tracking-wider">Category of Goods</label>
                  <div className="relative">
                    <select 
                      name="category" required
                      className="w-full bg-black/5 border-2 border-transparent rounded-2xl py-5 px-8 focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 outline-none appearance-none transition-all"
                      value={formData.category}
                      onChange={handleInputChange}
                    >
                      <option value="">Select Category</option>
                      <option value="electronics">Electronics</option>
                      <option value="clothing">Clothing & Personal Effects</option>
                      <option value="household">Household Goods</option>
                      <option value="machinery">Machinery / Parts</option>
                      <option value="other">Other</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-secondary/40">
                      <ChevronDown size={20} />
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="block text-sm font-bold text-secondary uppercase tracking-wider">Expected Timeline</label>
                  <div className="relative">
                    <select 
                      name="timeline" required
                      className="w-full bg-black/5 border-2 border-transparent rounded-2xl py-5 px-8 focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 outline-none appearance-none transition-all"
                      value={formData.timeline}
                      onChange={handleInputChange}
                    >
                      <option value="">Select Timeline</option>
                      <option value="urgent">Urgent (Next 7 days)</option>
                      <option value="standard">Standard (Next 30 days)</option>
                      <option value="planning">Planning (30+ days)</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-secondary/40">
                      <ChevronDown size={20} />
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2 space-y-4">
                  <label className="block text-sm font-bold text-secondary uppercase tracking-wider">Additional Notes / Special Handling</label>
                  <textarea 
                    name="notes" rows={4}
                    className="w-full bg-black/5 border-2 border-transparent rounded-2xl py-5 px-8 focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 outline-none resize-none transition-all"
                    placeholder="Tell us more about your shipment..."
                    value={formData.notes}
                    onChange={handleInputChange}
                  />
                </div>

                {/* Document Upload UI */}
                <div className="md:col-span-2 space-y-4 pt-4">
                  <label className="block text-sm font-bold text-secondary uppercase tracking-wider">Upload Invoices or Documents (Optional)</label>
                  <div className="relative group">
                    <input 
                      type="file" 
                      multiple 
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="border-2 border-dashed border-black/10 rounded-[32px] p-12 text-center group-hover:border-primary/50 transition-all bg-black/5 group-hover:bg-primary/5">
                      <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                        <FileUp className="text-primary" size={32} />
                      </div>
                      <p className="text-xl font-bold text-secondary">Click or drag files to upload</p>
                      <p className="text-sm text-secondary/40 mt-2">PDF, JPG, PNG (Max 5MB per file)</p>
                    </div>
                  </div>

                  {formData.documents.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                      {formData.documents.map((file, i) => (
                        <motion.div 
                          key={i} 
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex items-center justify-between p-4 bg-primary/5 rounded-2xl border border-primary/10"
                        >
                          <div className="flex items-center gap-3 overflow-hidden">
                            <FileText size={20} className="text-primary flex-shrink-0" />
                            <div className="overflow-hidden">
                              <div className="text-sm font-bold truncate">{file.name}</div>
                              <div className="text-[10px] text-secondary/40 uppercase tracking-widest">{(file.size / 1024 / 1024).toFixed(2)} MB</div>
                            </div>
                          </div>
                          <button 
                            type="button" 
                            onClick={() => removeFile(i)}
                            className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-secondary/40 hover:text-red-500 hover:shadow-md transition-all"
                          >
                            <X size={16} />
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="md:col-span-2 pt-6">
                  <button type="submit" className="btn-primary w-full py-6 text-xl flex items-center justify-center gap-3 shadow-2xl shadow-primary/20">
                    Continue to Contact <ArrowRight size={20} />
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-white p-12 rounded-[60px] shadow-2xl border border-black/5"
            >
              <button onClick={prevStep} className="flex items-center gap-2 text-sm font-bold text-secondary/40 hover:text-primary transition-colors mb-10">
                <ArrowLeft size={16} /> Back to Details
              </button>
              
              <div className="mb-12">
                <div className="text-primary font-bold uppercase tracking-widest text-xs mb-2">Contact Information</div>
                <h2 className="text-4xl font-display font-bold text-secondary">How should we reach you?</h2>
              </div>
              
              <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <label className="block text-sm font-bold text-secondary uppercase tracking-wider">Full Name</label>
                  <input 
                    type="text" name="name" required
                    className="w-full bg-black/5 border-2 border-transparent rounded-2xl py-5 px-8 focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 outline-none transition-all"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-4">
                  <label className="block text-sm font-bold text-secondary uppercase tracking-wider">Email Address</label>
                  <input 
                    type="email" name="email" required
                    className="w-full bg-black/5 border-2 border-transparent rounded-2xl py-5 px-8 focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 outline-none transition-all"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-4">
                  <label className="block text-sm font-bold text-secondary uppercase tracking-wider">Phone Number</label>
                  <input 
                    type="tel" name="phone" required
                    className="w-full bg-black/5 border-2 border-transparent rounded-2xl py-5 px-8 focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 outline-none transition-all"
                    placeholder="+1 (876) ..."
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-4">
                  <label className="block text-sm font-bold text-secondary uppercase tracking-wider">WhatsApp Number (Optional)</label>
                  <input 
                    type="tel" name="whatsapp"
                    className="w-full bg-black/5 border-2 border-transparent rounded-2xl py-5 px-8 focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 outline-none transition-all"
                    placeholder="+1 (876) ..."
                    value={formData.whatsapp}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="md:col-span-2 pt-8">
                  <div className="p-8 bg-orange-50 rounded-[32px] border border-primary/10 mb-10 flex gap-6 items-center">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
                      <ShieldCheck size={24} />
                    </div>
                    <p className="text-sm text-secondary/70 leading-relaxed">
                      <span className="text-primary font-bold uppercase tracking-widest text-[10px] block mb-1">Privacy Guaranteed</span>
                      Your information is secure. We only use your details to provide an accurate quote and guide you through the shipping process.
                    </p>
                  </div>
                  <button type="submit" className="btn-primary w-full py-6 text-xl flex items-center justify-center gap-3 shadow-2xl shadow-primary/20">
                    Get My Quote <ArrowRight size={20} />
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-12 rounded-[40px] shadow-2xl border border-black/5 text-center"
            >
              <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle size={48} />
              </div>
              <h1 className="text-4xl font-display font-bold mb-6">Quote Request Received!</h1>
              <p className="text-xl text-secondary/60 mb-12 max-w-xl mx-auto">
                Thank you, {formData.name.split(' ')[0]}. Our experts are reviewing your details and will provide a clear, all-in quote within 24 hours.
              </p>
              
              <div className="bg-orange-50 p-8 rounded-3xl border border-primary/10 mb-12 text-left max-w-2xl mx-auto">
                <h4 className="font-bold mb-4 flex items-center gap-2">
                  <Ship size={18} className="text-primary" /> What happens next?
                </h4>
                <ul className="space-y-4 text-sm text-secondary/70">
                  <li className="flex gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold">1</div>
                    <span>We'll email you a detailed quote with fee ranges and document requirements.</span>
                  </li>
                  <li className="flex gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold">2</div>
                    <span>A PAS guide will reach out via your preferred contact method to answer questions.</span>
                  </li>
                  <li className="flex gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold">3</div>
                    <span>You'll receive a checklist of exactly what you need to start shipping.</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <a href="https://wa.me/18765550123" className="btn-secondary flex items-center justify-center gap-2 px-10">
                  <MessageCircle size={20} /> Chat on WhatsApp
                </a>
                <button onClick={() => setStep(1)} className="btn-outline">
                  New Quote
                </button>
              </div>

              <div className="mt-16">
                <PasCaptain size="lg" withBubble="I'm already looking into your request! We'll make this easy for you." />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Quote;
