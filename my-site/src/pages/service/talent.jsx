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

            <section className="page-section" style={{ padding: '60px 0', backgroundColor: '#f9fafb' }}>
                <div className="container">
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '1.1fr 0.9fr', 
                            gap: 32,                            
                            alignItems: 'stretch'               
                        }}
                    >
                        {/* 左侧：培训亮点 */}
                        <div 
                            className="glass-card"
                            style={{ 
                                padding: 40,                    
                                position: 'relative', 
                                background: 'linear-gradient(to bottom, #fff, rgba(255, 255, 255, 0.7))',
                                border: '1px solid rgba(226, 232, 240, 0.5)',
                                borderRadius: '16px',           
                                overflow: 'hidden',             
                                minWidth: 0,
                                display: 'flex',
                                flexDirection: 'column'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                                <span style={{ width: '6px', height: '26px', backgroundColor: '#2563eb', borderRadius: '3px' }}></span>
                                <h2 className="section-title" style={{ fontSize: 28, margin: 0, fontWeight: 900 }}>
                                    {lang === 'en' ? 'Talent Service System' : lang === 'ja' ? '人材サービス体系' : '人才服务体系'}
                                </h2>
                            </div>
                            
                            <p className="section-subtitle" style={{ marginBottom: 40, flex: 'none', lineHeight: 2.0, fontSize: 16, color: '#475569' }}>
                                {lang === 'en'
                                    ? 'Build cross-cultural communication and international business capabilities with practical programs.'
                                    : lang === 'ja'
                                        ? '実践的なプログラムで異文化コミュニケーションと国際ビジネス能力を育成します。'
                                        : '通过实务型项目培养跨文化沟通与国际商务能力。'}
                            </p>

                            {/* 内容分区 */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>
                                
                                {/* 上半部：主视觉 - 咨询服务逻辑体系图 */}
                                <div style={{ 
                                    flex: 1, 
                                    minHeight: '220px', /* 给主图更多空间 */
                                    backgroundColor: '#f8fafc', 
                                    borderRadius: '16px', 
                                    border: '1px solid rgba(226, 232, 240, 0.8)', 
                                    padding: '24px', 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    justifyContent: 'center' 
                                }}>
                                    <img 
                                        src="/images/service/talent logic.jpg" 
                                        alt="Consulting Logic" 
                                        style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                                    />
                                </div> 
                            </div>
                        </div>

                        {/* 右侧：人才培育意向表单卡片 */}
                        <div 
                            className="glass-card" 
                            style={{ 
                                padding: 40, 
                                display: 'flex', 
                                flexDirection: 'column', 
                                gap: '24px', 
                                minWidth: 0, 
                                borderRadius: '16px',   
                                overflow: 'hidden' 
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{ width: '6px', height: '26px', backgroundColor: '#10b981', borderRadius: '3px' }}></span>
                                <h2 className="section-title" style={{ fontSize: 28, margin: 0, fontWeight: 900 }}>
                                    {t(lang, 'seminarTalentFormTitle')}
                                </h2>
                                <span style={{ marginLeft: 'auto', color: '#10b981', fontWeight: 'bold', fontSize: '12px', padding: '6px 12px', backgroundColor: 'rgba(16, 185, 129, 0.1)', borderRadius: '999px', whiteSpace: 'nowrap' }}>
                                    {lang === 'en' ? 'Customized Services' : lang === 'ja' ? 'カスタマイズサービス' : '定制服务'}
                                </span>
                            </div>
                            
                            <div style={{ flex: 1, width: '100%' }}>
                                <WizardForm config={formConfig} />
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}