import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/copy';

const reportList = [
    { title: 'Report A', date: '2026-03-01' },
    { title: 'Report B', date: '2026-03-20' },
];

export default function ReportPage() {
    const { lang } = useLanguage();

    return (
        <div className="page-section container">
            <h1>{t(lang, 'reportTitle')}</h1>
            <p>{t(lang, 'reportDesc')}</p>

            <h2>{t(lang, 'reportListTitle')}</h2>
            <div className="card-grid">
                {reportList.map((item) => (
                    <div key={item.title} className="card">
                        <strong>{item.title}</strong>
                        <p>{item.date}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
