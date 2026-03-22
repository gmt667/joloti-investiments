
import React from 'react';
import { Locale } from '../types';

interface LanguageSelectorProps {
  currentLocale: Locale;
  setLocale: (locale: Locale) => void;
}

const languages: { code: Locale; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'ny', label: 'Chichewa', flag: '🇲🇼' },
  { code: 'tum', label: 'Tumbuka', flag: '🇲🇼' },
  { code: 'yao', label: 'Yao', flag: '🇲🇼' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
];

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ currentLocale, setLocale }) => {
  return (
    <div className="relative inline-block text-left group">
      <button className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 transition-colors border border-white/20">
        <span className="text-lg">{languages.find(l => l.code === currentLocale)?.flag}</span>
        <span className="text-sm font-medium uppercase">{currentLocale}</span>
      </button>
      
      <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
        <div className="py-1" role="menu">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLocale(lang.code)}
              className={`${
                currentLocale === lang.code ? 'bg-gray-100 text-gray-900' : 'text-gray-700'
              } flex w-full items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50 transition-colors`}
              role="menuitem"
            >
              <span className="text-lg">{lang.flag}</span>
              <span>{lang.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
