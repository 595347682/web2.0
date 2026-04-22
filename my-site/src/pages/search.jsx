import { useLanguage } from '../context/LanguageContext';
import { t } from '../data/copy';

export default function SearchPage() {
    const { lang } = useLanguage();

    return (
        <div className="page-section container">
            <h1>{t(lang, 'searchTitle')}</h1>
            <p>{t(lang, 'searchDesc')}</p>

            <div className="card">
                <input
                    type="text"
                    placeholder={lang === 'zh' ? '请输入关键词' : lang === 'en' ? 'Enter keyword' : 'キーワードを入力'}
                    style={{ width: '100%', padding: '12px' }}
                />
            </div>
        </div>
    );
}
