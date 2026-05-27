import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useLanguage } from '../context/LanguageContext';
import SearchModal from './SearchModal';

export default function Header() {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const router = useRouter();
    const { lang, setLang } = useLanguage();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [serviceOpen, setServiceOpen] = useState(false);

    const isActive = (path) => router.pathname === path;
    const isEn = lang === 'en';
    const isJa = lang === 'ja';

    const navItems = [
        { href: '/', label: isEn ? 'About Office' : isJa ? '事務所について' : '关于事务所' },
        { href: '/news', label: isEn ? 'News' : isJa ? 'ニュース' : '新闻动态' },
    ];

    const serviceItems = [
        { href: '/service/forum', label: isEn ? 'Forum Service' : isJa ? 'フォーラム支援' : '服务中关村论坛' },
        { href: '/service/consulting', label: isEn ? 'Global Business Consulting' : isJa ? 'グローバルビジネスコンサルティング' : '国际化企业咨询' },
        { href: '/service/talent', label: isEn ? 'Global Talent Development' : isJa ? 'グローバル人材育成' : '国际化人才培育' },
    ];

    return (
        <header className="site-header">
            <div className="header-inner">
                <Link href="/" className="site-logo">
                    <span className="brand logos.svg">
                        <img 
                            src="/images/brand logos.svg" 
                            alt="Logo" 
                            style={{
                                mask: "url('/images/brand logos.svg') no-repeat center",
                                WebkitMask: "url('/images/brand logos.svg') no-repeat center", 
                                maskSize: "contain",
                                backgroundColor: "var(--primary-color)",
                                height: "44px",
                                display: "inline-block",
                                mixBlendMode: "multiply"
                            }} 
                        />
                    </span>
            
                    <span className="logo-text">
                        北京中関村日本駐在事務所<span></span>
                    </span>
                </Link>

                <button
                    type="button"
                    className="mobile-menu-btn"
                    onClick={() => setMobileOpen((v) => !v)}
                    aria-label="Toggle menu"
                >
                    ☰
                </button>

                <nav className={`site-nav ${mobileOpen ? 'open' : ''}`}>
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`nav-link ${isActive(item.href) ? 'active' : ''}`}
                            onClick={() => setMobileOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}

                    <div
                        className="nav-dropdown"
                        onMouseEnter={() => setServiceOpen(true)}
                        onMouseLeave={() => setServiceOpen(false)}
                    >
                        <button
                            type="button"
                            className={`nav-link nav-dropdown-btn ${serviceOpen ? 'active' : ''}`}
                            onClick={() => setServiceOpen((v) => !v)}
                        >
                            {isEn ? 'Service' : isJa ? 'サービス' : '服务'}
                            <span className="dropdown-arrow">▾</span>
                        </button>

                        <div className={`dropdown-menu ${serviceOpen ? 'open' : ''}`}>
                            {serviceItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="dropdown-item"
                                    onClick={() => {
                                        setServiceOpen(false);
                                        setMobileOpen(false);
                                    }}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </nav>

                {/* 👑 将搜索按钮直接放入 lang-switcher 容器中，共享毛玻璃和圆形样式 */}
                <div className="lang-switcher">
                    <button
                        className={lang === 'zh' ? 'active' : ''}
                        onClick={() => setLang('zh')}
                        type="button"
                    >
                        ZH
                    </button>
                    <button
                        className={lang === 'en' ? 'active' : ''}
                        onClick={() => setLang('en')}
                        type="button"
                    >
                        EN
                    </button>
                    <button
                        className={lang === 'ja' ? 'active' : ''}
                        onClick={() => setLang('ja')}
                        type="button"
                    >
                        JA
                    </button>
                    
                    {/* 优雅的分割线，区分语言切换与搜索功能 */}
                    <div style={{ width: '1px', height: '20px', backgroundColor: 'rgba(16, 32, 51, 0.15)', margin: '0 4px' }}></div>

                    {/* 搜索按钮：强制正圆并完美居中图标 */}
                    <button 
                        onClick={() => setIsSearchOpen(true)}
                        aria-label="Search"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '42px',
                            height: '42px',
                            padding: 0 
                        }}
                    >
                        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                    </button>
                </div>
            </div>

            {/* 挂载全站双语检索弹窗组件 */}
            <SearchModal 
                isOpen={isSearchOpen} 
                onClose={() => setIsSearchOpen(false)} 
            />
        </header>
    );
}