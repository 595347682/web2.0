import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/copy';

export default function CareerPage() {
    const { lang } = useLanguage();

    return (
        <div className="page-section container">
            <h1>{t(lang, 'careerTitle')}</h1>
            <p>{t(lang, 'careerDesc')}</p>

            <h2>{t(lang, 'careerInterviewTitle')}</h2>
            <div className="card-grid">
                <div className="card">Interview 1</div>
                <div className="card">Interview 2</div>
            </div>

            <h2>{t(lang, 'careerJobsTitle')}</h2>
            <div className="card-grid">
                <div className="card">Frontend Developer</div>
                <div className="card">Project Manager</div>
            </div>
        </div>
    );
}
