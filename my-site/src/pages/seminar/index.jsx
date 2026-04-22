import Link from 'next/link';
import { useLanguage } from '../../context/LanguageContext';
import { t } from '../../data/copy';
import SimpleCarousel from '../../components/Carousel';
import HeroBanner from '../../components/HeroBanner';

export default function SeminarIndexPage() {
    const { lang } = useLanguage();

    const slides = [
        {
            image: '/images/seminar/slide-1.jpg',
            title: lang === 'en' ? 'Innovation Collaboration' : lang === 'ja' ? 'イノベーション連携' : '创新合作',
            desc:
                lang === 'en'
                    ? 'Connect with industry partners, research teams, and global innovation resources.'
                    : lang === 'ja'
                        ? '産業パートナー、研究チーム、グローバルなイノベーション資源をつなぎます。'
                        : '连接产业伙伴、科研团队与全球创新资源。'
        },
        {
            image: '/images/seminar/slide-2.jpg',
            title: lang === 'en' ? 'Forum Services' : lang === 'ja' ? 'フォーラムサービス' : '服务中关村论坛',
            desc:
                lang === 'en'
                    ? 'Join the forum, participate in competitions, technology exchange and cooperation activities.'
                    : lang === 'ja'
                        ? 'フォーラム参加、技術交流、協業活動、大会参加をサポートします。'
                        : '支持论坛参与、技术交流、合作活动与大赛对接。'
        },
        {
            image: '/images/seminar/slide-3.jpg',
            title: lang === 'en' ? 'Global Talent' : lang === 'ja' ? '国際人材育成' : '国际化人才培育',
            desc:
                lang === 'en'
                    ? 'Develop cross-cultural and international business capabilities.'
                    : lang === 'ja'
                        ? '異文化コミュニケーションと国際ビジネス能力を育成します。'
                        : '培养跨文化与国际商务能力。'
        }
    ];

    const cards = [
        {
            href: '/seminar/forum',
            title: lang === 'en' ? 'Zhongguancun Forum Service' : lang === 'ja' ? '中関村フォーラムサービス' : '服务中关村论坛',
            desc:
                lang === 'en'
                    ? 'Forum participation, technology exchange, achievement release, and cooperation matching.'
                    : lang === 'ja'
                        ? 'フォーラム参加、技術交流、成果発表、協業マッチング。'
                        : '论坛参与、技术交流、成果发布、合作对接。'
        },
        {
            href: '/seminar/consulting',
            title: lang === 'en' ? 'Enterprise Consulting' : lang === 'ja' ? '企業コンサルティング' : '企业咨询',
            desc:
                lang === 'en'
                    ? 'Support for market expansion, project landing, resource matching, and cross-border cooperation.'
                    : lang === 'ja'
                        ? '市場開拓、プロジェクト実装、資源連携、越境協力を支援します。'
                        : '支持市场拓展、项目落地、资源对接与跨境合作。'
        },
        {
            href: '/seminar/talent',
            title: lang === 'en' ? 'International Talent Development' : lang === 'ja' ? '国際人材育成' : '国际化人才培育',
            desc:
                lang === 'en'
                    ? 'Cross-cultural training, business etiquette, workplace communication, and company visits.'
                    : lang === 'ja'
                        ? '異文化研修、ビジネスマナー、職場コミュニケーション、企業訪問。'
                        : '跨文化培训、商务礼仪、职场沟通与企业参访。'
        },
        {
            href: '/seminar/cocreate',
            title: lang === 'en' ? 'Co-Creation Day' : lang === 'ja' ? '共創デー' : '共创日',
            desc:
                lang === 'en'
                    ? 'Reserved section for future service content.'
                    : lang === 'ja'
                        ? '今後のサービス内容を掲載する予定のセクションです。'
                        : '预留栏目，后续补充服务内容。'
        }
    ];

    return (
        <div>
            <HeroBanner
                title={t(lang, 'seminarTitle')}
                subtitle={t(lang, 'seminarSubtitle')}
                image="/images/seminar/banner.jpg"
            />

            <section className="page-section">
                <div className="container">
                    <SimpleCarousel slides={slides} />
                </div>
            </section>

            <section className="page-section">
                <div className="container">
                    <h2 className="section-title">
                        {lang === 'en' ? 'Our Services' : lang === 'ja' ? 'サービス一覧' : '服务内容'}
                    </h2>
                    <p className="section-subtitle">
                        {lang === 'en'
                            ? 'Choose the service that best fits your needs.'
                            : lang === 'ja'
                                ? 'ご希望に合ったサービスをお選びください。'
                                : '请选择最符合您需求的服务。'}
                    </p>

                    <div className="service-card-grid">
                        {cards.map((card) => (
                            <Link href={card.href} key={card.href} className="service-card">
                                <h3>{card.title}</h3>
                                <p>{card.desc}</p>
                                <span className="service-card-link">
                                    {lang === 'en' ? 'Learn more' : lang === 'ja' ? '詳しく見る' : '了解更多'}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
