import React, { useEffect, useState } from 'react';
// Fixed: Explicitly imported useLocation hook from react-router-dom
import { useLocation } from 'react-router-dom';
import { TranslationSchema } from '../types';
import { Phone, Mail, MapPin, Send, Terminal, CheckCircle, Loader2, ArrowRight } from 'lucide-react';

interface ContactProps {
  t: TranslationSchema;
}

export const Contact: React.FC<ContactProps> = ({ t }) => {
  const location = useLocation();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  // Hidden target email for internal processing as per user request
  const INTERNAL_INQUIRY_EMAIL = "cen-01-34-23@unilia.mw";

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('type') === 'engineering') {
      const element = document.getElementById('engineering-support');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.classList.add('ring-4', 'ring-[#52b788]/50');
        setTimeout(() => {
          element.classList.remove('ring-4', 'ring-[#52b788]/50');
        }, 3000);
      }
    }
  }, [location]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Constructing the inquiry packet
    const subject = `Industrial Inquiry: ${formData.name} - Joloti Investments`;
    const body = `
INDUSTRIAL INQUIRY REPORT
-------------------------
From: ${formData.name}
Client Email: ${formData.email}
Timestamp: ${new Date().toLocaleString()}

MESSAGE:
${formData.message}

-------------------------
Origin: Joloti Web Application - Industrial Inquiries Portal
    `.trim();

    // Triggering the hidden email dispatch via mailto client
    setTimeout(() => {
      const mailtoUrl = `mailto:${INTERNAL_INQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ name: '', email: '', message: '' });

      // Reset success message after 5 seconds
      setTimeout(() => setIsSent(false), 5000);
    }, 800);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Page Header */}
      <div className="bg-[#1b4332] py-40 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542601906990-b4d3fb852ba3?auto=format&fit=crop&q=80&w=2000')] opacity-10 bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-6xl font-black mb-6 tracking-tighter">{t.contact.title}</h1>
          <p className="text-gray-300 text-xl font-medium max-w-2xl mx-auto">Connect with our team for bulk orders or specialized technical systems support.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            
            {/* GMT Tech Support */}
            <div 
              id="engineering-support"
              className="bg-[#081c15] rounded-[2.5rem] shadow-2xl p-10 text-white border border-white/5 group hover:border-[#52b788]/30 transition-all duration-700"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-[#52b788] p-3 rounded-2xl">
                  <Terminal className="h-6 w-6 text-[#081c15]" />
                </div>
                <h2 className="text-2xl font-black tracking-tight">GMT Tech</h2>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-white mb-1 text-lg">Engineering Support</h3>
                  <p className="text-[10px] text-[#52b788] font-black uppercase mb-6 tracking-widest">Lead Systems & AI Integration</p>
                  
                  <div className="space-y-4">
                    <a href="tel:+265885362150" className="flex items-center gap-4 text-white/90 hover:text-white transition-colors group/link">
                      <div className="bg-white/5 p-3 rounded-xl group-hover/link:bg-[#52b788] transition-colors">
                        <Phone className="h-5 w-5 group-hover/link:text-[#081c15]" />
                      </div>
                      <span className="text-sm font-bold">+265 885 362 150</span>
                    </a>
                    
                    {/* Engineering Email hidden as requested, routing via form */}
                    <div className="flex items-center gap-4 text-white/90">
                      <div className="bg-white/5 p-3 rounded-xl">
                        <Mail className="h-5 w-5" />
                      </div>
                      <span className="text-sm font-bold">Technical Desk (Routed)</span>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => document.getElementById('inquiry-form')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full mt-6 py-4 bg-white/5 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest text-[#52b788] hover:bg-[#52b788] hover:text-[#081c15] transition-all flex items-center justify-center gap-2"
                >
                  Start Inquiry Form <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Sales Contacts */}
            <div className="bg-white rounded-[2.5rem] shadow-xl p-10 border border-gray-100">
              <h2 className="text-2xl font-black text-[#1b4332] mb-10">{t.contact.salesInquiries}</h2>
              <div className="space-y-10">
                <div>
                  <h3 className="font-extrabold text-[#1b4332] mb-2 text-xl">Chimwemwe Phiri</h3>
                  <p className="text-[10px] text-gray-400 font-black uppercase mb-5 tracking-widest">Operations Director</p>
                  <div className="space-y-3">
                    <a href="tel:+265885300945" className="flex items-center gap-4 text-gray-600 hover:text-[#1b4332] font-bold text-sm">
                      <Phone size={18} className="text-[#52b788]" /> +265 885 30 09 45
                    </a>
                    <a href="mailto:phiric25@gmail.com" className="flex items-center gap-4 text-gray-600 hover:text-[#1b4332] font-bold text-sm">
                      <Mail size={18} className="text-[#52b788]" /> phiric25@gmail.com
                    </a>
                  </div>
                </div>
                <div className="pt-8 border-t border-gray-50">
                  <h3 className="font-extrabold text-[#1b4332] mb-2 text-xl">Rose Phiri</h3>
                  <p className="text-[10px] text-gray-400 font-black uppercase mb-5 tracking-widest">Sales & Commercial Quotes</p>
                  <div className="space-y-3">
                    <a href="tel:+265991881686" className="flex items-center gap-4 text-gray-600 hover:text-[#1b4332] font-bold text-sm">
                      <Phone size={18} className="text-[#52b788]" /> +265 991 88 16 86
                    </a>
                    <a href="mailto:phirirose47@gmail.com" className="flex items-center gap-4 text-gray-600 hover:text-[#1b4332] font-bold text-sm">
                      <Mail size={18} className="text-[#52b788]" /> phirirose47@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2" id="inquiry-form">
            <div className="bg-white rounded-[3.5rem] shadow-2xl p-12 md:p-20 border border-gray-100">
              <div className="mb-12">
                <h2 className="text-4xl font-black text-[#1b4332] tracking-tighter mb-4">Industrial Inquiries</h2>
                <p className="text-gray-500 font-medium">Please specify your structural requirements for an optimized quote.</p>
              </div>

              {isSent ? (
                <div className="bg-[#d8f3dc] p-10 rounded-[2.5rem] text-[#1b4332] flex flex-col items-center text-center animate-in zoom-in duration-500">
                  <div className="bg-white p-4 rounded-full mb-6 shadow-sm">
                    <CheckCircle className="h-12 w-12 text-[#52b788]" />
                  </div>
                  <h3 className="text-2xl font-black mb-2">Inquiry Dispatched</h3>
                  <p className="font-bold opacity-90">Your structural data has been routed to our technical desk. Our engineers will review your specs shortly.</p>
                  <button 
                    onClick={() => setIsSent(false)}
                    className="mt-8 text-sm font-black uppercase tracking-widest border-b-2 border-[#1b4332] pb-1"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form className="space-y-8" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t.contact.formName}</label>
                      <input
                        required
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-8 py-5 rounded-2xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-4 focus:ring-[#52b788]/20 focus:bg-white focus:border-[#52b788] transition-all font-bold"
                        placeholder="Your Full Name"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t.contact.formEmail}</label>
                      <input
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-8 py-5 rounded-2xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-4 focus:ring-[#52b788]/20 focus:bg-white focus:border-[#52b788] transition-all font-bold"
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t.contact.formMessage}</label>
                    <textarea
                      required
                      rows={8}
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-8 py-5 rounded-2xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-4 focus:ring-[#52b788]/20 focus:bg-white focus:border-[#52b788] transition-all font-bold resize-none"
                      placeholder="Provide details on wood species, quantity, and structural specifications..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full md:w-auto px-16 py-6 bg-[#081c15] text-white text-[12px] font-black uppercase tracking-[0.4em] rounded-2xl hover:bg-[#1b4332] transition-all flex items-center justify-center gap-4 shadow-2xl shadow-[#081c15]/20 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Routing Data...
                      </>
                    ) : (
                      <>
                        {t.contact.formSubmit}
                        <Send size={20} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};