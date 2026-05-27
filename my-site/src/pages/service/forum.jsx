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

            {/* 👑 安全注入全局动画与卡片特效 */}
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes scrollMarquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                
                .marquee-wrapper {
                    position: relative;
                    overflow: hidden;
                    display: flex;
                    align-items: center;
                    border-radius: 16px;
                    border: 1px solid rgba(226, 232, 240, 0.8);
                    background: rgba(248, 250, 252, 0.6);
                    cursor: pointer;
                }

                .marquee-container {
                    display: flex;
                    width: max-content; 
                    animation: scrollMarquee 35s linear infinite; 
                }
                
                .marquee-wrapper:hover .marquee-container {
                    animation-play-state: paused;
                }
                
                .zgc-cta-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 20px 40px rgba(37, 99, 235, 0.25) !important;
                }

                .zgc-cta-card:hover .cta-overlay {
                    background: linear-gradient(to right, rgba(16, 32, 51, 0.75) 0%, rgba(16, 32, 51, 0.05) 100%) !important;
                }

                .zgc-cta-card:hover .cta-icon-btn {
                    background: #ffffff !important;
                    color: #2563eb !important;
                    transform: translateX(6px);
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
                        {/* 左侧：整体内容容器 */}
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
                                    {lang === 'en' ? 'Connect with Global Partner Ecosystem' : lang === 'ja' ? 'グローバルパートナーエコシステム' : '链接论坛生态'}
                                </h2>
                            </div>
                            
                            <p className="section-subtitle" style={{ marginBottom: 24, flex: 'none', lineHeight: 2.0, fontSize: 16 }}>
                                {lang === 'en' 
                                    ? 'Bridge the gap with the Zhongguancun Forum. Access the latest matching events, technology transfer and cooperation opportunities through our official network.' 
                                    : lang === 'ja' 
                                    ? '中関村フォーラムとの架け橋。公式ネットワークを通じて、最新のマッチングイベント、技術移転、協業の機会にアクセスします。' 
                                    : '依托中关村论坛国家级平台，链接全球顶尖科技企业、高校与科研机构，为您提供精准的双向跨境孵化、技术转移、项目对接及企业机构参访机会。'}
                            </p>

                            {/* 👑 1:1 分割区域 */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', flex: 1 }}>
                                
                                {/* 上半部：长图视差轮播（👑 增加高度，加入内边距让图变宽大） */}
                                <div className="marquee-wrapper" style={{ flex: 1, minHeight: '180px', padding: '24px 0' }}>
                                    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '40px', background: 'linear-gradient(to right, rgba(248,250,252,1), transparent)', zIndex: 2, pointerEvents: 'none' }}></div>
                                    <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '40px', background: 'linear-gradient(to left, rgba(248,250,252,1), transparent)', zIndex: 2, pointerEvents: 'none' }}></div>
                                    
                                    <div className="marquee-container" style={{ display: 'flex', height: '100%', alignItems: 'center' }}>
                                        {/* 图片 height 设为 100%，让它充分撑满 180px-padding 的纵向空间，从而整体变得更加宽大清晰 */}
                                        <img 
                                            src="/images/service/partners long pic.png" 
                                            alt="Ecosystem Partners" 
                                            style={{ height: '100%', width: 'auto', objectFit: 'contain', flexShrink: 0, paddingRight: '24px' }}
                                        />
                                        <img 
                                            src="/images/service/partners long pic.png" 
                                            alt="Ecosystem Partners" 
                                            style={{ height: '100%', width: 'auto', objectFit: 'contain', flexShrink: 0, paddingRight: '24px' }}
                                        />
                                    </div>
                                </div> 

                                {/* 下半部：带底图的 CTA 官网跳转卡片（👑 同步提升高度，保持完美 1:1 视觉比例） */}
                                <a 
                                    href="https://www.zgcforum.com.cn/" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="zgc-cta-card"
                                    style={{ 
                                        flex: 1,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        padding: '0 40px',
                                        minHeight: '180px',
                                        backgroundImage: "url('/images/service/forum-hero.jpg')",
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                        borderRadius: '16px',
                                        textDecoration: 'none',
                                        position: 'relative',
                                        overflow: 'hidden',
                                        boxShadow: '0 12px 24px rgba(37, 99, 235, 0.15)',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    <div className="cta-overlay" style={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: 'linear-gradient(to right, rgba(16, 32, 51, 0.85) 0%, rgba(16, 32, 51, 0.1) 100%)',
                                        zIndex: 1,
                                        transition: 'all 0.3s ease'
                                    }}></div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', zIndex: 2 }}>
                                        <span style={{ fontSize: '26px', fontWeight: 900, color: '#ffffff' }}>
                                            {lang === 'en' ? 'Visit ZGC Forum Website' : lang === 'ja' ? '中関村フォーラム公式サイトへ' : '访问中关村论坛官网'}
                                        </span>
                                    </div>

                                    <div className="cta-icon-btn" style={{
                                        width: '56px',
                                        height: '56px',
                                        borderRadius: '50%',
                                        background: 'rgba(255, 255, 255, 0.15)',
                                        backdropFilter: 'blur(8px)',
                                        border: '1px solid rgba(255, 255, 255, 0.3)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '22px',
                                        color: '#ffffff',
                                        transition: 'all 0.3s ease',
                                        zIndex: 2
                                    }}>
                                        &rarr;
                                    </div>
                                </a>

                            </div>
                        </div>

                        {/* 右侧：咨询表单卡片 */}
                        <div className="glass-card" style={{ padding: 40, display: 'flex', flexDirection: 'column', gap: '24px', minWidth: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{ width: '6px', height: '26px', backgroundColor: '#10b981', borderRadius: '3px' }}></span>
                                <h2 className="section-title" style={{ fontSize: 28, margin: 0 }}>
                                    {t(lang, 'seminarForumFormTitle')}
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