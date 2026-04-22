import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/copy';

export default function CorporatePage() {
    const { lang } = useLanguage();

    return (
        <div className="page-section container">
            <h1>{t(lang, 'corporateTitle')}</h1>
            <p>{t(lang, 'corporateDesc')}</p>

            <div className="card-grid">
                <div className="card">{t(lang, 'corporatePoint1')}</div>
                <div className="card">{t(lang, 'corporatePoint2')}</div>
                <div className="card">{t(lang, 'corporatePoint3')}</div>
            </div>
        </div>
    );
}
