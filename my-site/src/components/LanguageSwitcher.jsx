import { useLanguage } from '../context/LanguageContext';

export default function LanguageSwitcher() {
    const { lang, setLang } = useLanguage();

    return (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button onClick={() => setLang('zh')} aria-pressed={lang === 'zh'}>中文</button>
            <button onClick={() => setLang('en')} aria-pressed={lang === 'en'}>EN</button>
            <button onClick={() => setLang('ja')} aria-pressed={lang === 'ja'}>日本語</button>
        </div>
    );
}
