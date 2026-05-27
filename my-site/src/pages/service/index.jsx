import Link from 'next/link';
import { useLanguage } from '../../context/LanguageContext';
import SimpleCarousel from '../../components/Carousel';
import HeroBanner from '../../components/HeroBanner';

export default function ServiceIndexPage() {
    const { lang } = useLanguage();

    const slides = [
        {
            image: '/images/service/slide-1.jpg',
            title: lang === 'en' ? 'Innovation Collaboration' : lang === 'ja' ? 'イノベーション連携' : '创新合作',
            desc: lang === 'en' ? 'Connect with industry partners, research teams, and global innovation resources.' : lang === 'ja' ? '産業パートナー、研究チーム、グローバルなイノベーション資源をつなぎます。' : '连接产业伙伴、科研团队与全球创新资源。'
        },
        {
            image: '/images/service/slide-2.jpg',
            title: lang === 'en' ? 'Forum Services' : lang === 'ja' ? 'フォーラムサービス' : '服务中关村论坛',
            desc: lang === 'en' ? 'Join the forum, participate in competitions, technology exchange and cooperation activities.' : lang === 'ja' ? 'フォーラム参加、技術交流、協業活動、大会参加をサポートします。' : '支持论坛参与、技术交流、合作活动与大赛对接。'
        },
        {
            image: '/images/service/slide-3.jpg',
            title: lang === 'en' ? 'Global Talent' : lang === 'ja' ? '国際人材育成' : '国际化人才培育',
            desc: lang === 'en' ? 'Develop cross-cultural and international business capabilities.' : lang === 'ja' ? '異文化コミュニケーションと国際ビジネス能力を育成します。' : '培养跨文化与国际商务能力。'
        }
    ];

    const cards = [
        {
            href: '/service/forum',
            title: lang === 'en' ? 'Zhongguancun Forum Service' : lang === 'ja' ? '中関村フォーラムサービス' : '服务中关村论坛',
            desc: lang === 'en' ? 'Forum participation, technology exchange, achievement release, and cooperation matching.' : lang === 'ja' ? 'フォーラム参加、技術交流、成果発表、協業マッチング。' : '论坛参与、技术交流、成果发布、合作对接。'
        },
        {
            href: '/service/consulting',
            title: lang === 'en' ? 'Enterprise Consulting' : lang === 'ja' ? '企業コンサルティング' : '企业咨询',
            desc: lang === 'en' ? 'Support for market expansion, project landing, resource matching, and cross-border cooperation.' : lang === 'ja' ? '市場開拓、プロジェクト実装、資源連携、越境協力を支援します。' : '支持市场拓展、项目落地、资源对接与跨境合作。'
        },
        {
            href: '/service/talent',
            title: lang === 'en' ? 'International Talent Development' : lang === 'ja' ? '国際人材育成' : '国际化人才培育',
            desc: lang === 'en' ? 'Cross-cultural training, business etiquette, workplace communication, and company visits.' : lang === 'ja' ? '異文化研修、ビジネスマナー、職場コミュニケーション、企業訪問。' : '跨文化培训、商务礼仪、职场沟通与企业参访。'
        },
    ];

    return (
        <>
            <HeroBanner
                title={lang === 'en' ? 'Service Overview' : lang === 'ja' ? 'サービス概要' : '服务总览'}
                subtitle={lang === 'en' ? 'Empowering your cross-border business.' : lang === 'ja' ? '越境ビジネスをエンパワーメントします。' : '全方位赋能您的跨境业务发展。'}
                image="/images/service/banner.jpg"
            />

            <section className="section-wrap">
                <SimpleCarousel slides={slides} />
            </section>

            <section className="section-wrap">
                <div className="section-head">
                    <h2 className="section-title">
                        {lang === 'en' ? 'Our Services' : lang === 'ja' ? 'サービス一覧' : '服务内容'}
                    </h2>
                    <p className="section-subtitle">
                        {lang === 'en' ? 'Choose the service that best fits your needs.' : lang === 'ja' ? 'ご希望に合ったサービスをお選びください。' : '请选择最符合您需求的服务。'}
                    </p>
                </div>

                <div className="quick-links">
                    {cards.map((card) => (
                        <Link href={card.href} key={card.href} className="quick-link">
                            <span>{card.title}</span>
                            <small>{card.desc}</small>
                        </Link>
                    ))}
                </div>
            </section>
        </>
    );
}