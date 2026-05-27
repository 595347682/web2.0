import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ALL_NEWS } from '../data/news';
import { useLanguage } from '../context/LanguageContext';
import Image from 'next/image';

const heroSlides = [
    { image: '/images/home-hero-1zgc.png' },
    { image: '/images/home-hero-2tech.jpg' },
    { image: '/images/home-hero-3world.png' },
];

export default function HomePage() {
    const { lang } = useLanguage();
    const isEn = lang === 'en';
    const isJa = lang === 'ja';

    const getLocalTitle = (titleObj) => {
        if (!titleObj) return '';
        if (isEn) return titleObj.en || titleObj.zh || titleObj.ja;
        if (isJa) return titleObj.ja || titleObj.en || titleObj.zh;
        return titleObj.zh || titleObj.en || titleObj.ja;
    };

    const latestNews = ALL_NEWS.slice(0, 3);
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

    return (
        <>
            <main className="page-home">
                {/* ================= HERO ================= */}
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

                    <div 
                        className="hero-content" 
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center', 
                            textAlign: 'center',  
                            maxWidth: '1100px',   
                            margin: '0 auto'
                        }}
                    >
                        <div className="hero-badge" style={{ marginBottom: '24px' }}>
                            {isEn
                                ? 'Innovation · Global Collaboration'
                                : isJa
                                    ? 'イノベーション · 国際連携'
                                    : '创新驱动 · 全球协同'}
                        </div>

                        <h1 style={{ maxWidth: '960px', margin: '0 auto' }}>
                            {isEn
                                ? <>The birthplace of China’s sci-tech innovation,<br/>the cradle of original innovation,<br/>and the frontline of independent innovation</>
                                : isJa
                                    ? <>中国科学技術イノベーションの発祥地であり、<br/>源泉的革新の源流地、そして自主的革新の主戦場</>
                                    : <>中国科技创新出发地，<br/>原始创新策源地和自主创新主阵地</>}
                        </h1>

                        <div 
                            className="hero-stats" 
                            style={{ 
                                width: '100%', 
                                display: 'flex', 
                                justifyContent: 'center', 
                                gap: '20px', 
                                marginTop: '48px', 
                                textAlign: 'left'         
                            }}
                        >
                            <div style={{ flex: '1', minWidth: '280px', maxWidth: '340px' }}>
                                <strong>
                                {isEn ? 'A Thriving Hub for Innovators' : isJa ? '革新人材が育つ理想の地' : '创新人才沃土'}
                                </strong>
                                <span>{isEn ? 'Home to 92 universities, over 1,000 research institutes, 145 National Key Laboratories in Beijing, and 16 university science parks. Our talent pool includes 830 Academicians of the CAS and CAE, as well as 431 Highly Cited Researchers' : isJa ? '92校の大学、1,000を超える研究機関、北京に位置する145カ所の全国重点実験室、16カ所の大学サイエンスパークが集結しています。また、両院院士（中国科学院・中国工程院）830名、高被引用論文著者（高被引科学者）延べ431名を擁しています' : '汇聚92所高校、1000余家科研院所、145家在京全国重点实验室、16家大学科技园、830位两院院士、高被引科学家431人次'}</span>
                            </div>
                            <div style={{ flex: '1', minWidth: '280px', maxWidth: '340px' }}>
                                 <strong>
                                {isEn ? 'Venture Capital Hub' : isJa ? '投資エコシステムのハブ' : '创投生态枢纽'}
                                </strong>
                                <span>{isEn ? 'Active with 69 national-level technology business incubators, 2,107 registered private equity (PE) and venture capital (VC) fund managers, and a total asset under management (AUM) of 3.7 trillion RMB' : isJa ? '69カ所の国家級テクノロジー企業インキュベーターが稼働し、登録済みのプライベート・エクイティ（PE）およびベンチャーキャピタル（VC）のファンドマネージャーは2,107社、その管理資産残高は3.7兆元に達しています' : '活跃69家国家级科技企业孵化器，登记备案的私募股权、创业投资基金管理人2107家，管理基金规模3.7万亿元'}</span>
                            </div>
                            <div style={{ flex: '1', minWidth: '280px', maxWidth: '340px' }}>
                                 <strong>
                                {isEn ? 'Leading Tech Enterprise' : isJa ? '技術を牽引する有力企業' : '科技领军企业'}
                                </strong>
                                <span>{isEn ? 'Home to 19,600 national high-tech enterprises and 92 unicorns, ranking 2nd among cities worldwide. With 487 listed companies and a total corporate revenue of 8.7 trillion RMB, it ranks 1st among all 178 National High-tech Zones in China' : isJa ? '国家級ハイテク企業1.96万社、ユニコーン企業92社を擁し、都市別では世界第2位を誇ります。上場企業は487社に達し、企業の総収入は8.7兆元と、中国全土178カ所の国家級ハイテク区の中で第1位に輝いています' : '拥有国家级高新技术企业1.96万家，独角兽企业92家、位列全球城市第2位，上市企业487家，企业总收入8.7万亿元，在全国178家国家高新区中第1名'}</span>
                            </div>
                        </div>
                    </div>

                    <div className="hero-controls">
                        <button type="button" className="hero-control-btn" onClick={prevSlide} aria-label="Previous slide">‹</button>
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
                        <button type="button" className="hero-control-btn" onClick={nextSlide} aria-label="Next slide">›</button>
                    </div>
                </section>

                {/* ================= 战略纵深：历史沿革与未来产业 ================= */}
                <section className="section-wrap" style={{ marginTop: '60px', marginBottom: '16px' }}>
                  <div className="section-head">
                    <p>{isEn ? 'About & Vision' : isJa ? '概要とビジョン' : '关于与愿景'}</p>
                    <h2>{isEn ? 'Deepening Innovation, Shaping the Future' : isJa ? 'イノベーションを深耕し、未来を創る' : '深耕中日创新生态，前瞻布局未来产业'}</h2>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', width: '100%' }}>
                    <div className="featured-card" style={{
                      width: '100%', 
                      padding: '40px',
                      borderRadius: '12px', 
                      backgroundColor: '#fff',
                      flexDirection: 'column',
                      position: 'relative',
                      gap: '40px' 
                    }}>
                      
                      {/* 中关村发展历程 ----------------- */}
                      <div>
                        <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span style={{ width: '6px', height: '24px', backgroundColor: '#2563eb', borderRadius: '4px' }}></span>
                          {isEn ? 'The History of Zhongguancun' : isJa ? '中関村の発展の歩み' : '中关村发展历程'}
                        </h3>

                        <div style={{ position: 'relative', paddingLeft: '24px' }}>
                          <div style={{ position: 'absolute', left: '7px', top: '8px', bottom: '0', width: '2px', backgroundColor: '#e2e8f0' }}></div>

                          <div style={{ position: 'relative', marginBottom: '24px' }}>
                            <div style={{ position: 'absolute', left: '-22px', top: '6px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#94a3b8', border: '2px solid #fff', boxShadow: '0 0 0 1px #e2e8f0' }}></div>
                            <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#64748b' }}>{isJa ? '中関村の起源：1980年代初頭の「電子一条街」（1983年1月～1988年4月）' : isEn ? 'The Origins of Zhongguancun: The "Electronics Street" in the Early 1980s (January 1983 – April 1988)' : '中关村起源于20世纪80年代初电子一条街（1983年1月～1988年4月）'}</div>
                            <div style={{ fontSize: '15px', color: '#475569', marginTop: '4px', lineHeight: '1.6' }}>
                              {isEn ? 'On October 23, 1980, Chen Chunxian, a researcher at the Institute of Physics of the Chinese Academy of Sciences who had visited Silicon Valley in the United States twice, together with six other scientific and technical personnel, established the Advanced Technology Development Service Department of the Beijing Plasma Society with the support of the Beijing Association for Science and Technology. This move marked the beginning of scientific and technical personnel engaging with the market and starting their own businesses. Around 1984, a number of scientific and technical personnel in the Zhongguancun area "plunged into the sea" of business. Through the establishment of private technology enterprises, they explored ways to transform scientific and technological achievements into productive forces. By 1987, nearly 100 technology enterprises, represented by the "Two Tongs and Two Hais" (namely Stone Group, Xintong, Kehai, and Jinghai), had gathered in the area extending north from Baishiqiao along Baiyi Road (now Zhongguancun Street) to Chengfu Road and Zhongguancun Road, and east to Xueyuan Road, forming an area shaped like the uppercase letter "F," which people came to call the "Electronics Street."' : 
                               isJa ? '1980年10月23日、それまでに2度米国シリコンバレーを視察した中国科学院物理研究所の研究員である陳春先は、6名の科学技術者と共に、北京市科学技術協会の支援を受けて「北京プラズマ学会先端技術開発サービス部」を設立した。この動きは、科学技術者が市場へ向き合い、自ら起業する先駆けとなった。1984年前後、中関村地域には「下海（ビジネスの世界に飛び込むこと）」をする科学技術者が現れ、彼らは民営ハイテク企業を創設することで、科学技術の成果を生産力へと転換する道を模索した。1987年までには、「両通両海」（四通公司、信通公司、科海公司、京海公司）を代表とする100社近いハイテク企業が、白石橋から白頤路（現・中関村大街）沿いに北は成府路・中関村路まで、西は海淀路一帯、東は学院路までの一帯に集結した。これらが大文字の「F」のような形を描いたことから、人々はここを「電子一条街」と呼ぶようになった。' : 
                               '1980年10月23日，此前曾两次到美国硅谷参考的中国科学院物理研究所研究员陈春先与6名科技人员一起，在北京市科学技术协会的支持下，成立北京等离子体学会先进技术发展服务部。这一举动拉开了科技人员面向市场、自主创业的序幕。1984年前后，中关村地区有了一批“下海”经商的科技人员，他们通过创办民营科技企业的方式，探索科技成果转化为生产力的途径。到1987年，以“两通两海”（即四通公司、信通公司、科海公司、京海公司）为代表的近百家科技企业聚集在自白石桥起沿白颐路（今中关村大街）向北至成府路和中关村路至海淀路一带、东至学院路，形成大写的英文字母“F”型地区，被人们称为“电子一条街”。'}
                            </div>
                          </div>

                          <div style={{ position: 'relative', marginBottom: '24px' }}>
                            <div style={{ position: 'absolute', left: '-22px', top: '6px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#94a3b8', border: '2px solid #fff', boxShadow: '0 0 0 1px #e2e8f0' }}></div>
                            <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#64748b' }}>{isJa ? '北京市新技術産業開発試験区期（1988年5月～1999年5月）' : isEn ? 'The Period of Beijing New Technology Industry Development Experimental Zone (May 1988 – May 1999)' : '北京市新技术产业开发试验区时期 (1988年5月～1999年5月)'}</div>
                            <div style={{ fontSize: '15px', color: '#475569', marginTop: '4px', lineHeight: '1.6' }}>
                              {isEn ? 'On May 10, 1988, the State Council officially approved the "Provisional Regulations on the Beijing New Technology Industry Development Experimental Zone," specifying that an area of approximately 100 square kilometers centered on the Zhongguancun area in Haidian District, Beijing, be designated as the policy zone for the experimental zone. On May 20, the Beijing Municipal Government issued the "Provisional Regulations on the Beijing New Technology Industry Development Experimental Zone," formally establishing the Beijing New Technology Industry Development Experimental Zone. In April 1994, the State Science and Technology Commission approved the inclusion of the Fengtai Park and Changping Park into the policy scope of the experimental zone. In January 1999, approved by the State Science and Technology Commission, the area of the experimental zone was adjusted again to include the Electronics City and Yizhuang Park. From then on, the Beijing New Technology Industry Development Experimental Zone formed a spatial pattern of "one zone, five parks."' : 
                               isJa ? '1988年5月10日、国務院は「北京市新技術産業開発試験区暫定条例」を正式に承認し、北京市海淀区の中関村地区を中心として、約100平方キロメートルの範囲を同試験区の政策適用区域と定めた。5月20日、北京市政府は「北京市新技術産業開発試験区暫定条例」を公布し、これにより北京市新技術産業開発試験区が正式に発足した。1994年4月、国家科学技術委員会は豊台園、昌平園を試験区の政策範囲内に組み入れることを承認した。1999年1月、国家科学技術委員会の承認を経て試験区の区域が再度調整され、電子城、亦荘園が政策範囲内に組み入れられた。これ以降、北京市新技術産業開発試験区は「一区五園」の空間的枠組みを形成した。' : 
                               '1988年5月10日，国务院正式批准《北京市新技术产业开发试验区暂行条例》，并规定，以中关村地区为中心，在北京市海淀区划出100平方公里左右的区域为北京市新技术产业开发试验区的政策区范围。5月20日，北京市政府印发《北京市新技术产业开发试验区暂行条例》，由此，北京市新技术产业开发试验区正式成立。1994年4月，国家科学技术委员会批准将丰台园、昌平园纳入实验区政策区范围。1999年1月，经国家科委批准，试验区区域再次调整，将电子城、亦庄园纳入实验区政策区范围。从此，北京市新技术产业开发试验区形成“一区五园”的空间格局。'}
                            </div>
                          </div>

                          <div style={{ position: 'relative', marginBottom: '24px' }}>
                            <div style={{ position: 'absolute', left: '-22px', top: '6px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#94a3b8', border: '2px solid #fff', boxShadow: '0 0 0 1px #e2e8f0' }}></div>
                            <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#64748b' }}>{isJa ? '中関村科技園区期（1999年6月～2009年2月）' : isEn ? 'The Period of Zhongguancun Science Park (June 1999 – February 2009)' : '中关村科技园区时期（1999年6月～2009年2月）'}</div>
                            <div style={{ fontSize: '15px', color: '#475569', marginTop: '4px', lineHeight: '1.6' }}>
                              {isEn ? 'On June 5, 1999, the State Council issued the "Reply Concerning Issues Related to the Construction of Zhongguancun Science Park," principle-approving the opinions on accelerating the construction of Zhongguancun Science Park and the development plan for the park as submitted in the "Request for Instructions on Implementing the Strategy of Invigorating the Country through Science and Education and Accelerating the Construction of Zhongguancun Science Park" by the Beijing Municipal Government and the Ministry of Science and Technology. On August 10, the Beijing Municipal Government issued a notice deciding to rename the Beijing New Technology Industry Development Experimental Zone Management Committee to the Zhongguancun Science Park Management Committee. On January 17, 2006, with the approval of the State Council, the National Development and Reform Commission announced the fifth batch of 20 national-level development zones (No. 3 of 2006). The adjusted total area of the Zhongguancun Science Park reached 23,252.29 hectares, including Haidian Park, Fengtai Park, Changping Park, Desheng Park (including Yonghe Park), Electronics City (including Jianxiang Park), Yizhuang Park (including Tongzhou Optomechatronics Integration Park and Tongzhou Environmental Protection Park), Shijingshan Park, and the Daxing Biomedical Industry Base, forming a spatial pattern of "one zone, ten parks."' : 
                               isJa ? '1999年6月5日、国務院は「中関村科技園区建設に関する問題への回答」を通達し、北京市政府と科学技術部による「科学教育による国家振興戦略の実施および中関村科技園区の建設加速に関する請示」における、中関村科技園区の建設加速に関する意見および発展計画を原則として承認した。8月10日、北京市政府は通知を発出し、北京市新技術産業開発試験区管理委員会を「中関村科技園区管理委員会」に改称することを決定した。2006年1月17日、国務院の承認を経て、国家発展改革委員会は第5陣として審査を通過した20の国家級開発区を公告した（2006年第3号）。調整後の中関村科技園区の総面積は23,252.29ヘクタールとなり、海淀園、豊台園、昌平園、徳勝園（雍和園を含む）、電子城（健翔園を含む）、亦荘園（通州光機電一体化園区および通州環境保護園区を含む）、石景山園、大興生物医薬産業基地などが含まれ、「一区十園」の空間的枠組みを形成した。' : 
                               '1999年6月5日，国务院印发《关于建设中关村科技园区有关问题的批复》，原则同意北京市政府和科技部《关于实施科教兴国战略，加快建设中关村科技园区的请示》中关于加快建设中关村科技园区的意见和关于中关村科技园区的发展规划。8月10日，北京市政府发出通知，决定将北京市新技术产业开发试验区管理委员会更名为中关村科技园区管理委员会。2006年1月17日，经国务院批准，国家发展改革委公告第五批通过审批的20家国家级开发区（2006年第3号）。调整后的中关村科技园区总面积为23252.29公顷，包括海淀园、丰台园、昌平园、德胜园（含雍和园）、电子城（含健翔园）、亦庄园（包括通州光机电一体化园区和通州环保园区）、石景山园、大兴生物医药产业基地等，形成了“一区十园”的空间格局。'}
                            </div>
                          </div>

                          <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', left: '-24px', top: '6px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#2563eb', border: '3px solid #fff', boxShadow: '0 0 0 2px #bfdbfe' }}></div>
                            <div style={{ fontSize: '18px', fontWeight: '900', color: '#2563eb', marginBottom: '12px' }}>
                              {isJa ? '中関村国家自主創新示範区期（2009年3月～）' : isEn ? 'The Period of Zhongguancun National Innovation Demonstration Zone (March 2009 – )' : '中关村国家自主创新示范区时期(2009年3月～）'}
                            </div>
                            
                            <div style={{ 
                                backgroundColor: '#f8fafc', 
                                padding: '24px', 
                                borderRadius: '12px', 
                                border: '1px solid #e2e8f0',
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '24px',
                                alignItems: 'center'
                            }}>
                               

                            <div style={{ flex: '1 1 240px', maxWidth: '320px', margin: '0 auto', position: 'relative', height: '200px' }}>
                                <Image 
                                  src="/images/homepage/zgc-featured-parks.jpg" 
                                  alt="ZGC Featured Parks and Logos" 
                                  fill
                                  style={{ 
                                  borderRadius: '8px', 
                                  border: '1px solid #e2e8f0', 
                                  objectFit: 'cover'
                                  }} 
                                />
                            </div>

                                <div style={{ flex: '2 1 340px' }}>
                                    <p style={{ fontSize: '15px', color: '#334155', lineHeight: '1.85', margin: 0, textAlign: 'justify' }}>
                                        {isEn ? `On March 13, 2009, the State Council's "Reply Concerning the Consent to Support the Construction of the Zhongguancun National Innovation Demonstration Zone" was released, clearly defining the new positioning of the Zhongguancun Science Park as a national innovation demonstration zone, with the goal of becoming a globally influential center for scientific and technological innovation. On December 23, 2010, the 22nd meeting of the Standing Committee of the 13th Beijing Municipal People's Congress voted to pass the "Regulations of the Zhongguancun National Innovation Demonstration Zone." The regulations clearly state: "The Zhongguancun National Innovation Demonstration Zone is composed of multiple parks, including Haidian Park, Fengtai Park, Changping Park, Electronics City, Yizhuang Park, Desheng Park, Shijingshan Park, Yonghe Park, Tongzhou Park, the Daxing Biomedical Industry Base, and other areas delineated by the Municipal People's Government in accordance with the approval of the State Council." On October 13, 2012, the State Council approved the adjustment of the spatial scale and layout of the Zhongguancun National Innovation Demonstration Zone, increasing the number of parks from the original ten to sixteen. These include Dongcheng Park, Xicheng Park, Chaoyang Park, Haidian Park, Fengtai Park, Shijingshan Park, Mentougou Park, Fangshan Park, Tongzhou Park, Shunyi Park, Daxing-Yizhuang Park, Changping Park, Pinggu Park, Huairou Park, Miyun Park, and Yanqing Park.` : 
                                         isJa ?  `2009年3月13日、国務院の「中関村科技園区における国家自主創新示範区の建設支援に関する回答」が発表され、中関村科技園区の新たな位置づけを「国家自主創新示範区（国家レベルの自主イノベーション実証ゾーン）」とし、世界的な影響力を持つ科学技術イノベーションセンターとなることを目標とすることが明確化された。2010年12月23日、北京市第13期人民代表大会常務委員会第22回会議において「中関村国家自主創新示範区条例」が可決された。同条例は、「中関村国家自主創新示範区は、海淀園、豊台園、昌平園、電子城、亦荘園、徳勝園、石景山園、雍和園、通州園、大興生物医薬産業基地、および市人民政府が国務院の承認を経て劃定したその他の区域など、複数の園区によって構成される」と明確に規定している。2012年10月13日、国務院は中関村国家自主創新示範区の空間規模およびレイアウトの調整を承認し、従来の「一区十園」から「一区十六園」へと拡大した。これには東城園、西城園、朝陽園、海淀園、豊台園、石景山園、門頭溝園、房山園、通州園、順義園、大興亦荘園、昌平園、平谷園、懐柔園、密雲園、延慶園の各園区が含まれる。` : 
                                         <span>2009年3月13日，国务院《关于同意支持中关村科技园区建设国家自主创新示范区的批复》发布，明确中关村科技园区的新定位是国家自主创新示范区，目标是成为具有全球影响力的科技创新中心。2010年12月23日，北京市十三届人大常委会第二十二次会议表决通过《中关村国家自主创新示范区条例》。该条例明确规定：“中关村国家自主创新示范区由海淀园、丰台园、昌平园、电子城、亦庄园、德胜园、石景山园、雍和园、通州园、大兴生物医药产业基地以及市人民政府根据国务院批准划定的其他区域等多园构成。”2012年10月13日，国务院批复同意调整中关村国家自主创新示范区空间规模和布局，由原来的一区十园增加为一区十六园，包括东城园、西城园、朝阳园、海淀园、丰台园、石景山园、门头沟园、房山园、通州园、顺义园、大兴亦庄园、昌平园、平谷园、怀柔园、密云园、延庆园等园区。</span>}
                                    </p>
                                </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div style={{ width: '100%', height: '1px', backgroundColor: '#e2e8f0' }}></div>


                      {/* ----------------- 事务所沿革 ----------------- */}
                      <div>
                        <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span style={{ width: '6px', height: '24px', backgroundColor: '#2563eb', borderRadius: '4px' }}></span>
                          {isEn ? 'Changes of The Representative Office' : isJa ? '事務所沿革' : '事务所沿革'}
                        </h3>

                        <div style={{ position: 'relative', paddingLeft: '24px' }}>
                          <div style={{ position: 'absolute', left: '7px', top: '8px', bottom: '0', width: '2px', backgroundColor: '#e2e8f0' }}></div>

                          <div style={{ position: 'relative', marginBottom: '24px' }}>
                            <div style={{ position: 'absolute', left: '-22px', top: '6px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#94a3b8', border: '2px solid #fff', boxShadow: '0 0 0 1px #e2e8f0' }}></div>
                            <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#64748b' }}>2001{isJa ? '年' : isEn ? '' : '年'}</div>
                            <div style={{ fontSize: '15px', color: '#475569', marginTop: '4px', lineHeight: '1.6' }}>
                              <strong style={{ color: '#334155' }}>{isEn ? 'Embarking on a New Journey.' : isJa ? '日本進出の第一歩。' : '扬帆启航，破局东瀛。'}</strong><br/>
                              {isEn ? 'Established in Tokyo, officially undertaking the core functions of the "Zhongguancun Science Park Management Committee Tokyo Liaison Office," serving as ZGC\'s pioneering outpost in Japan.' : 
                               isJa ? '東京都中央区日本橋本町2-8-6 日本橋ビル2Fにて設立され、「中関村科技園区管委会東京連絡処」の主要機能を全面的に継承。中関村の日本における先駆的な拠点となる。' : 
                               '北京中关村日本驻在事务所于东京中央区日本橋本町2-8-6 日本橋大厦2F正式成立，全面承接同年12月挂牌的“中关村科技园区管委会东京联络处”核心职能，成为中关村出海日本的先锋阵地。'}
                            </div>
                          </div>

                          <div style={{ position: 'relative', marginBottom: '24px' }}>
                            <div style={{ position: 'absolute', left: '-22px', top: '6px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#94a3b8', border: '2px solid #fff', boxShadow: '0 0 0 1px #e2e8f0' }}></div>
                            <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#64748b' }}>2007{isJa ? '年' : isEn ? '' : '年'}</div>
                            <div style={{ fontSize: '15px', color: '#475569', marginTop: '4px', lineHeight: '1.6' }}>
                              <strong style={{ color: '#334155' }}>{isEn ? 'Cultivating the Ecosystem.' : isJa ? 'エコシステムの深耕と知のネットワーク構築。' : '深耕生态，链接智库。'}</strong><br/>
                              {isEn ? 'Moved to 12F, Park Axis Nihonbashi Stage, 1-37-10 Nihonbashihakozakicho, Chuo-ku, Tokyo' : 
                               isJa ? '东京中央区日本橋蛎殻町1-37-10 パークアクシス日本橋ステージ12Fへ移転' : 
                               '迁至东京中央区日本橋蛎殻町1-37-10 パークアクシス日本橋ステージ12层'}
                            </div>
                          </div>

                          <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', left: '-24px', top: '6px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#2563eb', border: '3px solid #fff', boxShadow: '0 0 0 2px #bfdbfe' }}></div>
                            <div style={{ fontSize: '18px', fontWeight: '900', color: '#2563eb', marginBottom: '8px' }}>
                              2021{isJa ? '年および未来' : isEn ? ' & Beyond' : '年及未来'}
                            </div>
                            
                            <div style={{ 
                                backgroundColor: '#f8fafc', 
                                padding: '24px', 
                                borderRadius: '12px', 
                                border: '1px solid #e2e8f0',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '24px'
                            }}>
                              <p style={{ fontSize: '15px', color: '#334155', lineHeight: '1.8', margin: 0, textAlign: 'justify' }}>
                                <strong style={{ color: '#2563eb', display: 'block', marginBottom: '6px' }}>{isEn ? 'Full-chain Empowerment.' : isJa ? '全面的なエンパワーメントと未来への布石。' : '全链赋能，前瞻布局。'}</strong>
                                {isEn ? `Relocated to 3F, Tokyo Tatemono Yaesu Building, 1-4-16 Yaesu, Chuo-ku, Tokyo—a National Strategic Special Zone and Tokyo's core CBD adjacent to a major transit hub. It has been comprehensively upgraded to serve as the international business portal and innovation cooperation fulcrum in Japan for the Beijing Municipal Science & Technology Commission, the Administrative Commission of Zhongguancun Science Park, and Zhongguancun Development Group. Focusing on frontier sectors such as artificial intelligence (AI), healthcare, clean energy, advanced materials, and the digital economy, we provide tech enterprises in both China and Japan with full-chain integrated services, including two-way cross-border incubation, technology transfer, investment matchmaking, and market expansion. Leveraging ZGC's global innovation network and the strengths of Japan's tech industry, the office has established strategic partnerships with local government agencies, top-tier tech affiliations, investment institutions, enterprises, and associations, driving bilateral technological and economic innovation between China and Japan.` : 
                                 isJa ? `日本の国家戦略特区であり、主要交通ハブに隣接する東京のコアCBD、東京都中央区八重洲一丁目4番16号「東京建物八重洲ビル3階」へ移転。北京市科学技術委員会、中関村管委会、および中関村発展集団の日本における国際ビジネスのポータル、ならびにイノベーション協力の拠点として全面的にアップグレードしました。人工知能（AI）、医療・ヘルスケア、クリーンエネルギー、新材料、デジタル経済などの最先端分野に焦点を当て、中日両国のテクノロジー企業に対して、双方向のクロスボーダーインキュベーション、技術移転、投融資マッチング、市場開拓を含むフルチェーンの統合サービスを提供しています。中関村のグローバルなイノベーションネットワークと日本のテクノロジー産業の優位性を活かし、当事務所はすでに現地の政府機関、トップクラスの科学技術関連機関、投融資機関、企業、各種団体とそれぞれ戦略的パートナーシップを構築し、中日双方向における科学技術と経済の革新的な発展を後押ししています。` : 
                                 <span>迁至日本国家战略特区、紧邻枢纽的东京核心CBD中央区八重洲-一丁目4番16号 東京建物八重洲大厦3层。全面升级为北京市科委、中关村管委会与中关村发展集团立足日本的国际商务门户与创新合作支点。聚焦人工智能、医疗健康、清洁能源、新材料与数字经济等前沿赛道，为中日两国科技企业提供双向跨境孵化、技术转移、投融资对接、市场拓展等全链条集成服务。依托中关村全球创新网络及日本科技产业优势，事务所已与当地政府机构、顶级科技关联、投融资机构、企业与社团分别建立战略合作，助力中日双边科技经济发展创新。</span>}
                              </p>

                            <div style={{ width: '100%', margin: '0 auto', position: 'relative', height: '360px' }}>
                                <Image 
                                    src="/images/homepage/zgc-global-distribution.jpg" 
                                    alt="ZGC Global Distribution" 
                                    fill
                                    style={{ 
                                        borderRadius: '8px', 
                                        border: '1px solid #e2e8f0', 
                                        objectFit: 'cover'
                                    }} 
                                />
                            </div>
                            
                              <div style={{ fontSize: '15px', color: '#475569', marginTop: '4px', lineHeight: '1.6' }}>
                              {isEn ? `The boundaries of technology are defined by innovation, and the future of industry is driven by consensus. We closely monitor and continuously cultivate future industry tracks with disruptive potential. These tracks are not closed silos, but vibrant arenas where global innovation elements converge. We constantly adhere to an open philosophy and warmly welcome the participation of innovation ecosystems from any niche sector worldwide. Whether your organization is positioned at any link in the value chain, or you merely possess the early prototype of a cutting-edge technology, this is your ideal hub for discovering opportunities and achieving collaborative transformation. Leveraging ZGC's powerful global network, we are committed to breaking down boundaries and providing full-chain empowerment support for multinational tech enterprises, research institutes, and top-tier talent, working together to build an innovation community for the synergistic development of science, technology, and economy between China and Japan.` : 
                               isJa ? `科学技術の境界はイノベーションによって定義され、産業の未来はコンセンサスによって牽引されます。私たちは、破壊的なポテンシャルを秘めた未来の産業領域（トラック）を常に注視し、継続的に深耕しています。これらの領域は決して閉ざされた孤島ではなく、グローバルなイノベーション要素が集積するダイナミックなフィールドです。私たちは常にオープンな理念を掲げ、世界中のあらゆる専門分野におけるイノベーション・エコシステムの参画を熱烈に歓迎します。バリューチェーンのどの段階に位置していようと、あるいは最先端技術の初期段階（プロトタイプ）を保有しているだけであっても、ここは皆様が機会を発見し、協同で成果へと転化させるための理想的なハブとなります。中関村の強力なグローバルネットワークを拠り所に、私たちは境界（ボーダー）を打破し、多国籍テクノロジー企業、研究機関、トップクラスの人材に対してフルチェーンのエンパワーメント支援を提供し、中日双方向における科学技術と経済の協同発展に向けた「イノベーション共同体」を共に構築してまいります。`: 
                               '科技的边界由创新定义，产业的未来由共识驱动。我们密切关注并持续深耕具有颠覆性潜力的未来产业赛道，这些赛道并非封闭的孤岛，而是全球创新要素汇聚的澎湃场域。我们始终秉持开放的理念，热忱欢迎全球范围内任何细分领域的创新生态加入。无论您的所属处于产业链的哪一环，亦或拥有前沿技术的任何雏形，这里都是您发现机遇、协同转化的理想枢纽。依托中关村强大的全球网络，我们致力于打破边界，为跨国科技企业、科研院所与顶尖人才提供全链条的赋能支持，共同构建中日双边科技经济协同发展的创新共同体。'}
                              </div>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                          {[
                            { zh: '通用人工智能', en: 'Artificial General Intelligence', ja: '汎用人工知能' },
                            { zh: '第六代移动通信', en: '6G Communications', ja: '第6世代移動通信' },
                            { zh: '元宇宙', en: 'Metaverse', ja: 'メタバース' },
                            { zh: '量子信息', en: 'Quantum Information', ja: '量子情報' },
                            { zh: '光电子', en: 'Optoelectronics', ja: '光エレクトロニクス' },
                            { zh: '基因技术', en: 'Gene Technology', ja: '遺伝子技术' },
                            { zh: '细胞治疗与再生医学', en: 'Cell Therapy & Regen Med', ja: '細胞治療と再生医療' },
                            { zh: '脑科学与脑机接口', en: 'Brain Science & BCI', ja: '脳科学とBCI' },
                            { zh: '合成生物', en: 'Synthetic Biology', ja: '合成生物学' },
                            { zh: '类人机器人', en: 'Humanoid Robots', ja: 'ヒューマノイドロボット' },
                            { zh: '智慧出行', en: 'Smart Mobility', ja: 'スマートモビリティ' },
                            { zh: '氢能', en: 'Hydrogen Energy', ja: '水素エネルギー' },
                            { zh: '新型储能', en: 'Advanced Energy Storage', ja: '新型エネルギー貯蔵' },
                            { zh: '碳捕集封存利用', en: 'CCUS', ja: '炭素回収・貯留 (CCUS)' },
                            { zh: '石墨烯材料', en: 'Graphene Materials', ja: 'グラフェン材料' },
                            { zh: '超导材料', en: 'Superconducting Materials', ja: '超伝導材料' },
                            { zh: '超宽禁带半导体', en: 'UWBG Semiconductors', ja: '超広禁制帯半導体' },
                            { zh: '新一代生物医用材料', en: 'Next-Gen Biomedical Materials', ja: '次世代生体医療材料' },
                            { zh: '商业航天', en: 'Commercial Aerospace', ja: '商業宇宙飛行' },
                            { zh: '卫星网络', en: 'Satellite Networks', ja: '衛星ネットワーク' }
                          ].map((item, i) => (
                            <span key={i} style={{
                              padding: '10px 20px',
                              backgroundColor: '#f1f5f9',
                              color: '#334155',
                              borderRadius: '999px',
                              fontSize: '14px',
                              fontWeight: '600',
                              border: '1px solid #e2e8f0',
                              transition: 'all 0.3s ease',
                              cursor: 'default',
                              boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                            }}
                            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#e0f2fe'; e.currentTarget.style.color = '#0284c7'; e.currentTarget.style.borderColor = '#bae6fd'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(2, 132, 199, 0.15)'; }}
                            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = '#334155'; e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.02)'; }}
                            >
                              {isEn ? item.en : isJa ? item.ja : item.zh}
                            </span>
                          ))}
                        </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* ================= 精选内容 ================= */}
                <section className="section-wrap">
                    <div className="section-head">
                        <p>{isEn ? 'Featured' : isJa ? '注目コンテンツ' : '精选'}</p>
                        <h2>{isEn ? 'Empowering Innovation: Growth and Connectivity of Key Elements' : isJa ? 'イノベーション要素の育成と繋がりを重点に' : '聚焦创新要素的生长与链接'}</h2>
                        <div className="section-subtitle">
                            {isEn
                                ? 'Expanding Beijing’s Opening-up: Innovation Policies and Key Measures'
                                : isJa
                                    ? '北京の対外開放拡大とイノベーションに関する政策と措置'
                                    : '围绕北京扩大开放创新政策与举措'}
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
                      
                      <Link href="/service/forum" className="featured-showcase-card">
                        <div className="showcase-content-half">
                          <div><span className="featured-type">{isEn ? 'Special Topic Activities' : isJa ? '特別企画' : '专题活动'}</span></div>
                          <h3 style={{ fontSize: '22px' }}>{isEn ? 'ZGC Forum' : isJa ? '中関村フォーラム' : '中关村论坛'}</h3>
                          <p style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', flex: '1 1 auto', fontSize: '15px' }}>{isEn ? 'A China-led, National-level Platform for Global Sci-Tech Diplomacy' : isJa ? '世界に向けた中国の国家レベルの科学技術交流ハブ' : '中国面向全球的国家级科技外交平台'}</p>
                          <span className="featured-more">{isEn ? 'View details ->' : isJa ? '詳細を見る ->' : '查看详情 ->'}</span>
                        </div>
                        <div className="showcase-img-half">
                          <Image src="/images/service/forum-hero.jpg" alt="中关村论坛" fill style={{ objectFit: 'cover' }} />
                          <div className="fade-overlay left"></div>
                        </div>
                      </Link>

                      <a href="https://en.ncsti.gov.cn/" target="_blank" rel="noopener noreferrer" className="featured-showcase-card">
                        <div className="showcase-img-half">
                          <Image src="/images/home-hero-1zgc.png" alt="政策环境" fill style={{ objectFit: 'cover' }} />
                          <div className="fade-overlay right"></div>
                        </div>
                        <div className="showcase-content-half">
                          <div><span className="featured-type">{isEn ? 'Policy Environment' : isJa ? '政策環境' : '政策环境'}</span></div>
                          <h3 style={{ fontSize: '22px' }}>{isEn ? 'International Center for Science & Technology Innovation' : isJa ? '国際科学技術イノベーションセンター' : '国际科技创新中心'}</h3>
                          <p style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', flex: 'none', fontSize: '15px' }}>{isEn ? 'Serving international S&T innovation hubs and exploring smart innovation service models' : isJa ? '国際科学技術イノベーションセンターの建設支援に立脚し、インテリジェントな科学技術イノベーションサービスの新モデルを探求' : '立足于服务国际科技创新中心建设，探索智能化科技创新服务新模式'}</p>
                          <span className="featured-more">{isEn ? 'View details ->' : isJa ? '詳細を見る ->' : '查看详情 ->'}</span>
                        </div>
                      </a>

                    </div>
                </section>

                {/* ================= 新闻 ================= */}
                <section className="section-wrap section-strip">
                    <div className="section-head">
                        <p>{isEn ? 'Latest News' : isJa ? '最新動向' : '最新动态'}</p>
                        <h2>{isEn ? 'News and Updates' : isJa ? 'ニュースと更新情報' : '关注企业、产业与国际化相关资讯'}</h2>
                        <div className="section-subtitle">
                            {isEn ? 'Recent news, activities and featured reports.' : isJa ? '最近のニュース、活動情報、レポートを掲載します。' : '近期新闻、活动信息与专题内容'}
                        </div>
                    </div>

                    <div className="news-row">
                        {latestNews.map((item) => (
                          <Link href={`/news?id=${item.id}`} key={item.id} className="news-card">
                          <div className="news-date">{item.date}</div>
                          <h3>{getLocalTitle(item.title)}</h3>
                          <span className="featured-more">
                              {isEn ? 'Read more →' : isJa ? '続きを読む →' : '阅读更多 →'}
                          </span>
                          </Link>
                        ))}
                    </div>
                </section>
            </main>
        </>
    );
}