import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useLanguage } from '../context/LanguageContext';

export default function Header() {
    const router = useRouter();
    const { lang, setLang } = useLanguage();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [seminarOpen, setSeminarOpen] = useState(false);

    const isActive = (path) => router.pathname === path;
    const isEn = lang === 'en';
    const isJa = lang === 'ja';

    const navItems = [
        { href: '/', label: isEn ? 'Home' : isJa ? 'ホーム' : '首页' },
        { href: '/about', label: isEn ? 'About' : isJa ? '会社情報' : '关于我们' },
        { href: '/corporate', label: isEn ? 'Corporate' : isJa ? '法人' : '企业服务' },
        { href: '/startup', label: isEn ? 'Startup' : isJa ? 'スタートアップ' : '创业支持' },
        { href: '/news', label: isEn ? 'News' : isJa ? 'ニュース' : '新闻动态' },
        { href: '/career', label: isEn ? 'Career' : isJa ? '採用情報' : '加入我们' },
        { href: '/report', label: isEn ? 'Report' : isJa ? 'レポート' : '报告' },
        { href: '/tour', label: isEn ? 'Tour' : isJa ? 'ツアー' : '科技之旅' }
    ];

    const seminarItems = [
        { href: '/seminar/forum', label: isEn ? 'Forum Service' : isJa ? 'フォーラム支援' : '服务中关村论坛' },
        { href: '/seminar/consulting', label: isEn ? 'Consulting' : isJa ? 'コンサル' : '企业咨询' },
        { href: '/seminar/talent', label: isEn ? 'Talent Training' : isJa ? '人材育成' : '国际化人才培育' },
        { href: '/seminar/tour', label: isEn ? 'Science Tour' : isJa ? 'テックツアー' : '科技之旅' },
        { href: '/seminar/co-creation', label: isEn ? 'Co-creation Day' : isJa ? '共創デー' : '共创日' }
    ];

    return (
        <header className="site-header">
            <div className="header-inner">
                <Link href="/" className="site-logo">
                    <span className="logo-mark">T</span>
                    <span className="logo-text">
                        Takumi<span>.Ltd</span>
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
                        onMouseEnter={() => setSeminarOpen(true)}
                        onMouseLeave={() => setSeminarOpen(false)}
                    >
                        <button
                            type="button"
                            className={`nav-link nav-dropdown-btn ${seminarOpen ? 'active' : ''}`}
                            onClick={() => setSeminarOpen((v) => !v)}
                        >
                            {isEn ? 'Seminar' : isJa ? 'セミナー' : 'Seminar'}
                            <span className="dropdown-arrow">▾</span>
                        </button>

                        <div className={`dropdown-menu ${seminarOpen ? 'open' : ''}`}>
                            {seminarItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="dropdown-item"
                                    onClick={() => {
                                        setSeminarOpen(false);
                                        setMobileOpen(false);
                                    }}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </nav>

                <div className="lang-switcher">
                    <button
                        className={lang === 'zh' ? 'active' : ''}
                        onClick={() => setLang('zh')}
                        type="button"
                    >
                        中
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
                        日本語
                    </button>
                </div>
            </div>
        </header>
    );
}
