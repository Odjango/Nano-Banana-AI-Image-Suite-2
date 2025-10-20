import React, { useState, useEffect, createContext, useContext, useRef } from 'react';
import { Feature, Language, FeatureConfig } from './types';
import { TRANSLATIONS, FEATURES_CONFIG } from './constants';
import FeatureModal from './components/FeatureModal';

// Language Context
const LanguageContext = createContext<{ lang: Language; t: (typeof TRANSLATIONS)['en']; changeLang: (newLang: Language) => void }>({
  lang: 'ar',
  t: TRANSLATIONS.ar,
  changeLang: () => {},
});

const useI18n = () => useContext(LanguageContext);

const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('ar');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const changeLang = (newLang: Language) => {
    setLang(newLang);
  };

  const value = { lang, t: TRANSLATIONS[lang], changeLang };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};


// Header Component
const Header: React.FC = () => {
  const { lang, t, changeLang } = useI18n();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const languages: { [key in Language]: string } = {
    en: 'English',
    ar: 'العربية',
    fr: 'Français',
    es: 'Español'
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);


  return (
    <header className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold text-black dark:text-white">
          {t.appTitle}
        </h1>
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="px-4 py-2 text-sm font-semibold border border-gray-300 dark:border-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors flex items-center"
          >
            {languages[lang]}
            <svg className="w-4 h-4 ms-2" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
            </svg>
          </button>
          {isDropdownOpen && (
            <div className="absolute end-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-md shadow-lg z-20 border dark:border-gray-700">
              <ul className="py-1">
                {(Object.keys(languages) as Language[]).map((key) => (
                  <li key={key}>
                    <button
                      onClick={() => {
                        changeLang(key);
                        setIsDropdownOpen(false);
                      }}
                      className="w-full text-start block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      {languages[key]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

// Feature Card Component
interface FeatureCardProps {
  config: FeatureConfig;
  onClick: () => void;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ config, onClick }) => {
  const { t } = useI18n();
  const { id, icon: Icon } = config;
  const content = t.features[id];

  return (
    <div className="group relative rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden transform hover:-translate-y-1">
        <div className="absolute inset-0 bg-gray-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="relative p-6 sm:p-8 flex flex-col h-full">
            <div className="mb-4">
                <Icon className="w-10 h-10 text-gray-800 dark:text-gray-200" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-black dark:text-white">{content.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm flex-grow">{content.description}</p>
            <button onClick={onClick} className="mt-6 self-start text-sm font-semibold text-white bg-black group-hover:bg-gray-800 dark:text-black dark:bg-white dark:group-hover:bg-gray-200 rounded-full px-5 py-2.5 transition-colors duration-300">
                {content.button}
            </button>
        </div>
    </div>
  );
};

// Main App Component
const App: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<Feature | null>(null);
  
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gray-100 dark:bg-black">
        <Header />
        <main className="py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {FEATURES_CONFIG.map((config) => (
                <FeatureCard 
                  key={config.id} 
                  config={config} 
                  onClick={() => setActiveFeature(config.id)}
                />
              ))}
            </div>
          </div>
        </main>
      </div>
      <LanguageContext.Consumer>
        {({ lang }) => (
            activeFeature && (
                <FeatureModal 
                    feature={activeFeature} 
                    lang={lang} 
                    onClose={() => setActiveFeature(null)} 
                />
            )
        )}
      </LanguageContext.Consumer>
    </LanguageProvider>
  );
};

export default App;
