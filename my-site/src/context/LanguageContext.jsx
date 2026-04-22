import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
    const [lang, setLangState] = useState('zh');

    useEffect(() => {
        const saved = localStorage.getItem('lang');
        if (saved === 'zh' || saved === 'en' || saved === 'ja') {
            setLangState(saved);
        }
    }, []);

    const setLang = (nextLang) => {
        setLangState(nextLang);
        localStorage.setItem('lang', nextLang);
    };

    const value = useMemo(() => ({ lang, setLang }), [lang]);

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
    return ctx;
}
