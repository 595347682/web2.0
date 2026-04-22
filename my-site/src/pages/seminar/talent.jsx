import { useLanguage } from '../../context/LanguageContext';
import { t } from '../../data/copy';
import HeroBanner from '../../components/HeroBanner';
import WizardForm from '../../components/WizardForm';
import { getTalentFormConfig } from '../../data/formConfigs';

export default function TalentPage() {
    const { lang } = useLanguage();
    const formConfig = getTalentFormConfig(lang);

    return (
        <div>
            <HeroBanner
                title={t(lang, 'seminarTalentTitle')}
                subtitle={`${t(lang, 'seminarTalentIntro1')} ${t(lang, 'seminarTalentIntro2')}`}
                image="/images/seminar/talent-hero.jpg"
            />

            <section className="page-section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 28 }}>
                        <div className="glass-card" style={{ padding: 32 }}>
                            <h2 className="section-title" style={{ fontSize: 30 }}>
                                {lang === 'en' ? 'Training Highlights' : lang === 'ja' ? '育成の特徴' : '培训亮点'}
                            </h2>
                            <p className="section-subtitle">
                                {lang === 'en'
                                    ? 'Build cross-cultural communication and international business capabilities with practical programs.'
                                    : lang === 'ja'
                                        ? '実践的なプログラムで異文化コミュニケーションと国際ビジネス能力を育成します。'
                                        : '通过实务型项目培养跨文化沟通与国际商务能力。'}
                            </p>
                        </div>

                        <div className="glass-card" style={{ padding: 32 }}>
                            <h2 className="section-title" style={{ fontSize: 30, marginBottom: 12 }}>
                                {t(lang, 'seminarTalentFormTitle')}
                            </h2>
                            <WizardForm
                                config={formConfig}
                                onSubmit={(data) => {
                                    console.log('Forum form submitted:', data);
                                }}
                            />

                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
