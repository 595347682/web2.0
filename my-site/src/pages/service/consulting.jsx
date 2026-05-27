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
                subtitle={t(lang, 'seminarConsultingIntro')}
                image="/images/seminar/consulting-hero.jpg"
            />

            {/* 👑 安全注入全局动画与卡片悬浮特效 */}
            <style dangerouslySetInnerHTML={{ __html: `
                /* 智库白皮书卡片样式：尺寸更克制，不喧宾夺主 */
                .report-cta-card {
                    display: flex;
                    flex-direction: column;
                    justify-content: flex-end;
                    padding: 16px 14px;
                    background-size: cover;
                    background-position: center;
                    border-radius: 12px;
                    color: #ffffff;
                    text-decoration: none;
                    box-shadow: 0 8px 16px rgba(16, 32, 51, 0.08);
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                    aspect-ratio: 3/4; /* 强制完美的书封比例，随4列宽度自动缩小高度 */
                }

                /* 渐变遮罩，确保底层文字清晰且质感深邃 */
                .report-cta-card::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(to top, rgba(16, 32, 51, 0.95) 0%, rgba(16, 32, 51, 0.1) 80%);
                    z-index: 1;
                    transition: all 0.3s ease;
                }

                .report-cta-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 16px 32px rgba(37, 99, 235, 0.2);
                }

                .report-cta-card:hover::before {
                    background: linear-gradient(to top, rgba(16, 32, 51, 0.8) 0%, rgba(16, 32, 51, 0.05) 80%);
                }
            `}} />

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
                        {/* 👑 左侧：整体内容容器 */}
                        <div 
                            className="glass-card"
                            style={{ 
                                padding: 40,
                                display: 'flex',
                                flexDirection: 'column',
                                background: 'linear-gradient(to bottom, #fff, rgba(255, 255, 255, 0.7))',
                                border: '1px solid rgba(226, 232, 240, 0.5)',
                                minWidth: 0,
                                height: '100%'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                                <span style={{ width: '6px', height: '26px', backgroundColor: '#2563eb', borderRadius: '3px' }}></span>
                                <h2 className="section-title" style={{ fontSize: 28, margin: 0, fontWeight: 900 }}>
                                    {lang === 'en' ? 'Consulting Service Framework' : lang === 'ja' ? 'コンサルティングサービス体系' : '咨询服务体系'}
                                </h2>
                            </div>
                            
                            <p className="section-subtitle" style={{ marginBottom: 24, flex: 'none', lineHeight: 2.0, fontSize: 16 }}>
                                {lang === 'en' 
                                    ? 'We provide end-to-end solutions, spanning from market research to business implementation. Leveraging in-depth industry intelligence, we help you accurately identify insights and seize market opportunities.' 
                                    : lang === 'ja' 
                                    ? '市場調査からビジネス実装までのエンドツーエンド（一気通貫）ソリューションを提供します。深層的な業界シンクタンクを基盤とし、精度の高い洞察力で市場の先機を捉えるお手伝いをいたします。' 
                                    : '提供从市场调研到业务落地的端到端全链路解决方案。依托深度行业智库，帮助精准洞察并抓住市场先机。'}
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
                                        src="/images/service/consulting logic.jpg" 
                                        alt="Consulting Logic" 
                                        style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                                    />
                                </div> 

                                {/* 下半部：4 张白皮书封面卡片并排 (极简视觉) */}
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', flex: 'none' }}>
                                    
                                    {/* Report 1: 固态电池 */}
                                    <a href="/images/service/solid state battery technology.jpg" target="_blank" rel="noopener noreferrer" className="report-cta-card" style={{ backgroundImage: "url('/images/service/solid state battery technology.jpg')" }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', zIndex: 2 }}>
                                            <span style={{ fontSize: '14px', fontWeight: 800, lineHeight: 1.4, color: '#ffffff' }}>
                                                {lang === 'en' ? 'Solid State Battery' : lang === 'ja' ? '全固体電池' : '固态电池'}
                                            </span>
                                        </div>
                                    </a>

                                    {/* Report 2: 氢能源 */}
                                    <a href="/images/service/hydrogen energy fuel cell technology.jpg" target="_blank" rel="noopener noreferrer" className="report-cta-card" style={{ backgroundImage: "url('/images/service/hydrogen energy fuel cell technology.jpg')" }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', zIndex: 2 }}>
                                            <span style={{ fontSize: '14px', fontWeight: 800, lineHeight: 1.4, color: '#ffffff' }}>
                                                {lang === 'en' ? 'Hydrogen Fuel Cell' : lang === 'ja' ? '水素燃料電池' : '氢能燃料电池'}
                                            </span>
                                        </div>
                                    </a>

                                    {/* Report 3: 生物技术 */}
                                    <a href="/images/service/biotechnology.jpg" target="_blank" rel="noopener noreferrer" className="report-cta-card" style={{ backgroundImage: "url('/images/service/biotechnology.jpg')" }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', zIndex: 2 }}>
                                            <span style={{ fontSize: '14px', fontWeight: 800, lineHeight: 1.4, color: '#ffffff' }}>
                                                {lang === 'en' ? 'Biotech Frontier' : lang === 'ja' ? 'バイオテクノロジー' : '前沿生物'}
                                            </span>
                                        </div>
                                    </a>

                                    {/* Report 4: 更多产业 (新增) */}
                                    <a href="/images/service/more industries.png" target="_blank" rel="noopener noreferrer" className="report-cta-card" style={{ backgroundImage: "url('/images/service/more industries.png')" }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', zIndex: 2 }}>
                                            <span style={{ fontSize: '14px', fontWeight: 800, lineHeight: 1.4, color: '#ffffff' }}>
                                                {lang === 'en' ? 'More Industries' : lang === 'ja' ? 'その他の産業' : '更多产业'}
                                            </span>
                                        </div>
                                    </a>

                                </div>

                            </div>
                        </div>

                        {/* 右侧：咨询表单卡片 */}
                        <div className="glass-card" style={{ padding: 40, display: 'flex', flexDirection: 'column', gap: '24px', minWidth: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{ width: '6px', height: '26px', backgroundColor: '#10b981', borderRadius: '3px' }}></span>
                                <h2 className="section-title" style={{ fontSize: 28, margin: 0 }}>
                                    {t(lang, 'seminarConsultingFormTitle')}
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