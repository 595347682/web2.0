import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Layout from '../components/Layout';
import { useLanguage } from '../context/LanguageContext';

const heroSlides = [
    { image: '/images/home-hero-1.jpg' },
    { image: '/images/home-hero-2.jpg' },
    { image: '/images/home-hero-3.jpg' },
];

export default function HomePage() {
    const { lang } = useLanguage();
    const isEn = lang === 'en';
    const isJa = lang === 'ja';

    const [heroIndex, setHeroIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setHeroIndex((prev) => (prev + 1) % heroSlides.length);
        }, 5000);

        return () => clearInterval(timer);
    }, []);

    const prevSlide = () => {
        setHeroIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    };

    const nextSlide = () => {
        setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    };

    const featuredCards = [
        {
            href: '/seminar/forum',
            type: isEn ? 'Seminar' : isJa ? 'セミナー' : '专题活动',
            title: isEn ? 'Forum Service' : isJa ? 'フォーラム支援' : '服务中关村论坛',
            desc: isEn
                ? 'Support for high-level forum services.'
                : isJa
                    ? '高規格フォーラムの運営支援。'
                    : '围绕高规格科技交流场景的服务支持。',
        },
        {
            href: '/seminar/consulting',
            type: isEn ? 'Consulting' : isJa ? 'コンサル' : '企业咨询',
            title: isEn ? 'Enterprise Consulting' : isJa ? '企業コンサルティング' : '企业咨询',
            desc: isEn
                ? 'Strategies and execution support.'
                : isJa
                    ? '戦略と実行の支援。'
                    : '面向企业发展需求提供综合支持。',
        },
        {
            href: '/seminar/talent',
            type: isEn ? 'Talent' : isJa ? '人材育成' : '国际化人才培育',
            title: isEn ? 'International Talent Training' : isJa ? '国際人材育成' : '国际化人才培育',
            desc: isEn
                ? 'Cross-cultural and global talent programs.'
                : isJa
                    ? '異文化・国際人材プログラム。'
                    : '聚焦跨文化、跨区域的人才与组织能力建设。',
        },
        {
            href: '/seminar/tour',
            type: isEn ? 'Tour' : isJa ? 'ツアー' : '科技之旅',
            title: isEn ? 'Science & Tech Tour' : isJa ? 'テックツアー' : '科技之旅',
            desc: isEn
                ? 'Innovation visits and exchange paths.'
                : isJa
                    ? 'イノベーション視察と交流の導線。'
                    : '面向产业参访与交流活动的体验路径。',
        },
    ];

    const newsList = [
        {
            href: '/news',
            date: '2026-04-12',
            title: isEn
                ? 'Enterprise service capabilities continue to improve'
                : isJa
                    ? '企業サービス能力が継続的に向上'
                    : '企业服务能力持续升级，推动多场景协同落地',
        },
        {
            href: '/news',
            date: '2026-03-28',
            title: isEn
                ? 'International exchange activities move forward smoothly'
                : isJa
                    ? '国際交流活動が順調に進行'
                    : '国际化交流活动顺利推进，强化跨区域合作链接',
        },
        {
            href: '/report',
            date: '2026-03-10',
            title: isEn
                ? 'New report released on industry and innovation trends'
                : isJa
                    ? '産業とイノベーション動向に関するレポート公開'
                    : '专题报告发布，聚焦产业发展与创新趋势',
        },
    ];

    return (
        <>
            <main className="page-home">
                {/* HERO */}
                <section className="hero-section">
                    <div className="hero-carousel" aria-hidden="true">
                        {heroSlides.map((item, index) => (
                            <div
                                key={item.image}
                                className={`hero-carousel-slide ${index === heroIndex ? 'active' : ''}`}
                                style={{ backgroundImage: `url('${item.image}')` }}
                            />
                        ))}
                        <div className="hero-carousel-overlay" />
                    </div>

                    <div className="hero-content">
                        <div className="hero-badge">
                            {isEn
                                ? 'Innovation · Global Collaboration'
                                : isJa
                                    ? 'イノベーション · 国際連携'
                                    : '创新驱动 · 全球协同'}
                        </div>

                        <h1>
                            {isEn
                                ? 'A Platform for Enterprise Services and International Cooperation'
                                : isJa
                                    ? '企業サービスと国際協業のためのプラットフォーム'
                                    : '面向未来的企业服务与国际化合作平台'}
                        </h1>

                        <p className="hero-text">
                            {isEn
                                ? 'We connect industry, talent, technology and global resources to deliver practical solutions for business growth.'
                                : isJa
                                    ? '産業・人材・技術・グローバル資源をつなぎ、企業成長を支える実践的なソリューションを提供します。'
                                    : '聚焦产业、人才、科技与全球资源链接，为企业提供更具成长性的综合解决方案。'}
                        </p>

                        <div className="hero-actions">
                            <Link href="/corporate" className="btn-primary">
                                {isEn ? 'Enterprise Services' : isJa ? '企業サービス' : '了解企业服务'}
                            </Link>
                            <Link href="/seminar" className="btn-secondary">
                                {isEn ? 'View Seminar' : isJa ? 'セミナーを見る' : '查看 Seminar 栏目'}
                            </Link>
                        </div>

                        <div className="hero-stats">
                            <div>
                                <strong>5+</strong>
                                <span>{isEn ? 'Core Service Areas' : isJa ? '主要サービス領域' : '核心服务板块'}</span>
                            </div>
                            <div>
                                <strong>20+</strong>
                                <span>{isEn ? 'Cases & Events' : isJa ? '事例とイベント' : '专题活动与案例'}</span>
                            </div>
                            <div>
                                <strong>3</strong>
                                <span>{isEn ? 'Languages Supported' : isJa ? '多言語対応' : '多语言支持'}</span>
                            </div>
                        </div>
                    </div>

                    {/* 轮播控制：右下角 */}
                    <div className="hero-controls">
                        <button type="button" className="hero-control-btn" onClick={prevSlide} aria-label="Previous slide">
                            ‹
                        </button>

                        <div className="hero-dots" aria-label="Slide indicators">
                            {heroSlides.map((_, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    className={`hero-dot ${index === heroIndex ? 'active' : ''}`}
                                    onClick={() => setHeroIndex(index)}
                                    aria-label={`Go to slide ${index + 1}`}
                                />
                            ))}
                        </div>

                        <button type="button" className="hero-control-btn" onClick={nextSlide} aria-label="Next slide">
                            ›
                        </button>
                    </div>
                </section>

                {/* 精选案例 */}
                <section className="section-wrap">
                    <div className="section-head">
                        <p>{isEn ? 'Featured' : isJa ? '注目コンテンツ' : '精选案例'}</p>
                        <h2>{isEn ? 'Selected Cases' : isJa ? 'ケース紹介' : '聚焦企业成长与资源链接'}</h2>
                        <div className="section-subtitle">
                            {isEn
                                ? 'Enterprise service, event support, talent cultivation and technology exchange.'
                                : isJa
                                    ? '企業サービス、イベント支援、人材育成、技術交流を紹介します。'
                                    : '围绕企业服务、活动支持、人才培育与科技交流，打造更具连接性的内容呈现。'}
                        </div>
                    </div>

                    <div className="featured-horizontal">
                        {featuredCards.map((item) => (
                            <Link href={item.href} key={item.title} className="featured-card">
                                <span className="featured-type">{item.type}</span>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                                <span className="featured-more">{isEn ? 'View details →' : isJa ? '詳細を見る →' : '查看详情 →'}</span>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* 新闻 */}
                <section className="section-wrap section-strip">
                    <div className="section-head">
                        <p>{isEn ? 'Latest News' : isJa ? '最新情報' : '最新动态'}</p>
                        <h2>{isEn ? 'News and Updates' : isJa ? 'ニュースと更新情報' : '关注企业、产业与国际化相关资讯'}</h2>
                        <div className="section-subtitle">
                            {isEn
                                ? 'Recent news, activities and featured reports.'
                                : isJa
                                    ? '最近のニュース、活動情報、レポートを掲載します。'
                                    : '这里展示近期新闻、活动信息与专题内容，形成首页内容入口。'}
                        </div>
                    </div>

                    <div className="news-row">
                        {newsList.map((item) => (
                            <Link href={item.href} key={item.title} className="news-card">
                                <div className="news-date">{item.date}</div>
                                <h3>{item.title}</h3>
                                <span className="featured-more">{isEn ? 'Read more →' : isJa ? '続きを読む →' : '阅读更多 →'}</span>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* 快捷入口 */}
                <section className="section-wrap">
                    <div className="quick-links">
                        <Link href="/seminar" className="quick-link">
                            <span>Seminar</span>
                            <small>{isEn ? 'Forum / Consulting / Talent' : isJa ? 'フォーラム / コンサル / 人材' : '论坛 / 咨询 / 人才'}</small>
                        </Link>
                        <Link href="/report" className="quick-link">
                            <span>Report</span>
                            <small>{isEn ? 'Research / Insights' : isJa ? '研究 / 分析' : '研究报告 / 洞察分析'}</small>
                        </Link>
                        <Link href="/tour" className="quick-link">
                            <span>Tour</span>
                            <small>{isEn ? 'Tech Tour / Visits' : isJa ? 'テックツアー / 視察' : '科技之旅 / 参访交流'}</small>
                        </Link>
                    </div>
                </section>
            </main>
        </>
    );
}
