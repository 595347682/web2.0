import React from 'react';
import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import Image from 'next/image';

export default function Footer() {
    const { lang } = useLanguage();
    const isEn = lang === 'en';
    const isJa = lang === 'ja';

    return (
        <footer className="site-footer" style={{ padding: '60px 0 0', backgroundColor: '#f9fafb' }}>
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
                
                <style>{`
                    .footer-glass-card {
                        transition: all 0.3s ease;
                        cursor: default;
                    }
                    .footer-glass-card:hover {
                        transform: translateY(-4px);
                        box-shadow: 0 30px 60px rgba(37, 99, 235, 0.08);
                    }
                `}</style>

                <div className="footer-glass-card" style={{
                    position: 'relative',
                    overflow: 'hidden',
                    borderRadius: '24px',
                    border: '1px solid rgba(226, 232, 240, 0.8)',
                    backgroundColor: '#fff',
                    boxShadow: '0 15px 30px rgba(0,0,0,0.02)',
                    display: 'flex',
                    flexDirection: 'column',
                    minHeight: '400px'
                }}>
                    
                    {/* 1. 👑 修复后的地图：附带红色图钉与地点信息的专属 Embed 链接 */}
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.7850078747733!2d139.7713417!3d35.6822954!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188b002aa1bc2b%3A0xba688873c7ba4f4e!2z5p2x5Lqs5bu654mp5YWr6YeN5rSy44OT44Or!5e0!3m2!1szh-CN!2sjp!4v1779877803353!5m2!1szh-CN!2sjp"
                        style={{
                            position: 'absolute',
                            inset: 0,
                            width: '100%',
                            height: '100%',
                            border: 0,
                            zIndex: 0,
                            filter: 'contrast(1.05) opacity(0.9)'
                        }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="ZGC Japan Office Location"
                    />
                    
                    {/* 2. 渐变遮罩层 (防遮挡) */}
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(90deg, #ffffff 0%, #ffffff 35%, rgba(255,255,255,0.85) 55%, transparent 100%)',
                        zIndex: 1,
                        pointerEvents: 'none' 
                    }} />

                    {/* 3. 文字信息层 */}
                    <div style={{ position: 'relative', zIndex: 2, padding: '56px 48px', maxWidth: '650px', pointerEvents: 'auto' }}>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                            <div style={{ position: 'relative', width: '120px', height: '40px' }}> {/* 🚨 加上包裹层控制响应式宽高 */}
                               <Image 
                                   src="/images/brand logos.svg" 
                                   alt="Logo" 
                                   fill
                                   style={{ objectFit: 'contain' }}
                                   priority /* 告诉浏览器优先加载这个重要 Logo */
                               />
                            </div>
                            <span style={{ fontSize: '22px', fontWeight: '900', color: '#0f172a', letterSpacing: '0.02em' }}>
                                {isEn ? 'Zhongguancun Science Park Representative Office in Japan' : isJa ? '北京中関村日本駐在事務所' : '北京中关村日本驻在事务所'}
                            </span>
                        </div>
                        

                        <p style={{ color: '#475569', fontSize: '15px', lineHeight: 1.8, marginBottom: '56px', fontWeight: '500' }}>
                            {isEn
                                ? 'Building enterprise value through services, innovation and global collaboration.'
                                : isJa
                                    ? 'サービス、イノベーション、国際連携を通じて企業価値を創造します。'
                                    : '通过服务、创新与国际协同，持续创造企业价值。'}
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', marginBottom: '32px' }}>
                            
                            {/* 电话 */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#f1f5f9', flexShrink: 0 }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                                    </svg>
                                </div>
                                <a href="tel:+815068714616" style={{ color: '#475569', fontWeight: '500', textDecoration: 'none', fontSize: '16px', letterSpacing: '0.02em' }}>
                                    +81 50 6871 4616
                                </a>
                            </div>

                            {/* 邮箱 */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#f1f5f9', flexShrink: 0 }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                                    </svg>
                                </div>
                                <a href="mailto:zgc@z-park.jp?subject=咨询：关于中关村日本驻在事务所服务" style={{ color: '#2563eb', fontWeight: '500', textDecoration: 'none', fontSize: '16px', letterSpacing: '0.02em' }}>
                                    zgc@z-park.jp
                                </a>
                            </div>

                            {/* 地址 */}
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#f1f5f9', flexShrink: 0 }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                        <circle cx="12" cy="10" r="3"></circle>
                                    </svg>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingTop: '10px' }}>
                                    <span style={{ color: '#475569', fontWeight: '500', fontSize: '16px', letterSpacing: '0.02em', lineHeight: 1 }}>
                                        {isEn ? '3/F, Tokyo Tatemono Yaesu Building' : isJa ? '東京建物八重洲ビル 3階' : '东京建物八重洲大厦 3层'}
                                    </span>
                                    <span style={{ color: '#475569', fontWeight: '500', fontSize: '16px', lineHeight: 1.4 }}>
                                        {isEn ? '4-16, Yaesu 1-Chome, Chuo-ku' : isJa ? '中央区八重洲一丁目4番16号' : '中央区八重洲一丁目4番16号'}
                                    </span>
                                    <span style={{ color: '#475569', fontWeight: '500', fontSize: '16px', lineHeight: 1.4 }}>
                                        {isEn ? 'Tokyo 1030028, Japan' : isJa ? '〒103-0028 日本東京都' : '日本东京都 1030028'}
                                    </span>
                                </div>
                            </div>

                            {/* 👑 修复后的导航：真实的 Google Maps 外部跳转长链接 */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#eff6ff', flexShrink: 0 }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                        <polyline points="15 3 21 3 21 9"></polyline>
                                        <line x1="10" y1="14" x2="21" y2="3"></line>
                                    </svg>
                                </div>
                                <a 
                                    href="https://www.google.com/maps/place/%E6%9D%B1%E4%BA%AC%E5%BB%BA%E7%89%A9%E5%85%AB%E9%87%8D%E6%B4%B2%E3%83%93%E3%83%AB/@35.6822954,139.7713417,17z/data=!3m1!4b1!4m6!3m5!1s0x60188b002aa1bc2b:0xba688873c7ba4f4e!8m2!3d35.6822954!4d139.7713417!16s%2Fg%2F11y7w_n994?entry=ttu&g_ep=EgoyMDI2MDUyMC4wIKXMDSoASAFQAw%3D%3D" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    style={{ 
                                        color: '#2563eb', 
                                        fontWeight: '500', 
                                        textDecoration: 'none', 
                                        fontSize: '16px', 
                                        letterSpacing: '0.02em', 
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        gap: '4px',
                                        transition: 'opacity 0.2s ease'
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.opacity = '0.8'}
                                    onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
                                >
                                    {isEn ? 'Open in Google Maps' : isJa ? 'Google Maps で開く' : '在 Google Maps 中打开'}
                                    <span style={{ fontSize: '18px', fontWeight: 'bold' }}>↗</span>
                                </a>
                            </div>
                            
                        </div>
                    </div>
                </div>
            </div>

            <div className="container" style={{ maxWidth: '1200px', margin: '48px auto 0', padding: '24px 24px 32px', borderTop: '1px solid rgba(226, 232, 240, 0.8)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', fontSize: '13px', color: '#94a3b8' }}>
                <div>
                    <span>© {new Date().getFullYear()} </span>
                    <span>{isEn ? 'Zhongguancun Science Park Representative Office in Japan. All rights reserved.' : isJa ? '北京中関村日本駐在事務所 無断転載を禁じます。' : '北京中关村日本驻在事务所版权所有。'}</span>
                </div>
                <div style={{ display: 'flex', gap: '32px' }}>
                    <Link href="/privacy-policy" style={{ color: '#64748b', textDecoration: 'none', transition: 'color 0.2s', fontWeight: '500' }}>
                        {isEn ? 'Privacy Policy' : isJa ? 'プライバシーポリシー' : '隐私政策'}
                    </Link>
                    <Link href="/terms" style={{ color: '#64748b', textDecoration: 'none', transition: 'color 0.2s', fontWeight: '500' }}>
                        {isEn ? 'Terms of Service' : isJa ? '利用規約' : '服务条款'}
                    </Link>
                </div>
            </div>
        </footer>
    );
}