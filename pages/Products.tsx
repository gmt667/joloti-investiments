import React, { useState, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TranslationSchema } from '../types';
import { 
  Search, 
  Download, 
  CheckCircle2, 
  MessageCircle, 
  Sparkles, 
  Ruler, 
  Droplets, 
  Weight, 
  Award, 
  ArrowRight,
  ShieldCheck,
  Scale,
  X,
  Layers
} from 'lucide-react';
import { TimberAnalyzer } from '../components/TimberAnalyzer';
import { InteractiveMap } from '../components/InteractiveMap';

interface ProductsProps {
  t: TranslationSchema;
  onAskAI: (product: any) => void;
}

export const Products: React.FC<ProductsProps> = ({ t, onAskAI }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  const searchRef = useRef<HTMLInputElement>(null);

  const categories = Object.keys(t.products.categories) as Array<keyof TranslationSchema['products']['categories']>;
  
  const products = useMemo(() => [
    { 
      id: 'pine-1', 
      name: t.products.woodTypes.pine, 
      series: 'Series 700 Structural',
      size: '25mm x 150mm', 
      wood: 'Softwood', 
      cat: 'softwood', 
      image: '/ply-shield.jpg', 
      alt: t.products.imageAlts.pine, 
      features: ['Kiln Dried (10-14% MC)', 'S7 Structural Grade', 'Sustainable Forest Source'],
      specs: { density: '450 - 520 kg/m³', moisture: '12% - 14%', strength: '80 - 95 MPa', certs: ['FSC Certified', 'SABS S7'] }
    },
    { 
      id: 'bluegum-1', 
      name: t.products.woodTypes.bluegum, 
      series: 'Heavy Duty Structural Beam',
      size: '50mm x 200mm', 
      wood: 'Hardwood', 
      cat: 'hardwood', 
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800', 
      alt: t.products.imageAlts.bluegum, 
      features: ['High Density Core', 'Marine Grade Bonded', 'Enhanced Weather Resistance'],
      specs: { density: '750 - 950 kg/m³', moisture: '15% - 18%', strength: '120 - 145 MPa', certs: ['Heavy Structural', 'Termite Shield'] }
    },
    { 
      id: 'gmelina-1', 
      name: t.products.woodTypes.gmelina, 
      series: 'Premium Furniture Select',
      size: '19mm x 100mm', 
      wood: 'Hardwood', 
      cat: 'hardwood', 
      image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800', 
      alt: t.products.imageAlts.gmelina, 
      features: ['Furniture Grade A', 'Superior Grain Clarity', 'Smooth Planed All Round'],
      specs: { density: '400 - 480 kg/m³', moisture: '10% - 12%', strength: '70 - 85 MPa', certs: ['Clear Grade', 'Kiln Dried'] }
    },
    { 
      id: 'panel-1', 
      name: 'Structural Ply-Shield', 
      series: 'Marine WBP Bonded',
      size: '1200mm x 2400mm', 
      wood: 'Panel', 
      cat: 'panels', 
      image: '/ply-shield.jpg', 
      alt: t.products.imageAlts.panels, 
      features: ['WBP External Resin', 'Multi-Ply Stability', 'Sanded Grade BB/CC'],
      specs: { density: '520 kg/m³', moisture: '8% - 12%', strength: 'High Flexural Modulus', certs: ['EN314-2 Class 3', 'WBP Standards'] }
    }
  ], [t]);

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'all' || p.cat === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.series.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.wood.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSearchTrigger = (e?: React.FormEvent) => {
    e?.preventDefault();
    setSearchQuery(searchInput);
  };

  const clearSearch = () => {
    setSearchInput('');
    setSearchQuery('');
    searchRef.current?.focus();
  };

  const handleWhatsApp = (product: any) => {
    const phone = "265991881686";
    const text = t.products.whatsappTemplate
      .replace('{product}', product.name)
      .replace('{size}', product.size);
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleDownload = (p: any) => {
    const content = `JOLOTI INVESTMENTS CO. - ${p.name.toUpperCase()}\n-----------------------------------------------\nSeries: ${p.series}\nProfile: ${p.size}\nDensity: ${p.specs.density}\nStrength: ${p.specs.strength}\nCertifications: ${p.specs.certs.join(', ')}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Joloti_Spec_${p.name.replace(/\s+/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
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
    <div className="bg-[#fdfaf6] min-h-screen pb-40 relative wood-grain">
      {/* Premium Header Section */}
      <section className="bg-[#081c15] pt-40 md:pt-56 pb-24 md:pb-48 relative overflow-hidden">
        {/* Animated Grid Overlay & Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/products-hero.png" 
            alt="Premium timber logs inventory" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081c15] via-[#081c15]/80 to-[#081c15]/40"></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#52b788_1px,transparent_1px),linear-gradient(to_bottom,#52b788_1px,transparent_1px)] [background-size:80px_80px] opacity-10"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6 md:gap-8 text-center items-center"
          >
            <div className="flex items-center gap-4 md:gap-6">
              <div className="h-px w-10 md:w-16 bg-[#52b788]/30"></div>
              <span className="text-[#52b788] text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] whitespace-nowrap">Inventory of Excellence</span>
              <div className="h-px w-10 md:w-16 bg-[#52b788]/30"></div>
            </div>
            
            <div className="max-w-4xl space-y-4 md:space-y-6">
              <h1 className="text-4xl md:text-8xl font-black text-white tracking-tighter leading-tight md:leading-[0.9]">
                {t.products.title}
              </h1>
              <p className="text-white/90 max-w-3xl mx-auto text-base md:text-xl font-medium leading-relaxed">
                {t.products.tagline}
              </p>
            </div>
          </motion.div>
        </div>
        
        {/* Architectural Design Element */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 right-0 p-10 opacity-5 hidden lg:block translate-y-20"
        >
           <Layers size={400} className="text-[#52b788]" />
        </motion.div>
      </section>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 -mt-12 md:-mt-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-16">
          
          {/* Catalog Matrix */}
          <div className="lg:col-span-3 space-y-12 md:space-y-16">
            
            {/* Professional Control Bar */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#081c15] rounded-[2rem] shadow-2xl border border-[#52b788]/20 p-6 md:p-8 flex flex-col xl:flex-row items-center gap-6 md:gap-8 transition-all duration-700 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#52b788]/10 blur-[80px] -mr-32 -mt-32"></div>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-3 flex-1 relative z-10">
                <button 
                  onClick={() => setActiveCategory('all')} 
                  className={`px-6 py-3.5 rounded-xl text-[10px] md:text-[11px] font-black uppercase tracking-widest transition-all duration-300 ${
                    activeCategory === 'all' ? 'bg-[#52b788] text-[#081c15] shadow-[0_0_20px_rgba(82,183,136,0.3)]' : 'bg-white/5 text-white/90 hover:text-white hover:bg-white/10 border border-white/5'
                  }`}
                >
                  Global Inventory
                </button>
                {categories.map(cat => (
                  <button 
                    key={cat} 
                    onClick={() => setActiveCategory(cat)} 
                    className={`px-6 py-3.5 rounded-xl text-[10px] md:text-[11px] font-black uppercase tracking-widest transition-all duration-300 ${
                      activeCategory === cat ? 'bg-[#52b788] text-[#081c15] shadow-[0_0_20px_rgba(82,183,136,0.3)]' : 'bg-white/5 text-white/90 hover:text-white hover:bg-white/10 border border-white/5'
                    }`}
                  >
                    {t.products.categories[cat]}
                  </button>
                ))}
              </div>

              {/* Functional Search Bar */}
              <form onSubmit={handleSearchTrigger} className="relative w-full xl:w-[450px] z-10">
                <div className="flex items-center bg-[#1b4332]/50 border border-[#52b788]/20 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-[#52b788] focus-within:border-transparent focus-within:bg-[#1b4332] transition-all duration-300 p-1.5 backdrop-blur-md">
                  <div className="pl-5 text-[#52b788]">
                    <Search className="h-5 w-5" />
                  </div>
                  <input 
                    ref={searchRef}
                    type="text" 
                    value={searchInput} 
                    onChange={(e) => setSearchInput(e.target.value)} 
                    placeholder="Search properties..." 
                    className="flex-1 pl-4 pr-3 py-4 text-xs md:text-sm font-bold text-white placeholder-white/80 outline-none bg-transparent" 
                  />
                  {searchInput && (
                    <button 
                      type="button"
                      onClick={clearSearch}
                      className="p-2 text-white/80 hover:text-[#52b788] transition-colors"
                    >
                      <X size={18} />
                    </button>
                  )}
                  <button 
                    type="submit"
                    className="bg-[#52b788] text-[#081c15] px-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] rounded-xl hover:bg-[#40916c] transition-all shadow-lg"
                  >
                    Filter
                  </button>
                </div>
              </form>
            </motion.div>

            {/* Product Matrix Grid */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"
            >
              {filteredProducts.length > 0 ? filteredProducts.map((p) => (
                <motion.div 
                  key={p.id} 
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className="group flex flex-col bg-white rounded-3xl border border-gray-100 overflow-hidden transition-all duration-500 hover:shadow-2xl"
                >
                  {/* Cinematic Image Frame */}
                  <div className="h-64 md:h-[400px] relative overflow-hidden bg-gray-100">
                    <img 
                      src={p.image} 
                      alt={p.alt} 
                      className="w-full h-full object-cover transition-all duration-[2s] group-hover:scale-105" 
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#081c15]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    {/* Floating Info Labels */}
                    <div className="absolute top-6 left-6 flex flex-col gap-2">
                      <div className="bg-[#081c15]/90 backdrop-blur-xl text-white px-4 py-2 rounded-full text-[8px] md:text-[9px] font-black uppercase tracking-[0.3em] shadow-lg border border-white/10">
                        {p.wood}
                      </div>
                      <div className="bg-[#52b788] text-[#081c15] px-4 py-2 rounded-full text-[8px] md:text-[9px] font-black uppercase tracking-[0.3em] shadow-lg">
                        {p.series}
                      </div>
                    </div>

                    {/* Technical Spec Download Overlay */}
                    <button 
                      onClick={() => handleDownload(p)}
                      className="absolute bottom-6 right-6 h-12 w-12 md:h-16 md:w-16 bg-white rounded-2xl flex items-center justify-center text-[#081c15] shadow-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#52b788] hover:scale-110"
                    >
                      <Download size={20} />
                    </button>
                  </div>
                  
                  {/* Content Detail Panel */}
                  <div className="p-8 md:p-12 flex flex-col flex-grow relative">
                    <div className="mb-6 md:mb-8 relative z-10">
                      <div className="flex items-center gap-2 mb-3">
                        <Layers size={12} className="text-[#52b788]/60" />
                        <span className="text-[9px] font-black text-[#52b788] uppercase tracking-[0.4em]">Structural Inventory</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-black text-[#081c15] tracking-tighter leading-tight mb-4 group-hover:text-[#1b4332] transition-colors">{p.name}</h3>
                      <div className="flex items-center gap-3 text-gray-500 font-bold text-xs md:text-sm">
                        <div className="bg-gray-50 p-2 rounded-lg">
                          <Ruler size={14} className="text-[#52b788]" />
                        </div>
                        <span className="tracking-tight text-gray-900">Profile: {p.size}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mb-8 relative z-10">
                      {p.features.map((f, i) => (
                        <div key={i} className="flex items-center gap-3 text-xs md:text-sm font-bold text-gray-800 opacity-80">
                          <CheckCircle2 size={16} className="text-[#52b788] shrink-0" /> {f}
                        </div>
                      ))}
                    </div>

                    {/* Industrial Performance Matrix */}
                    <div className="bg-[#f8f9fa] rounded-2xl p-6 mb-8 border border-gray-100 grid grid-cols-2 gap-6 relative z-10">
                       <div className="space-y-1">
                          <div className="text-[8px] font-black text-gray-500 uppercase tracking-widest">
                             {t.products.specLabels.density}
                          </div>
                          <p className="text-sm md:text-base font-black text-[#081c15] tracking-tight">{p.specs.density}</p>
                       </div>
                       <div className="space-y-1">
                          <div className="text-[8px] font-black text-gray-500 uppercase tracking-widest">
                             {t.products.specLabels.moisture}
                          </div>
                          <p className="text-sm md:text-base font-black text-[#081c15] tracking-tight">{p.specs.moisture}</p>
                       </div>
                       <div className="space-y-1">
                          <div className="text-[8px] font-black text-gray-500 uppercase tracking-widest">
                             Strength
                          </div>
                          <p className="text-sm md:text-base font-black text-[#081c15] tracking-tight">{p.specs.strength}</p>
                       </div>
                       <div className="space-y-1">
                          <div className="text-[8px] font-black text-gray-500 uppercase tracking-widest">
                             Status
                          </div>
                          <p className="text-sm md:text-base font-black text-[#52b788] tracking-tight italic">Certified</p>
                       </div>
                    </div>

                    {/* Corporate Action Stack */}
                    <div className="mt-auto space-y-3 relative z-10">
                      <motion.button 
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleWhatsApp(p)} 
                        className="w-full py-5 bg-[#081c15] text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-xl flex items-center justify-center gap-3 hover:bg-[#1b4332] transition-all shadow-md"
                      >
                        <MessageCircle size={18} className="text-[#52b788]" /> Commercial Quote
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )) : (
                <div className="col-span-full py-32 text-center">
                  <div className="bg-gray-50 h-24 w-24 rounded-full flex items-center justify-center mx-auto mb-8">
                    <Search className="h-10 w-10 text-gray-200" />
                  </div>
                  <h3 className="text-3xl font-black text-[#081c15] mb-4 tracking-tighter">Specimen Not Found</h3>
                  <p className="text-gray-800 font-bold max-w-xl mx-auto text-base md:text-lg leading-relaxed opacity-90">
                    Our current inventory does not contain structural matches for "{searchQuery}".
                  </p>
                  <button onClick={clearSearch} className="mt-8 text-[#52b788] font-black uppercase tracking-widest text-[10px] hover:text-[#081c15] transition-colors">
                    Refresh Catalog
                  </button>
                </div>
              )}
            </motion.div>
          </div>

          {/* Corporate Sidebar (Refined) */}
          <div className="lg:col-span-1 flex flex-col gap-10">
            
            <motion.div 
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <TimberAnalyzer t={t} />
            </motion.div>
            
            <motion.div 
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-[#081c15] p-10 rounded-3xl text-white border border-white/5 relative overflow-hidden group shadow-xl"
            >
               <div className="absolute top-0 right-0 w-64 h-64 bg-[#52b788]/10 blur-[80px] -mr-32 -mt-32"></div>
               <div className="relative z-10">
                 <div className="bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 border border-white/10">
                   <ShieldCheck size={28} className="text-[#52b788]" />
                 </div>
                 <h3 className="text-2xl font-black mb-4 leading-tight tracking-tighter uppercase">Structural Integrity.</h3>
                 <p className="text-white/90 text-sm md:text-base font-bold leading-relaxed mb-10">
                    Every batch is stress-tested. Industrial S7 grading is our export baseline.
                 </p>
                 <Link to="/contact?type=engineering" className="inline-flex items-center gap-4 text-[#52b788] text-[10px] font-black uppercase tracking-widest group/btn transition-all">
                   Technical Hub <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform" />
                 </Link>
               </div>
            </motion.div>

            <motion.div 
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="p-10 rounded-3xl bg-white border border-gray-100 shadow-sm relative overflow-hidden"
            >
               <div className="flex items-center gap-3 mb-10 relative z-10">
                 <div className="h-2 w-2 bg-[#52b788] rounded-full animate-pulse"></div>
                 <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500">Regional Load Feed</span>
               </div>
               
               <div className="space-y-8 relative z-10">
                 <div className="space-y-3">
                   <div className="flex justify-between items-end">
                     <p className="text-xs font-black text-[#081c15] tracking-tight">S7 Pine Stock</p>
                     <span className="text-[8px] font-black text-[#52b788] uppercase tracking-widest">Optimal</span>
                   </div>
                   <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden border border-gray-100">
                     <div className="h-full bg-[#52b788] w-[94%] rounded-full"></div>
                   </div>
                 </div>

                 <div className="space-y-3">
                   <div className="flex justify-between items-end">
                     <p className="text-xs font-black text-[#081c15] tracking-tight">Eucalyptus Beams</p>
                     <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Active</span>
                   </div>
                   <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden border border-gray-100">
                     <div className="h-full bg-gray-300 w-[68%] rounded-full"></div>
                   </div>
                 </div>
                 
                 <div className="pt-6">
                   <p className="text-[10px] text-gray-500 font-bold leading-relaxed italic opacity-90">"Real-time data synced via AI."</p>
                 </div>
               </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Modern Distribution Map Section */}
      <motion.section 
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 sm:px-12 mt-24 md:mt-40 mb-20"
      >
        <div className="bg-[#081c15] rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-2xl relative border border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 md:p-20 flex flex-col justify-center relative z-10">
              <div className="bg-[#52b788]/10 text-[#52b788] px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] mb-8 inline-block w-fit border border-[#52b788]/20">
                Logistics & Supply
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight mb-8">
                Regional <br />Supply Hubs.
              </h2>
              <p className="text-white/90 text-base md:text-xl font-medium leading-relaxed mb-12 max-w-lg">
                Our distribution intelligence is powered by real-time logistics data. Find your nearest hub strategically located near Malawi's primary forest reserves.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <p className="text-2xl font-black text-white">4 Main</p>
                  <p className="text-[10px] text-[#52b788] font-black uppercase tracking-widest">Active Hubs</p>
                </div>
                <div className="space-y-2">
                  <p className="text-2xl font-black text-white">24/7</p>
                  <p className="text-[10px] text-[#52b788] font-black uppercase tracking-widest">Digital Dispatch</p>
                </div>
              </div>
            </div>
            
            <div className="h-[500px] lg:h-auto relative">
              <InteractiveMap t={t} />
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};