import React from 'react';
// Fixed: Verified Link import from react-router-dom
import { Link } from 'react-router-dom';
import { TranslationSchema } from '../types';
import { FileText, Download, BookOpen, Ruler, TreePine, ShieldCheck, Layers, HardHat } from 'lucide-react';

interface ResourcesProps {
  t: TranslationSchema;
}

export const Resources: React.FC<ResourcesProps> = ({ t }) => {
  
  // Simulated localized datasheet download
  const handleDownload = (itemTitle: string, category: string) => {
    const technicalContent = `
JOLOTI INVESTMENTS CO. - TECHNICAL DATASHEET
---------------------------------------------
Document: ${itemTitle}
Category: ${category}
Language: ${document.documentElement.lang}
Date Generated: ${new Date().toLocaleDateString()}

TECHNICAL SPECIFICATIONS:
- Structural Grade: S7 Compliance
- Kiln Drying Process: Automated Controlled Kiln (10-14% MC)
- Density Variance: +/- 5%
- Bending Strength: Certified for Load Bearing
- Sustainability: Harvested from Managed Malawi Forest Reserves

Certifications: 
- Forestry Standard Malawi
- SABS Equivalent Quality Assurance

Disclaimer: This is a generated technical specification for procurement estimation purposes.
    `.trim();

    const blob = new Blob([technicalContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Joloti_Datasheet_${itemTitle.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const resourceCategories = [
    {
      title: t.products.categories.softwood,
      icon: <TreePine className="text-[#52b788]" />,
      items: [
        { title: `${t.products.woodTypes.pine} - S7 Structural`, size: '1.2 MB' },
        { title: `${t.products.woodTypes.pine} - Industrial Grade`, size: '1.1 MB' },
        { title: `${t.products.woodTypes.pine} - Kiln Dried Planks`, size: '0.9 MB' },
      ]
    },
    {
      title: t.products.categories.hardwood,
      icon: <ShieldCheck className="text-[#52b788]" />,
      items: [
        { title: `${t.products.woodTypes.bluegum} - Heavy Structural Beams`, size: '1.5 MB' },
        { title: `${t.products.woodTypes.gmelina} - Furniture Clear Grade`, size: '1.4 MB' },
        { title: `${t.products.woodTypes.bluegum} - Treated Poles`, size: '1.3 MB' },
      ]
    },
    {
      title: t.products.categories.panels,
      icon: <Layers className="text-[#52b788]" />,
      items: [
        { title: 'Pine Plywood - WBP Grade', size: '2.1 MB' },
        { title: 'Laminated Pine Shelving', size: '1.8 MB' },
        { title: 'Blockboard Specifications', size: '1.6 MB' },
      ]
    },
    {
      title: t.products.categories.laminated,
      icon: <BookOpen className="text-[#52b788]" />,
      items: [
        { title: 'Glulam Beams Structural Data', size: '2.5 MB' },
        { title: 'Finger Jointed Planks', size: '2.0 MB' },
      ]
    },
    {
      title: t.products.categories.decking,
      icon: <HardHat className="text-[#52b788]" />,
      items: [
        { title: 'Anti-Slip Decking Profiles', size: '1.7 MB' },
        { title: 'Landscaping Sleepers', size: '1.5 MB' },
      ]
    },
    {
      title: t.products.categories.cladding,
      icon: <Ruler className="text-[#52b788]" />,
      items: [
        { title: 'Exterior Timber Cladding', size: '1.9 MB' },
        { title: 'Interior Timber Tongue & Groove', size: '1.8 MB' },
      ]
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Header */}
      <div className="bg-[#1b4332] py-24 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#52b788]/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-[#d8f3dc] text-[10px] font-bold uppercase tracking-widest mb-6">
            Technical Support
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">{t.resourcesPage.technicalLibrary}</h1>
          <p className="text-[#d8f3dc] text-lg max-w-2xl mx-auto">{t.resourcesPage.datasheetDesc}</p>
        </div>
      </div>

      {/* Resource Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resourceCategories.map((cat, idx) => (
            <div key={idx} className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-8 hover:shadow-xl transition-all group flex flex-col">
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-[#d8f3dc] p-3 rounded-2xl group-hover:bg-[#52b788] group-hover:text-white transition-colors duration-300">
                  {React.cloneElement(cat.icon as React.ReactElement<any>, { className: 'h-6 w-6' })}
                </div>
                <h2 className="text-xl font-bold text-[#1b4332]">{cat.title}</h2>
              </div>
              
              <div className="space-y-4 flex-grow">
                {cat.items.map((item, i) => (
                  <div key={i} className="flex flex-col p-4 rounded-2xl bg-gray-50 border border-transparent hover:border-[#52b788] hover:bg-white transition-all">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-gray-900 text-xs leading-tight">{item.title}</h3>
                      <span className="text-[10px] text-gray-400 font-bold tracking-wider uppercase ml-4">{item.size}</span>
                    </div>
                    <p className="text-[10px] text-gray-500 mb-4 uppercase font-bold tracking-widest">Type: PDF / Technical Specs</p>
                    <button 
                      onClick={() => handleDownload(item.title, cat.title)}
                      className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#1b4332] hover:text-[#52b788] transition-colors"
                    >
                      <Download size={14} className="text-[#52b788]" />
                      {t.resourcesPage.downloadPdf}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Support CTA */}
        <div className="mt-20 p-12 rounded-[3rem] bg-[#081c15] text-white flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#1b4332] rounded-full -ml-32 -mt-32 blur-3xl opacity-50"></div>
          <div className="space-y-4 text-center lg:text-left relative z-10 max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight">Custom Specifications Required?</h2>
            <p className="text-gray-400 text-lg leading-relaxed">Our technical team provides customized structural calculations and project-specific technical data for large scale construction projects.</p>
          </div>
          <div className="relative z-10">
            <Link 
              to="/contact?type=engineering"
              className="px-10 py-5 bg-[#52b788] text-white font-bold rounded-2xl hover:bg-[#40916c] transition-all flex items-center gap-3 shadow-xl hover:scale-105 active:scale-95 whitespace-nowrap"
            >
              Contact Engineering <FileText size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};