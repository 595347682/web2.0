import { useLanguage } from '../../context/LanguageContext';
import { t } from '../../data/copy';


const newsList = [
    { title: 'News Title 1', date: '2026-04-01' },
    { title: 'News Title 2', date: '2026-04-08' },
    { title: 'News Title 3', date: '2026-04-15' },
];

export default function NewsPage() {
    const { lang } = useLanguage();

    return (
        <div className="page-section container">
            <h1>{t(lang, 'newsTitle')}</h1>
            <p>{t(lang, 'newsDesc')}</p>

            <h2>{t(lang, 'newsListTitle')}</h2>
            <div className="card-grid">
                {newsList.map((item) => (
                    <div className="card" key={item.title}>
                        <strong>{item.title}</strong>
                        <p>{item.date}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
