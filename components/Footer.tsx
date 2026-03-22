import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TreePine, Mail, Phone, MapPin, Terminal, Linkedin, Twitter, ArrowUp } from 'lucide-react';
import { TranslationSchema } from '../types';

interface FooterProps {
  t: TranslationSchema;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const socialLinks = [
    { Icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { Icon: Twitter, href: 'https://twitter.com', label: 'X (Twitter)' }
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.1, duration: 0.8 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <footer className="bg-[#081c15] text-white pt-20 md:pt-32 pb-12 md:pb-16 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#52b788]/30 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 md:gap-20"
        >
          {/* Brand Col */}
          <motion.div variants={itemVariants} className="lg:col-span-4 space-y-6 md:space-y-10">
            <div className="flex items-center gap-3">
              <div className="relative h-12 md:h-16 flex items-center">
                <img 
                  src="/logo.png" 
                  alt="Joloti Investments" 
                  className="h-full w-auto object-contain brightness-110"
                />
              </div>
            </div>
            <p className="text-white/90 text-base md:text-lg font-medium leading-relaxed max-w-sm">
              The benchmark for premium Malawian timber and industrial excellence. Specialists in structural Pine, Blue Gums, and Gmelina planks for global export.
            </p>
            <div className="flex gap-4">
               {socialLinks.map(({ Icon, href, label }, i) => (
                 <motion.a 
                   key={i} 
                   href={href}
                   target="_blank"
                   rel="noopener noreferrer"
                   aria-label={label}
                   whileHover={{ y: -5, backgroundColor: "#52b788", color: "#081c15" }}
                   whileTap={{ scale: 0.9 }}
                   className="h-10 w-10 md:h-12 md:w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-300 cursor-pointer"
                 >
                   <Icon size={18} />
                 </motion.a>
               ))}
            </div>
          </motion.div>

          {/* Links Col */}
          <motion.div variants={itemVariants} className="md:col-span-1 lg:col-span-2 space-y-6 md:space-y-8">
            <h3 className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-[#52b788]">{t.nav.products}</h3>
            <ul className="space-y-3 md:space-y-4 text-white/90 font-bold text-sm">
              <li><Link to="/products" className="hover:text-white transition-colors">{t.products.categories.hardwood}</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">{t.products.categories.softwood}</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">{t.products.categories.panels}</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">{t.products.categories.decking}</Link></li>
            </ul>
          </motion.div>

          {/* Location Col */}
          <motion.div variants={itemVariants} className="md:col-span-1 lg:col-span-3 space-y-6 md:space-y-8">
            <h3 className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-[#52b788]">{t.locations.title}</h3>
            <ul className="space-y-4 md:space-y-6 text-sm font-bold">
              <li className="flex items-start gap-4 group">
                <MapPin className="h-5 w-5 text-white/20 group-hover:text-[#52b788] transition-colors shrink-0" />
                <div>
                  <p className="text-white">{t.locations.luwinga}</p>
                  <p className="text-white/80 text-[10px] md:text-xs mt-1 uppercase tracking-widest">Mzuzu Industrial Area</p>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <MapPin className="h-5 w-5 text-white/20 group-hover:text-[#52b788] transition-colors shrink-0" />
                <div>
                  <p className="text-white">{t.locations.luwawa}</p>
                  <p className="text-white/80 text-[10px] md:text-xs mt-1 uppercase tracking-widest">Forest Reserve</p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Contact Col */}
          <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-3 space-y-6 md:space-y-8">
            <h3 className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-[#52b788]">Global Sales</h3>
            <div className="space-y-4 md:space-y-6 text-sm">
              <div className="p-4 md:p-5 rounded-2xl bg-white/5 border border-white/10">
                <p className="font-black text-white mb-2">Rose Phiri</p>
                <div className="space-y-2 opacity-90 font-bold">
                  <a href="tel:+265991881686" className="flex items-center gap-2 hover:text-[#52b788] transition-colors"><Phone size={14} /> +265 991 88 16 86</a>
                  <a href="mailto:phirirose47@gmail.com" className="flex items-center gap-2 hover:text-[#52b788] transition-colors"><Mail size={14} /> phirirose47@gmail.com</a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="mt-20 md:mt-32 pt-12 md:pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center md:items-end gap-10">
          <Link to="/contact?type=engineering" className="space-y-4 group text-center md:text-left">
             <div className="flex items-center justify-center md:justify-start gap-3 text-white/20 text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] group-hover:text-[#52b788] transition-colors">
                <Terminal size={14} /> Engineering Partner
             </div>
             <div className="flex flex-col">
                <span className="text-white text-base md:text-lg font-black tracking-tight group-hover:text-[#52b788] transition-colors">GMT Tech</span>
                <span className="text-white/80 text-[10px] md:text-xs font-bold">Industrial AI Specialists & Technical Architects</span>
             </div>
          </Link>

          <div className="flex flex-col items-center md:items-end gap-6 md:gap-10">
             <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={scrollToTop}
                aria-label="Scroll to top"
                className="h-12 w-12 md:h-16 md:w-16 rounded-full bg-[#52b788] text-[#081c15] flex items-center justify-center shadow-2xl hover:bg-[#40916c] transition-all duration-300"
             >
                <ArrowUp size={24} />
             </motion.button>
             <p className="text-[9px] md:text-[11px] font-bold text-white/20 uppercase tracking-[0.5em] text-center">
               © {new Date().getFullYear()} JOLOTI INVESTMENTS CO.
             </p>
          </div>
        </div>
      </div>
    </footer>
  );
};