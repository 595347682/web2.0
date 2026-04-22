import { useLanguage } from '../../context/LanguageContext';
import { t } from '../../data/copy';
import HeroBanner from '../../components/HeroBanner';
import WizardForm from '../../components/WizardForm';
import { getForumFormConfig } from '../../data/formConfigs';

export default function ForumPage() {
    const { lang } = useLanguage();
    const formConfig = getForumFormConfig(lang);

    return (
        <div>
            <HeroBanner
                title={t(lang, 'seminarForumTitle')}
                subtitle={`${t(lang, 'seminarForumIntro1')} ${t(lang, 'seminarForumIntro2')}`}
                image="/images/seminar/forum-hero.jpg"
            />

            <section className="page-section">
                <div className="container">
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '1.05fr 0.95fr',
                            gap: 28,
                            alignItems: 'start'
                        }}
                    >
                        <div className="glass-card" style={{ padding: 32 }}>
                            <h2 className="section-title" style={{ fontSize: 30 }}>
                                {lang === 'en' ? 'Why Join This Service' : lang === 'ja' ? 'このサービスの魅力' : '服务亮点'}
                            </h2>
                            <p className="section-subtitle">
                                {lang === 'en'
                                    ? 'We help you connect with the Zhongguancun Forum ecosystem through matching, events, and cooperation.'
                                    : lang === 'ja'
                                        ? '中関村フォーラムのエコシステムに、マッチング、イベント、協業を通じてつながります。'
                                        : '帮助您通过对接、活动与合作链接中关村论坛生态资源。'}
                            </p>

                            <div style={{ marginTop: 24, display: 'grid', gap: 14 }}>
                                {[
                                    lang === 'en' ? 'National-level platform' : lang === 'ja' ? '国家級プラットフォーム' : '国家级平台',
                                    lang === 'en' ? 'Industry matching' : lang === 'ja' ? '産業マッチング' : '产业对接',
                                    lang === 'en' ? 'Technology commercialization' : lang === 'ja' ? '技術事業化' : '技术成果转化',
                                    lang === 'en' ? 'Event participation' : lang === 'ja' ? 'イベント参加' : '活动参与'
                                ].map((item) => (
                                    <div
                                        key={item}
                                        className="glass-card"
                                        style={{
                                            padding: '14px 18px',
                                            borderRadius: 18,
                                            background: 'rgba(255,255,255,0.55)'
                                        }}
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="glass-card" style={{ padding: 32 }}>
                            <h2 className="section-title" style={{ fontSize: 30, marginBottom: 12 }}>
                                {t(lang, 'seminarForumFormTitle')}
                            </h2>
                            <WizardForm
                                config={formConfig}
                                onSubmit={(data) => {
                                    console.log('submit data:', data);
                                }}
                            />

                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
