import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/copy';

export default function StartupPage() {
    const { lang } = useLanguage();

    return (
        <div className="page-section container">
            <h1>{t(lang, 'startupTitle')}</h1>
            <p>{t(lang, 'startupDesc')}</p>

            <div className="card-grid">
                <div className="card">{t(lang, 'startupPoint1')}</div>
                <div className="card">{t(lang, 'startupPoint2')}</div>
                <div className="card">{t(lang, 'startupPoint3')}</div>
            </div>
        </div>
    );
}
