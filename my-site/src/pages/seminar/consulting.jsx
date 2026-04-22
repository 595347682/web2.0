import { useLanguage } from '../../context/LanguageContext';
import { t } from '../../data/copy';
import HeroBanner from '../../components/HeroBanner';
import WizardForm from '../../components/WizardForm';
import { getConsultingFormConfig } from '../../data/formConfigs';

export default function ConsultingPage() {
    const { lang } = useLanguage();
    const formConfig = getConsultingFormConfig(lang);

    return (
        <div>
            <HeroBanner
                title={t(lang, 'seminarConsultingTitle')}
                subtitle={`${t(lang, 'seminarConsultingIntro1')} ${t(lang, 'seminarConsultingIntro2')}`}
                image="/images/seminar/consulting-hero.jpg"
            />

            <section className="page-section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 28 }}>
                        <div className="glass-card" style={{ padding: 32 }}>
                            <h2 className="section-title" style={{ fontSize: 30 }}>
                                {lang === 'en' ? 'Service Scope' : lang === 'ja' ? 'サービス範囲' : '服务范围'}
                            </h2>
                            <p className="section-subtitle">
                                {lang === 'en'
                                    ? 'Customized consulting for market entry, cooperation matching, and project incubation.'
                                    : lang === 'ja'
                                        ? '市場参入、協業マッチング、プロジェクト育成に向けたカスタマイズ相談を提供します。'
                                        : '提供市场进入、合作对接、项目孵化等定制化咨询服务。'}
                            </p>
                        </div>

                        <div className="glass-card" style={{ padding: 32 }}>
                            <h2 className="section-title" style={{ fontSize: 30, marginBottom: 12 }}>
                                {t(lang, 'seminarConsultingFormTitle')}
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
