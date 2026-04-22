import Link from 'next/link';
import { useLanguage } from '../../context/LanguageContext';

export default function SeminarCoCreationDayPage() {
    const { lang } = useLanguage();
    const isEn = lang === 'en';
    const isJa = lang === 'ja';

    const title = isEn ? 'Co-Creation Day' : isJa ? '共創デー' : '共创日';
    const subtitle = isEn
        ? 'A reserved section for future content.'
        : isJa
            ? '今後のコンテンツのための予約セクションです。'
            : '预留栏目，后续补充内容。';

    return (
        <div className="page-service">
            <section className="service-hero">
                <div className="service-hero-overlay" />
                <div className="container service-hero-inner">
                    <div className="service-breadcrumb">
                        <Link href="/seminar">Seminar</Link>
                        <span>/</span>
                        <span>{title}</span>
                    </div>

                    <h1 className="service-title">{title}</h1>
                    <p className="service-subtitle">{subtitle}</p>
                </div>
            </section>

            <section className="service-main">
                <div className="container service-grid-layout">
                    <div className="service-column service-column-large">
                        <div className="glass-card placeholder-card">
                            <div className="placeholder-line short" />
                            <div className="placeholder-block" />
                            <div className="placeholder-block" />
                        </div>
                    </div>

                    <div className="service-column service-column-side">
                        <div className="glass-card placeholder-card">
                            <div className="placeholder-line medium" />
                            <div className="placeholder-block small" />
                        </div>

                        <div className="glass-card placeholder-card">
                            <div className="placeholder-line medium" />
                            <div className="placeholder-block small" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="service-footer-cta">
                <div className="container">
                    <div className="cta-card">
                        <h2>{isEn ? 'Back to Seminar' : isJa ? 'セミナー一覧へ戻る' : '返回专题活动列表'}</h2>
                        <Link href="/seminar" className="btn btn-primary">
                            {isEn ? 'Go Back' : isJa ? '戻る' : '返回'}
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
