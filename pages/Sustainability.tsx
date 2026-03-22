import React from 'react';
// Added missing Link import from react-router-dom
import { Link } from 'react-router-dom';
import { TranslationSchema } from '../types';
import { 
  TreePine, 
  Recycle, 
  Sprout, 
  ShieldCheck, 
  Users, 
  Droplets, 
  Globe, 
  ArrowRight,
  Leaf
} from 'lucide-react';

interface SustainabilityProps {
  t: TranslationSchema;
}

export const Sustainability: React.FC<SustainabilityProps> = ({ t }) => {
  const p = t.sustainabilityPage;

  const metrics = [
    { label: p.metrics.sites, value: "4", icon: <Globe className="h-6 w-6" /> },
    { label: p.metrics.legal, value: "100%", icon: <ShieldCheck className="h-6 w-6" /> },
    { label: p.metrics.species, value: "3", icon: <TreePine className="h-6 w-6" /> },
    { label: p.metrics.coverage, value: "40km+", icon: <Leaf className="h-6 w-6" /> },
  ];

  const pillars = [
    { 
      title: p.pillars.forestry.title, 
      desc: p.pillars.forestry.desc, 
      icon: <TreePine className="h-8 w-8 text-[#52b788]" />,
      img: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=800" 
    },
    { 
      title: p.pillars.waste.title, 
      desc: p.pillars.waste.desc, 
      icon: <Recycle className="h-8 w-8 text-[#52b788]" />,
      img: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800"
    },
    { 
      title: p.pillars.reforestation.title, 
      desc: p.pillars.reforestation.desc, 
      icon: <Sprout className="h-8 w-8 text-[#52b788]" />,
      img: "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?auto=format&fit=crop&q=80&w=800"
    },
    { 
      title: p.pillars.legal.title, 
      desc: p.pillars.legal.desc, 
      icon: <ShieldCheck className="h-8 w-8 text-[#52b788]" />,
      img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800"
    },
    { 
      title: p.pillars.community.title, 
      desc: p.pillars.community.desc, 
      icon: <Users className="h-8 w-8 text-[#52b788]" />,
      img: "https://images.unsplash.com/photo-1542601906990-b4d3fb852ba3?auto=format&fit=crop&q=80&w=800"
    },
    { 
      title: p.pillars.stewardship.title, 
      desc: p.pillars.stewardship.desc, 
      icon: <Droplets className="h-8 w-8 text-[#52b788]" />,
      img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800"
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Immersive Header */}
      <section className="relative py-48 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=2000" 
            alt="Forest canopy" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#081c15]/90 via-[#081c15]/70 to-white"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-8 relative z-10 text-center">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            {p.title}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
            {p.subtitle}
          </p>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-20 -mt-32 relative z-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((m, i) => (
              <div key={i} className="bg-white rounded-[2.5rem] p-10 shadow-[0_48px_100px_-24px_rgba(8,28,21,0.15)] border border-gray-50 flex flex-col items-center text-center group hover:-translate-y-4 transition-all duration-700">
                <div className="bg-[#f0f9f1] p-5 rounded-2xl text-[#52b788] mb-6 group-hover:bg-[#52b788] group-hover:text-white transition-colors">
                  {m.icon}
                </div>
                <div className="text-5xl font-black text-[#081c15] mb-2 tracking-tighter">{m.value}</div>
                <div className="text-[10px] font-black uppercase tracking-widest text-[#52b788]">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars Grid */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {pillars.map((pillar, i) => (
              <div key={i} className="flex flex-col rounded-[3.5rem] bg-gray-50 overflow-hidden border border-gray-100 group hover:bg-white hover:shadow-2xl transition-all duration-700">
                <div className="h-64 overflow-hidden relative">
                  <img src={pillar.img} alt={pillar.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100" />
                  <div className="absolute inset-0 bg-[#081c15]/20"></div>
                </div>
                <div className="p-12 flex flex-col flex-grow">
                  <div className="mb-8">{pillar.icon}</div>
                  <h3 className="text-2xl font-black text-[#081c15] mb-6 tracking-tight">{pillar.title}</h3>
                  <p className="text-gray-500 font-medium leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promise CTA */}
      <section className="py-40 bg-[#081c15] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#52b788_1px,transparent_1px),linear-gradient(to_bottom,#52b788_1px,transparent_1px)] [background-size:100px_100px]"></div>
        </div>
        
        <div className="max-w-5xl mx-auto px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-2xl text-[#52b788] text-xs font-black uppercase tracking-widest mb-12">
            <ShieldCheck size={18} /> {p.promiseTitle}
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-12 leading-[1.1]">
            Timber that's good for your projects and <span className="text-[#52b788]">good for the planet.</span>
          </h2>
          <p className="text-white/90 text-xl font-medium leading-relaxed mb-16 max-w-3xl mx-auto">
            {p.promiseText}
          </p>
          <Link to="/contact" className="px-12 py-6 bg-[#52b788] text-[#081c15] rounded-2xl font-black uppercase tracking-widest hover:bg-white transition-all inline-flex items-center gap-4">
            Join Our Mission <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};