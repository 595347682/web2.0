import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/copy';

export default function TourPage() {
    const { lang } = useLanguage();

    return (
        <div className="page-section container">
            <h1>{t(lang, 'tourTitle')}</h1>
            <p>{t(lang, 'tourDesc')}</p>

            <div className="card-grid">
                <div className="card">Company Visit 1</div>
                <div className="card">Company Visit 2</div>
            </div>
        </div>
    );
}
