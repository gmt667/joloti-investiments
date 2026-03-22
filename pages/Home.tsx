import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  MessageCircle, 
  TreePine, 
  Award, 
  Globe, 
  Leaf, 
  ShieldCheck, 
  MapPin, 
  HardHat, 
  Terminal 
} from 'lucide-react';
import { TranslationSchema } from '../types';
import { InteractiveMap } from '../components/InteractiveMap';


interface HomeProps {
  t: TranslationSchema;
}

export const Home: React.FC<HomeProps> = ({ t }) => {
  const [heroText, setHeroText] = useState('');
  const fullText = "Timber.";
  
  useEffect(() => {
    let currentText = '';
    let index = 0;
    let timer: NodeJS.Timeout;

    const type = () => {
      if (index < fullText.length) {
        currentText += fullText[index];
        setHeroText(currentText);
        index++;
        timer = setTimeout(type, 150);
      } else {
        // Wait and then restart after 30 seconds total
        setTimeout(() => {
          setHeroText('');
          index = 0;
          currentText = '';
          type();
        }, 30000);
      }
    };

    type();
    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <div className="flex flex-col overflow-x-hidden bg-[#fdfaf6]">
      {/* Cinematic Hero */}
      <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10 }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="/hero-background.png" 
            alt="Premium timber stacks in a lush Malawian forest setting" 
            className="w-full h-full object-cover" 
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#081c15]/95 via-[#081c15]/60 to-[#081c15]/95"></div>
        </motion.div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 w-full pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-[#52b788]/20 border border-[#52b788]/30 rounded-2xl text-[#52b788] text-xs font-bold mb-8 backdrop-blur-md">
              <Sparkles size={16} /> 
              <span className="tracking-[0.2em] uppercase">Trusted Malawian Quality</span>
            </div>
            
            <h1 className="text-5xl md:text-9xl font-extrabold text-white leading-[0.9] tracking-tighter mb-8 min-h-[1.1em]">
              Premium <br /> 
              <span className="text-[#52b788] drop-shadow-[0_0_15px_rgba(82,183,136,0.3)]">
                {heroText}
                <motion.span 
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="inline-block w-2 h-[0.8em] bg-[#52b788] ml-1 align-middle"
                />
              </span>
            </h1>
            
            <p className="text-xl md:text-3xl text-white/80 mb-12 leading-relaxed max-w-2xl font-medium">
              {t.hero.subtitle}
            </p>
            
            <div className="flex flex-wrap gap-4 md:gap-6">
              <Link to="/products" className="bg-[#52b788] hover:bg-[#40916c] text-[#081c15] px-8 md:px-12 py-4 md:py-6 rounded-2xl md:rounded-[2rem] font-black uppercase tracking-widest text-xs flex items-center gap-4 transition-all transform hover:scale-[1.05] active:scale-95 shadow-[0_20px_40px_-10px_rgba(82,183,136,0.4)]">
                {t.hero.cta} <ArrowRight className="h-5 w-5" />
              </Link>
              <a href="https://wa.me/265991881686" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 md:px-12 py-4 md:py-6 rounded-2xl md:rounded-[2rem] font-black uppercase tracking-widest text-xs flex items-center gap-4 transition-all transform hover:scale-[1.05]">
                <MessageCircle size={20} className="text-[#52b788]" /> {t.contact.whatsappRose}
              </a>
            </div>
          </motion.div>
        </div>
        
        {/* Floating Background Elements */}
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="absolute bottom-20 right-20 opacity-10 hidden lg:block"
        >
           <TreePine size={300} className="text-white" />
        </motion.div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
           <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white">Scroll</span>
           <motion.div 
             animate={{ height: [0, 48, 0], opacity: [0, 1, 0] }}
             transition={{ repeat: Infinity, duration: 2 }}
             className="w-px bg-gradient-to-b from-white to-transparent"
           ></motion.div>
        </div>
      </section>

      {/* Industrial Trust Bar */}
      <motion.div 
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="bg-white border-y border-gray-100 py-12 md:py-16 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-8 flex flex-wrap justify-between items-center gap-8 md:gap-10">
           {[
             { icon: <Award />, label: "Grading", value: "QUALITY S7" },
             { icon: <Globe />, label: "Scope", value: "EXPORT READY" },
             { icon: <Leaf />, label: "Method", value: "ECO HARVEST" },
             { icon: <ShieldCheck />, label: "Safety", value: "SABS COMPLIANT" },
           ].map((item, i) => (
             <motion.div 
               key={i} 
               variants={itemVariants}
               whileHover={{ y: -5 }}
               className="flex items-center gap-4 group cursor-default"
             >
               <div className="h-12 w-12 rounded-2xl bg-gray-50 flex items-center justify-center transition-colors group-hover:bg-[#52b788]/10">
                 <div className="text-gray-400 group-hover:text-[#52b788] transition-colors">{item.icon}</div>
               </div>
               <div>
                 <p className="text-xs font-black uppercase tracking-widest text-[#1b4332]">{item.label}</p>
                 <p className="text-lg font-black text-[#081c15]">{item.value}</p>
               </div>
             </motion.div>
           ))}
        </div>
      </motion.div>

      {/* Industrial Innovation Section */}
      <section className="py-24 md:py-40 overflow-hidden wood-grain relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center">
            <motion.div 
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="relative"
            >
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#52b788]/20 rounded-full blur-3xl"></div>
              <h2 className="text-5xl md:text-7xl font-black text-[#081c15] leading-[0.9] tracking-tighter mb-8 md:mb-10">
                Precision <br /> 
                <span className="text-[#52b788]">Engineering</span> <br /> 
                in Timber.
              </h2>
              <p className="text-gray-900 text-lg md:text-xl leading-relaxed mb-8 md:mb-12 font-bold opacity-80">
                At Joloti Investments, we don't just supply wood; we provide the structural foundation for Malawi's future. Our AI-driven quality control ensures every plank meets international standards.
              </p>
              
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16"
              >
                {[
                  { icon: <Sparkles className="h-6 w-6 text-[#52b788]" />, title: t.hero.aiGrading, desc: t.hero.aiDesc || "Automated structural integrity analysis" },
                  { icon: <ShieldCheck className="h-6 w-6 text-[#52b788]" />, title: t.hero.sabsCompliant, desc: t.hero.sabsDesc || "Strict adherence to export standards" },
                  { icon: <MapPin className="h-6 w-6 text-[#52b788]" />, title: t.hero.digitalSupply, desc: t.hero.digitalDesc || "Real-time stock tracking via AI" },
                  { icon: <HardHat className="h-6 w-6 text-[#52b788]" />, title: t.hero.projectReady, desc: t.hero.projectDesc || "Custom sizes for mass industrial use" },
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    variants={itemVariants}
                    whileHover={{ scale: 1.02, backgroundColor: "#ffffff" }}
                    className="group p-6 md:p-8 rounded-[2rem] bg-white/50 border border-black/5 backdrop-blur-sm transition-all hover:shadow-2xl"
                  >
                    <div className="mb-6 bg-white w-12 h-12 rounded-xl flex items-center justify-center shadow-sm group-hover:bg-[#52b788] group-hover:text-white transition-colors">{item.icon}</div>
                    <h4 className="font-bold text-[#1b4332] text-xl mb-3">{item.title}</h4>
                    <p className="text-sm text-gray-800 font-bold leading-relaxed opacity-90">{item.desc}</p>
                  </motion.div>
                ))}
              </motion.div>

              <Link 
                to="/contact?type=engineering" 
                className="inline-flex items-center gap-6 bg-[#081c15] text-white px-8 md:px-10 py-4 md:py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-[#1b4332] transition-all transform hover:scale-105 shadow-xl shadow-[#081c15]/20"
              >
                <Terminal size={18} className="text-[#52b788]" />
                Contact Engineering Support
              </Link>
            </motion.div>
            
            <motion.div 
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="relative pt-12"
            >
              <div className="relative z-10 rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-[0_80px_160px_-40px_rgba(8,28,21,0.3)] border-4 md:border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1541604193435-22287d32c2c2?auto=format&fit=crop&q=80&w=1200" 
                  alt="Modern industrial timber processing facility showing high precision machinery" 
                  className="w-full h-auto object-cover" 
                />
              </div>
              <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-[#52b788] -z-0 rounded-[4rem] opacity-10 blur-3xl"></div>
              <motion.div 
                initial={{ rotate: -10, y: 50, opacity: 0 }}
                whileInView={{ rotate: 12, y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute -top-6 -right-6 md:-top-12 md:-right-12 z-20 bg-[#081c15] p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] shadow-2xl border border-white/20"
              >
                <div className="flex flex-col items-center">
                   <span className="text-4xl md:text-6xl font-black text-[#52b788] leading-none">100%</span>
                   <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] text-white mt-4">Malawian Owned</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Locations Section with Modern Map */}
      <section className="py-24 md:py-40 bg-[#081c15] text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-wood.png')] opacity-10 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          <motion.div 
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16 md:mb-24 max-w-3xl mx-auto"
          >
             <div className="inline-flex items-center gap-2 text-[#52b788] font-black uppercase tracking-[0.5em] text-[10px] mb-6">
                <MapPin size={14} /> Regional Network
             </div>
             <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-[1.1]">Strategic <br /> Supply Hubs.</h2>
             <p className="text-white/90 font-medium text-lg md:text-xl leading-relaxed">Strategically located from Mzuzu to Mzimba, ensuring immediate access to Malawi's most premium forestry reserves.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-16 items-start">
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-1 flex flex-col gap-4 md:gap-6"
            >
              {[
                { name: t.locations.luwinga, area: "Mzuzu North Industrial", icon: <MapPin /> },
                { name: t.locations.bishop, area: "Tchengautuwa Hub", icon: <MapPin /> },
                { name: t.locations.pa5, area: "Mzimba Distribution", icon: <MapPin /> },
                { name: t.locations.luwawa, area: "Primary Source Reserve", icon: <MapPin /> },
              ].map((loc, i) => (
                <motion.div 
                  key={i} 
                  variants={itemVariants}
                  whileHover={{ x: 10, backgroundColor: "rgba(255,255,255,0.1)" }}
                  className="group flex gap-6 items-center p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] bg-white/5 border border-white/5 transition-all cursor-pointer"
                >
                  <div className="bg-[#52b788] text-[#081c15] p-4 rounded-2xl group-hover:scale-110 transition-transform">
                    {loc.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-xl md:text-2xl group-hover:text-[#52b788] transition-colors">{loc.name}</h4>
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/80 mt-1">{loc.area}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            
            <motion.div 
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-2 relative h-[500px] md:h-[700px] rounded-[2.5rem] md:rounded-[4rem] overflow-hidden border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.5)]"
            >
               <InteractiveMap t={t} />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};