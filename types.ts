export type Locale = 'en' | 'ny' | 'tum' | 'yao' | 'fr' | 'es';

export interface TranslationSchema {
  nav: {
    home: string;
    products: string;
    resources: string;
    services: string;
    sustainability: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  products: {
    title: string;
    tagline: string;
    categories: {
      hardwood: string;
      softwood: string;
      panels: string;
      laminated: string;
      cladding: string;
      decking: string;
    };
    description: string;
    technicalSpecs: string;
    downloadDatasheet: string;
    getQuote: string;
    whatsappTemplate: string;
    bulkDiscounts: string;
    woodTypes: {
      pine: string;
      bluegum: string;
      gmelina: string;
    };
    imageAlts: {
      pine: string;
      bluegum: string;
      gmelina: string;
      panels: string;
      laminated: string;
      cladding: string;
      decking: string;
    };
    specLabels: {
      density: string;
      moisture: string;
      strength: string;
      certifications: string;
      expand: string;
    };
  };
  ai: {
    assistantTitle: string;
    welcomeMessage: string;
    inputPlaceholder: string;
    analyzeTitle: string;
    analyzeDesc: string;
    dropImage: string;
    analyzing: string;
    resultTitle: string;
  };
  locations: {
    title: string;
    luwinga: string;
    bishop: string;
    pa5: string;
    luwawa: string;
    distFromMzuzu: string;
  };
  contact: {
    title: string;
    formName: string;
    formEmail: string;
    formMessage: string;
    formSubmit: string;
    salesInquiries: string;
    whatsappRose: string;
  };
  resourcesPage: {
    technicalLibrary: string;
    datasheetDesc: string;
    downloadPdf: string;
  };
  sustainabilityPage: {
    title: string;
    subtitle: string;
    promiseTitle: string;
    promiseText: string;
    metrics: {
      sites: string;
      legal: string;
      species: string;
      coverage: string;
    };
    pillars: {
      forestry: { title: string; desc: string };
      waste: { title: string; desc: string };
      reforestation: { title: string; desc: string };
      legal: { title: string; desc: string };
      community: { title: string; desc: string };
      stewardship: { title: string; desc: string };
    };
  };
}