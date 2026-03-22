import React, { useState, useEffect } from 'react';
// Fixed: Corrected HashRouter, Routes, Route, and useLocation imports from react-router-dom
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Locale } from './types';
import { translations } from './translations';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { Resources } from './pages/Resources';
import { Contact } from './pages/Contact';
import { Sustainability } from './pages/Sustainability';
import { AIChatbot } from './components/AIChatbot';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [locale, setLocale] = useState<Locale>(() => {
    const saved = localStorage.getItem('joloti_locale') as Locale;
    if (saved && translations[saved]) return saved;
    
    // Auto detection
    const browserLang = navigator.language.split('-')[0];
    if (browserLang === 'fr') return 'fr';
    if (browserLang === 'es') return 'es';
    
    return 'en';
  });

  const [aiContextProduct, setAiContextProduct] = useState<any>(null);

  const t = translations[locale];

  useEffect(() => {
    localStorage.setItem('joloti_locale', locale);
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <HashRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen relative">
        <Header t={t} currentLocale={locale} setLocale={setLocale} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home t={t} />} />
            <Route 
              path="/products" 
              element={<Products t={t} onAskAI={(product) => setAiContextProduct(product)} />} 
            />
            <Route path="/resources" element={<Resources t={t} />} />
            <Route path="/contact" element={<Contact t={t} />} />
            <Route path="/sustainability" element={<Sustainability t={t} />} />
          </Routes>
        </main>
        <Footer t={t} />
        <AIChatbot 
          t={t} 
          locale={locale} 
          contextProduct={aiContextProduct} 
          onClearContext={() => setAiContextProduct(null)} 
        />
      </div>
    </HashRouter>
  );
};

export default App;