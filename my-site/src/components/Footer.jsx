import React from 'react';
import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
    const { lang } = useLanguage();
    const isEn = lang === 'en';
    const isJa = lang === 'ja';

    return (
        <footer className="site-footer">
            <div className="footer-inner">
                <div className="footer-brand">
                    <div className="footer-logo">
                        <span className="logo-mark">T</span>
                        <span className="logo-text">
              Takumi<span>.Ltd</span>
            </span>
                    </div>
                    <p>
                        {isEn
                            ? 'Building enterprise value through services, innovation and global collaboration.'
                            : isJa
                                ? 'サービス、イノベーション、国際連携を通じて企業価値を創造します。'
                                : '通过服务、创新与国际协同，持续创造企业价值。'}
                    </p>
                </div>

                <div className="footer-links">
                    <div>
                        <h4>{isEn ? 'Company' : isJa ? '会社情報' : '公司'}</h4>
                        <Link href="/about">{isEn ? 'About' : isJa ? '概要' : '关于我们'}</Link>
                        <Link href="/career">{isEn ? 'Career' : isJa ? '採用' : '加入我们'}</Link>
                    </div>

                    <div>
                        <h4>{isEn ? 'Services' : isJa ? 'サービス' : '服务'}</h4>
                        <Link href="/corporate">{isEn ? 'Corporate' : isJa ? '法人' : '企业服务'}</Link>
                        <Link href="/startup">{isEn ? 'Startup' : isJa ? 'スタートアップ' : '创业支持'}</Link>
                        <Link href="/seminar">{isEn ? 'Seminar' : isJa ? 'セミナー' : '专题活动'}</Link>
                    </div>

                    <div>
                        <h4>{isEn ? 'Contact' : isJa ? 'お問い合わせ' : '联系'}</h4>
                        <Link href="/contact">contact@takumi.ltd</Link>
                        <Link href="/news">{isEn ? 'News' : isJa ? 'ニュース' : '新闻动态'}</Link>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <span>© {new Date().getFullYear()} Takumi Ltd.</span>
                <span>{isEn ? 'All rights reserved.' : isJa ? 'All rights reserved.' : '版权所有。'}</span>
            </div>
        </footer>
    );
}
