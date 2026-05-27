import React from 'react';

const pStyle = { color: '#475569', fontSize: '15px', lineHeight: '1.8', marginBottom: '16px' };
const ulStyle = { color: '#475569', fontSize: '15px', lineHeight: '1.8', marginBottom: '16px', paddingLeft: '24px' };
const liStyle = { marginBottom: '8px' };
const imgStyle = { width: '100%', height: 'auto', borderRadius: '12px', margin: '24px 0', display: 'block', border: '1px solid #e2e8f0' };
const tableStyle = { width: '100%', borderCollapse: 'collapse', marginBottom: '24px', fontSize: '14px', backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden', border: '1px solid #e2e8f0' };
const thStyle = { padding: '12px 16px', textAlign: 'left', backgroundColor: '#f8fafc', color: '#0f172a', fontWeight: '700', borderBottom: '2px solid #e2e8f0' };
const tdStyle = { padding: '12px 16px', borderBottom: '1px solid #e2e8f0', color: '#475569', verticalAlign: 'top' };
const tdFirstStyle = { ...tdStyle, width: '140px', fontWeight: '600', color: '#0f172a' };
const linkStyle = { color: '#2563eb', textDecoration: 'none', fontWeight: '500' };

// 扁平化商务 SVG 视觉符号 (对齐 Footer 风格)
const SectionIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '4px' }}>
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect>
        <line x1="3" y1="9" x2="21" y2="9"></line>
        <line x1="9" y1="21" x2="9" y2="9"></line>
    </svg>
);

const H2 = ({ children }) => (
    <h2 style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '48px', marginBottom: '20px', lineHeight: '1.4', borderBottom: '1px solid #e2e8f0', paddingBottom: '12px' }}>
        <SectionIcon /> <span>{children}</span>
    </h2>
);

const H3 = ({ children }) => (
    <h3 style={{ color: '#0f172a', fontSize: '17px', fontWeight: '700', marginTop: '32px', marginBottom: '16px', lineHeight: '1.4' }}>
        {children}
    </h3>
);

// 异常图片兜底组件
const NewsImage = ({ src, alt }) => (
    <img 
        src={src} 
        alt={alt} 
        loading="lazy"
        onError={(e) => { e.target.src = '/images/news/news-head-cover.jpg'; }}
        style={imgStyle} 
    />
);

export const news2025 = [
    {
        id: '20251115',
        date: '2025-11-15',
        title: {
            zh: '第九回中关村国际前沿科技大赛 日本赛区应募要项',
            en: '9th ZGC International Frontier Tech Competition: Japan Track Incubation Policies',
            ja: '第九回中関村国際先端技術コンテスト応募要項(日本からの応募要項)'
        },
        category: { zh: '招展通知', en: 'Recruitment', ja: '募集のお知らせ' },
        thumbnail: '/images/news/2025/2025-iasp-japan.png',
        summary: {
            zh: '第九届前沿科技大赛全面开赛！本次大赛设立了100万元冠军现金大奖。',
            en: 'The 9th ZGC Frontier Tech Competition opens its international track.',
            ja: '中関村国際先端技術コンテストの日本向けの応募要項となります。'
        },
        contentRender: (lang) => (
            <div>
                <p style={pStyle}>中関村国際先端技術コンテストの日本向けの応募要項となります。</p>
                <p style={pStyle}>本大会は、世界中の最先端の技術と革新的な企業・研究機関が集結し、未来を変える技術を発見し、世界へ向けて展開するための国際的な大型テクノロジーコンテストです。</p>
                <p style={pStyle}>“大胆に構想し、大胆に挑戦し、大胆に変革する” ― その精神を持つ技術者・研究者に向けた舞台です。</p>

                <H2>世界最前線の技術のための国際競技プラットフォーム</H2>
                <p style={pStyle}>本大会は「世界規模の募集・自由な技術探索・公開型プレゼンテーション」を特徴とし、<br/>国際的に先進的な技術を持つ企業・研究チームをグローバルに募集します。</p>
                <p style={pStyle}>大会は、複数ラウンドの審査・プレゼンテーション・専門家レビューを通じて<br/>革新的プロジェクトの実装・資金調達・事業展開・産業連携を包括的に支援します。</p>

                <H2>大会基本情報</H2>
                <ul style={ulStyle}>
                    <li style={liStyle}>大会テーマ：先端が未来を導く（前沿引领）／知が未来を創る（智创未来）</li>
                    <li style={liStyle}>開催期間：2025年9月〜2026年4月</li>
                    <li style={liStyle}>応募締め切り：2025年11月30日</li>
                    <li style={liStyle}>主催：北京市科学技術委員会、中関村管理委員会</li>
                    <li style={liStyle}>運営：中関村高科技産業促進中心</li>
                </ul>

                <H2>7つの重点領域</H2>
                <ul style={ulStyle}>
                    <li style={liStyle}>AI基盤技術</li>
                    <li style={liStyle}>AI応用技術</li>
                    <li style={liStyle}>イノベーティブ医薬（創新薬）</li>
                    <li style={liStyle}>医療機器</li>
                    <li style={liStyle}>新素材</li>
                    <li style={liStyle}>文化テクノロジー</li>
                    <li style={liStyle}>FinTech（金融+テクノロジー）</li>
                </ul>

                <H2>大会の報酬・支援内容</H2>
                <H3>（1）表彰</H3>
                <ul style={ulStyle}>
                    <li style={liStyle}>優勝（1名）／準優勝（1名）／第3位（1名）／優秀賞（7名）</li>
                    <li style={liStyle}>各分野の上位10名に「フロンティア TOP10」称号を授与</li>
                    <li style={liStyle}>企業サービスを提供した団体には優秀組織賞・優秀パートナー賞を授与</li>
                </ul>

                <H3>（2）賞金</H3>
                <ul style={ulStyle}>
                    <li style={liStyle}>優勝：100万元</li>
                    <li style={liStyle}>準優勝：50万元</li>
                    <li style={liStyle}>第3位：30万元</li>
                    <li style={liStyle}>優秀賞：15万元</li>
                    <li style={liStyle}>各分野第1位：10万元</li>
                    <li style={liStyle}>※賞金は重複受給不可。大会終了後に支給。</li>
                </ul>

                <H3>（3）政策支援</H3>
                <ul style={ulStyle}>
                    <li style={liStyle}>「フロンティア TOP10」企業（条件適合の場合）は北京市科学技術計画プロジェクト候補に登録</li>
                    <li style={liStyle}>各分野3位以内（条件適合の場合）は最大30万元のR&D資金支援</li>
                </ul>

                <H3>（4）支援パッケージ</H3>
                <p style={pStyle}>順位と進出ラウンドに応じて下記の支援が提供されます。</p>
                <ul style={ulStyle}>
                    <li style={liStyle}>無料オフィススペース</li>
                    <li style={liStyle}>産業リソースとの連携</li>
                    <li style={liStyle}>融資・金融支援</li>
                    <li style={liStyle}>知財関連のサポート</li>
                    <li style={liStyle}>国家級展示プラットフォームでの露出機会</li>
                </ul>

                <H2>大会の特徴</H2>
                <p style={pStyle}>本大会は「競うこと」だけを目的としていません。<br/>技術を市場へ届けるための実装支援が中心に設計されています。</p>
                <H3>実装支援内容</H3>
                <ul style={ulStyle}>
                    <li style={liStyle}>大手企業と参加企業の技術マッチングを定期開催</li>
                    <li style={liStyle}>政府系ファンド・民間ファンドが1対1で資金支援を検討</li>
                    <li style={liStyle}>工商銀行、民生銀行、北京銀行、中関村銀行などによる金融サービス</li>
                    <li style={liStyle}>半決勝前に実施される「成長キャンプ」による起業・戦略支援</li>
                </ul>
                <p style={pStyle}>本大会は、技術を市場へ送り出すための実装プラットフォームとして機能します。</p>

                <H2>スケジュール一覧</H2>
                <ul style={ulStyle}>
                    <li style={liStyle}>応募受付：即日〜2025年11月30日</li>
                    <li style={liStyle}>初戦・復戦：2025年12月〜2026年2月</li>
                    <li style={liStyle}>半決勝：2026年3月</li>
                    <li style={liStyle}>決勝・表彰式：2026年4月（中関村フォーラム期間中）</li>
                </ul>

                <H2>応募資格</H2>
                <ul style={ulStyle}>
                    <li style={liStyle}>世界中の企業およびチームが応募可能</li>
                    <li style={liStyle}>国際的に先進技術を持ち、知的財産権が明確で法令に適合していること</li>
                    <li style={liStyle}>北京市内企業は2018年1月1日以降の設立が条件</li>
                    <li style={liStyle}>海外企業および北京市外企業は設立日の制限なし</li>
                    <li style={liStyle}>上場企業および過去大会の優勝・準優勝・3位受賞企業は応募不可</li>
                </ul>

                <H2>応募方法</H2>
                <ul style={ulStyle}>
                    <li style={liStyle}>応募リンク： <a href="https://jinshuju.com/f/iYc8ke" target="_blank" rel="noopener noreferrer" style={linkStyle}>https://jinshuju.com/f/iYc8ke</a></li>
                    <li style={liStyle}>招待コード（必須）：<span style={{ fontWeight: 'bold' }}>ZWLL019</span></li>
                </ul>

                <H3>注意事項</H3>
                <ul style={ulStyle}>
                    <li style={liStyle}>招待コードを必ず入力してください。</li>
                </ul>
                <NewsImage src="/images/news/2025/1116-1.jpg" alt="Instruction 1" />
                <ul style={ulStyle}>
                    <li style={liStyle}>ページをスクロールし、入力漏れがないようご確認ください。</li>
                </ul>
                <NewsImage src="/images/news/2025/1116-2.jpg" alt="Instruction 2" />
                <NewsImage src="/images/news/2025/1116-3.jpg" alt="Instruction 3" />

                <H2>お問い合わせ先</H2>
                <div style={{ backgroundColor: '#f8fafc', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', marginTop: '16px' }}>
                    <p style={{ margin: '0 0 12px 0', color: '#0f172a', fontWeight: '700' }}>WeChat（微信）: <span style={{ fontWeight: '400', color: '#475569' }}>zys543336795</span></p>
                    <p style={{ margin: 0, color: '#0f172a', fontWeight: '700' }}>Email: <a href="mailto:yisong.zhang@z-park.jp" style={{ fontWeight: '400', color: '#2563eb', textDecoration: 'none' }}>yisong.zhang@z-park.jp</a></p>
                </div>

                <p style={{ ...pStyle, marginTop: '24px' }}>日本の革新的な技術が世界へ羽ばたく絶好の機会です。<br/>皆さまの挑戦を心よりお待ちしております。</p>
            </div>
        )
    },
    {
        id: '20251114',
        date: '2025-11-14',
        title: {
            zh: '第九回 中关村国际前沿科技大赛 举办通知',
            en: 'The 9th ZGC International Frontier Technology Competition Official Framework Launched',
            ja: '第九回 中関村国際先端技術コンテスト 開催のお知らせ'
        },
        category: { zh: '官方通知', en: 'Official Notice', ja: '開催のお知らせ' },
        thumbnail: '/images/news/2025/2025-iasp.jpg',
        summary: {
            zh: '第九回中关村国际前沿科技大赛拉开帷幕。本届大赛以“前沿引领，智创未来”为核心主题。',
            en: 'The 9th ZGC Frontier Tech Competition rolled out its "Leading the Frontier, Empowering the Future with Intelligence."',
            ja: '第九回中関村国際先端技術コンテストが正式に開催される運びとなりました。新たな競技体制を導入しました。'
        },
        contentRender: (lang) => (
            <div>
                <H2>はじめに</H2>
                <p style={pStyle}>第九回中関村国際先端技術コンテストが正式に開催される運びとなりました。本大会は「世界の英知を集め、中国と共に成長する」をテーマに掲げ、国際的視点から未来産業の発展を担う革新的プロジェクトを広く募集します。</p>
                <p style={pStyle}>今年度は従来の運営方式を刷新し、“One Request, One Special Project” をキーワードに新たな競技体制を導入しました。また、北京の豊富な産業基盤と技術エコシステムを活かし、海外予選大会の高度化にも取り組んでいます。</p>
                <p style={pStyle}>中関村科学城・中関村生命科学園のリソースを活用し、国内外の優れた技術・研究チームの参加を心よりお待ちしております。</p>

                <H2>1. 大会の背景と目的</H2>
                <p style={pStyle}>中関村国際先端技術コンテストは、革新的技術の発掘と事業化を支援するために設立された国際イノベーションプラットフォームです。</p>
                <p style={pStyle}>これまでの大会は次の要素を軸に構築されてきました。</p>
                <ul style={ulStyle}>
                    <li style={liStyle}>技術交流</li>
                    <li style={liStyle}>成果の社会実装</li>
                    <li style={liStyle}>産業パートナーとの連携</li>
                    <li style={liStyle}>投資促進</li>
                </ul>
                <p style={pStyle}>第九回大会では下記を重点的に強化します。</p>
                <ul style={ulStyle}>
                    <li style={liStyle}>北京・中国国内の産業ニーズとの高度なマッチング</li>
                    <li style={liStyle}>海外イノベーションチームの積極的誘致</li>
                    <li style={liStyle}>投資機関・企業パートナーとの連携深化</li>
                    <li style={liStyle}>実用化・商用化につながるプロジェクトの発掘</li>
                </ul>

                <H2>2. 募集分野</H2>
                <p style={pStyle}>本大会は複数の最先端分野を対象とし、特に下記領域での革新的技術を広く募集します。</p>
                <H3>主な募集分野</H3>
                <ul style={ulStyle}>
                    <li style={liStyle}>人工知能（AI）・情報技術</li>
                    <li style={liStyle}>合成生物学・先端バイオテクノロジー</li>
                    <li style={liStyle}>新素材・新エネルギー</li>
                    <li style={liStyle}>次世代製造技術・ロボティクス</li>
                    <li style={liStyle}>医療技術・生物医薬</li>
                </ul>
                <p style={pStyle}>応募プロジェクトは専門家委員会による審査を経て、産業パートナーとの連携機会が提供されます。</p>

                <H2>3. 応募資格</H2>
                <p style={pStyle}>以下の企業・研究者・チームの参加を歓迎します。</p>
                <ul style={ulStyle}>
                    <li style={liStyle}>海外を含む大学・研究機関・企業・スタートアップ</li>
                    <li style={liStyle}>技術的独創性や実用化ポテンシャルを有する技術プロジェクト</li>
                    <li style={liStyle}>中国市場・産業との連携を希望する研究チーム</li>
                </ul>

                <H2>4. 大会スケジュール</H2>
                <p style={pStyle}>大会は以下の流れで実施します。</p>
                <ol style={{ ...ulStyle, listStyleType: 'decimal' }}>
                    <li style={liStyle}>応募受付</li>
                    <li style={liStyle}>書類審査</li>
                    <li style={liStyle}>海外予選・国内予選</li>
                    <li style={liStyle}>決勝大会（北京開催）</li>
                </ol>
                <p style={pStyle}>※ 詳細日程は公式サイトにて随時公開します。</p>

                <H2>5. 支援内容</H2>
                <p style={pStyle}>優秀なプロジェクトには以下の支援が提供されます。</p>
                <ul style={ulStyle}>
                    <li style={liStyle}>中関村関連機関による政策支援・事業化支援</li>
                    <li style={liStyle}>投資機関・企業との商談・マッチング機会</li>
                    <li style={liStyle}>北京でのインキュベーション／アクセラレーション支援</li>
                    <li style={liStyle}>専門家による技術・ビジネス面でのメンタリング</li>
                </ul>

                <H2>6. 審査基準</H2>
                <p style={pStyle}>審査は以下の観点から総合評価します。</p>
                <ul style={ulStyle}>
                    <li style={liStyle}>技術の先進性・独自性</li>
                    <li style={liStyle}>チームの専門性・実行力</li>
                    <li style={liStyle}>プロジェクトの実現可能性</li>
                    <li style={liStyle}>市場性・社会的価値</li>
                    <li style={liStyle}>投資価値</li>
                </ul>

                <H2>7. 応募方法・問い合わせ先</H2>
                <p style={pStyle}>大会の応募・問い合わせは以下よりご連絡ください。</p>
                <div style={{ backgroundColor: '#f8fafc', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', marginTop: '16px' }}>
                    <p style={{ margin: '0 0 12px 0', color: '#0f172a', fontWeight: '700' }}>WeChat（微信）: <span style={{ fontWeight: '400', color: '#475569' }}>zys543336795</span></p>
                    <p style={{ margin: 0, color: '#0f172a', fontWeight: '700' }}>Email: <a href="mailto:yisong.zhang@z-park.jp" style={{ fontWeight: '400', color: '#2563eb', textDecoration: 'none' }}>yisong.zhang@z-park.jp</a></p>
                </div>

                <H2>おわりに</H2>
                <p style={pStyle}>第九回中関村国際先端技術コンテストは、世界の技術イノベーションをつなぎ、産業の未来をともに創出する国際舞台です。<br/>皆さまの積極的な参加を心よりお待ち申し上げます。</p>
            </div>
        )
    },
    {
        id: '20251107',
        date: '2025-11-06',
        title: {
            zh: '中关村在 IASP 2025 世界大会分享全球创新机遇，描绘未来园区合作蓝图',
            en: 'ZGC Shares Global Innovation Blueprint at IASP 2025 World Conference',
            ja: '中関村、IASP 2025 世界大会で世界のイノベーション機会を共有し、未来の発展ブループリントを発信'
        },
        category: { zh: '会议纪要', en: 'Conference Summary', ja: '開催レポート' },
        thumbnail: '/images/news/2025/1107-1.jpg',
        summary: {
            zh: 'IASP 2025世界大会在北京盛大召开。',
            en: 'Co-hosted by IASP and Beijing Municipality, gathering 800 park directors from 97 countries.',
            ja: '国際科学技術パーク・イノベーション区域協会(IASP)2025世界大会が北京で盛大に開催されました。'
        },
        contentRender: (lang) => (
            <div>
                <p style={pStyle}>2025年9月15日から19日にかけて、国際科学技術パーク・イノベーション区域協会(IASP)2025世界大会が北京で盛大に開催されました。</p>
                <p style={pStyle}>本大会は世界のサイエンスパーク界における「オリンピック」と称され、最先端の理念と実践が交わる国際的な舞台です。</p>
                <p style={pStyle}>今大会はIASP と北京市人民政府の共催により開催され、<strong>「追求卓越 ― イノベーションクラスターが牽引する高品質発展」</strong>をテーマに、世界97の国と地域から約800名 のサイエンスパーク指導者、研究者、企業家が参加しました。</p>
                <p style={pStyle}>北京市の市場化イノベーション支援プラットフォームとして、中関村は積極的な発信、国際連携、実地視察を通じて、独自の「中関村モデル」を世界に向けて力強く示しました。</p>
                <p style={pStyle}>IASPの臨場感をお伝えできるよう、開催の様子をレポートさせていただきます。</p>

                <H2>1. ハイレベル発信：中関村の知見が世界の対話をリード</H2>
                <NewsImage src="/images/news/2025/1107-2.jpg" alt="IASP 2" />
                <p style={pStyle}>本大会では127本の論文が採択され、そのうち中国側からは46本、中関村は18本を発表し、北京市全体の55%を占める存在感を提示し、76のスピーキング枠のうち18枠を中国側が獲得し、中関村関連機関が「低炭素転換」「都市再生」「イノベーション生態構築」などのフォーラムで成果を発信いたしました。</p>
                <p style={pStyle}>中関村の経験と研究成果は、世界のイノベーション対話を牽引する要として高く評価されたことが示されています。</p>

                <H2>2. オープンイノベーション：国際協力ネットワークが大幅アップグレード</H2>
                <p style={pStyle}>IASP 2025 の基調は「オープン・コラボレーション（開放協力）」。</p>
                <NewsImage src="/images/news/2025/1107-3.jpg" alt="IASP 3" />
                <p style={pStyle}>中関村は世界との協働をさらに加速させ、国際連携の新しいステージを切り開きました。</p>
                <NewsImage src="/images/news/2025/1107-4.jpg" alt="IASP 4" />

                <H3>閉会式で発表された “三大協力招請”</H3>
                <p style={pStyle}><strong>1. 原始革新の共同推進</strong></p>
                <ul style={ulStyle}>
                    <li style={liStyle}>基礎研究・技術ブレイクスルーで各国研究機関と連携</li>
                    <li style={liStyle}>科学者の自由な交流と越境協働を支援</li>
                </ul>
                <p style={pStyle}><strong>2. グローバル・イノベーションネットワークの共創</strong></p>
                <ul style={ulStyle}>
                    <li style={liStyle}>中関村フォーラム × IASP の国際プラットフォームを活かし</li>
                    <li style={liStyle}>サイエンスパーク連携、投資基金協力、クロスボーダーサービスを強化</li>
                </ul>
                <p style={pStyle}><strong>3. 重点産業の成長機会を共有</strong></p>
                <ul style={ulStyle}>
                    <li style={liStyle}>AI・ライフサイエンス・半導体など中核分野を世界に開放</li>
                    <li style={liStyle}>企業・起業家と共にグローバルな産業発展を促進</li>
                </ul>

                <H3>15カ国・42件の国際協力に一挙調印（中関村9機関 × 各国15組織）</H3>
                <NewsImage src="/images/news/2025/1107-5.jpg" alt="IASP 5" />
                <NewsImage src="/images/news/2025/1107-6.png" alt="IASP 6" />
                
                <p style={pStyle}>参画した国際組織の例：</p>
                <ul style={ulStyle}>
                    <li style={liStyle}>フランス：Inovallée サイエンスパーク</li>
                    <li style={liStyle}>シンガポール：JTC（裕廊グループ）</li>
                    <li style={liStyle}>タイ：ソンクラー王子大学サイエンスパーク</li>
                    <li style={liStyle}>タイ：チェンマイ大学サイエンスパーク</li>
                    <li style={liStyle}>ベトナム：ハノイハイテクパーク管理委員会</li>
                    <li style={liStyle}>フィンランド：Berggren 欧州知財法律事務所</li>
                    <li style={liStyle}>韓国：ソウル経済振興院</li>
                    <li style={liStyle}>ブルガリア：国立・世界経済大学</li>
                    <li style={liStyle}>etc...</li>
                </ul>

                <p style={pStyle}>協力領域は以下を網羅：</p>
                <ul style={ulStyle}>
                    <li style={liStyle}><strong>AI、ライフサイエンス、IC、IIoT、スマート製造、グリーンエネルギー</strong></li>
                    <li style={liStyle}><strong>共同研究、産業連携、海外市場開拓、知財保護、インキュベーション、人材育成</strong></li>
                </ul>
                <p style={pStyle}>中関村のオープンなイノベーション生態は、世界の産業集積構築に向けた新しい可能性を示しました。</p>

                <H2>3. 実地視察：ハード×ソフトの融合エコシステムが国際的評価を獲得</H2>
                <NewsImage src="/images/news/2025/1107-7.png" alt="IASP 7" />
                <p style={pStyle}>大会では7つの視察ルートが設定され、40カ国以上のゲストが中関村のイノベーションエコシステムを現地体験しました。</p>
                <NewsImage src="/images/news/2025/1107-8.png" alt="IASP 8" />

                <H3>訪問先の例：</H3>
                <ul style={ulStyle}>
                    <li style={liStyle}>中関村（亦庄）国際ロボット産業園</li>
                    <li style={liStyle}>中関村ソフトウェアパーク</li>
                    <li style={liStyle}>中関村生命科学パーク</li>
                </ul>

                <H3>訪問者より評価されたポイント：</H3>
                <ul style={ulStyle}>
                    <li style={liStyle}>1km²あたり2,000億元超の産業生産額を実現する高度な産業集積</li>
                    <li style={liStyle}>「研究開発 → 投資 → シーン実装」を一体化したフルスタック支援モデル</li>
                    <li style={liStyle}>活発な産業クラスターがもたらす高効率な循環エコシステム</li>
                </ul>
                <NewsImage src="/images/news/2025/1107-9.png" alt="IASP 9" />
                <p style={pStyle}>会場内外で展示された技術・製品は、中関村の国際戦略と技術サービス体系の多様性を強く印象づけました。</p>
                <NewsImage src="/images/news/2025/1107-10.png" alt="IASP 10" />

                <H2>未来へ向けて発信を加速する「中関村モデル」</H2>
                <NewsImage src="/images/news/2025/1107-11.png" alt="IASP 11" />
                <NewsImage src="/images/news/2025/1107-12.png" alt="IASP 12" />
                <p style={pStyle}>IASP 2025 世界大会はイノベーション成果の披露の場であると同時に、国際協力の新たな出発点でもあります。</p>
                <p style={pStyle}>中関村は今後も、世界とつながるイノベーションモデルの拡大と国際協力のさらなる深化へ貢献し、未来産業の共創推進を行ってまいります。</p>
                <p style={pStyle}>今後とも中関村の発展、および北京中関村日本駐在事務所にご刮目ください。</p>
            </div>
        )
    },
    {
        id: '20250720',
        date: '2025-07-20',
        title: {
            zh: 'IASP 2025年世界大会在京召开通知',
            en: 'IASP 2025 World Conference to be Held in Beijing This September',
            ja: 'IASP 2025年世界大会 北京開催のお知らせ - 世界のサイエンスパークが集結'
        },
        category: { zh: '行业盛会', en: 'Global Event', ja: '開催のお知らせ' },
        thumbnail: '/images/news/2025/2025-iasp.jpg',
        summary: {
            zh: '国际科技园及创新区域协会（IASP）2025年世界大会将在北京隆重举办。',
            en: 'IASP officially announces its 2025 World Conference in Beijing.',
            ja: '国際サイエンスパーク・イノベーション地区協会（IASP）は、2025年世界大会を9月15日から19日まで中国・北京にて開催することを正式に発表いたしました。'
        },
        contentRender: (lang) => (
            <div>
                <p style={pStyle}>国際サイエンスパーク・イノベーション地区協会（IASP：International Association of Science Parks and Areas of Innovation）は、、2025年世界大会を2025年9月15日（月）から19日（金）までの5日間、中国・北京にて開催することを正式に発表いたしました。本大会は「エクセレンスの追求 - イノベーション拠点による質の高い発展」をメインテーマに掲げ、世界77カ国・地域から約350のサイエンスパーク関係者が参集し、グローバルなイノベーション戦略およびパーク運営の最新動向について知見を共有する予定です。</p>

                <H2>IASPとは</H2>
                <p style={pStyle}>IASPは、サイエンスパークを主要会員とする世界唯一の国際組織であり、現在77カ国・地域に350の会員パークを擁しています。会員パーク内には約11万5千社の企業が入居しており、年次世界大会は、サイエンスパークの開発・運営・管理に関するベストプラクティスを共有するとともに、世界各地の先進的なイノベーション拠点間の戦略的パートナーシップ構築の場として位置付けられています。</p>

                <H2>大会概要</H2>
                <H3>主催・運営機関</H3>
                <ul style={ulStyle}>
                    <li style={liStyle}><strong>主催:</strong> IASP本部、北京市人民政府</li>
                    <li style={liStyle}><strong>運営:</strong> 北京市科学技術委員会、中関村サイエンスパーク管理委員会</li>
                </ul>

                <H3>開催期間・会場</H3>
                <ul style={ulStyle}>
                    <li style={liStyle}><strong>日程:</strong> 2025年9月15日（月）～19日（金）（5日間）</li>
                    <li style={liStyle}><strong>主会場:</strong> 中国国家会議中心（北京市）</li>
                    <li style={liStyle}><strong>分会場:</strong> 昌平区中関村生命科学園</li>
                </ul>

                <H3>大会テーマ</H3>
                <p style={pStyle}>「エクセレンスの追求 - イノベーション拠点による質の高い発展」<br/>（Elevating Excellence - Innovation Spaces Driving High-Quality Development）</p>

                <H2>プログラム構成</H2>
                <p style={pStyle}>本大会では、「オープンイノベーションエコシステム」「都市開発」「経済成長」「将来トレンド」「技術・産業融合」の5つの重点領域について、以下の包括的なプログラムを展開いたします。</p>
                <ul style={ulStyle}>
                    <li style={liStyle}><strong>全体セッション（4セッション）</strong></li>
                    <li style={liStyle}><strong>パラレルセッション（16セッション）</strong></li>
                    <li style={liStyle}><strong>テクニカルビジット（8施設）</strong></li>
                    <li style={liStyle}><strong>ビジネス展示会およびネットワーキングイベント</strong></li>
                </ul>

                <H3>主要日程</H3>
                <p style={pStyle}><strong>9月15日(月)</strong></p>
                <table style={tableStyle}>
                    <tbody>
                        <tr><td style={tdFirstStyle}>14:00-18:00</td><td style={tdStyle}>技術視察（大興国際水素エネルギー実証地区、中関村（亦庄）国際ロボット産業パーク）</td></tr>
                    </tbody>
                </table>

                <p style={pStyle}><strong>9月16日(火)</strong></p>
                <table style={tableStyle}>
                    <tbody>
                        <tr><td style={tdFirstStyle}>9:00-17:00</td><td style={tdStyle}>事前研修会、技術視察（中関村東昇サイエンスパーク、金隅・スマート製造工場、中関村ソフトウェアパーク、中関村壱号、清華サイエンスパーク）</td></tr>
                        <tr><td style={tdFirstStyle}>20:00-22:00</td><td style={tdStyle}>ウェルカムディナー</td></tr>
                    </tbody>
                </table>

                <p style={pStyle}><strong>9月17日(水)</strong></p>
                <table style={tableStyle}>
                    <tbody>
                        <tr><td style={tdFirstStyle}>9:00-10:30</td><td style={tdStyle}>開幕式</td></tr>
                        <tr><td style={tdFirstStyle}>11:00-12:00</td><td style={tdStyle}>全体会議1「都市発展：都市・産業・人」</td></tr>
                        <tr><td style={tdFirstStyle}>16:00-17:00</td><td style={tdStyle}>パラレルセッション（4セッション同時開催）</td></tr>
                        <tr><td style={tdFirstStyle}>17:00-18:15</td><td style={tdStyle}>昌平生命科学園視察</td></tr>
                        <tr><td style={tdFirstStyle}>18:15-21:00</td><td style={tdStyle}>居庸関長城での夕食会</td></tr>
                    </tbody>
                </table>

                <p style={pStyle}><strong>9月18日(木)</strong></p>
                <table style={tableStyle}>
                    <tbody>
                        <tr><td style={tdFirstStyle}>9:30-12:15</td><td style={tdStyle}>パラレルセッション（8セッション）</td></tr>
                        <tr><td style={tdFirstStyle}>13:30-14:30</td><td style={tdStyle}>全体会議3「イノベーション空間による産業発展の推進」</td></tr>
                        <tr><td style={tdFirstStyle}>15:00-17:00</td><td style={tdStyle}>IASP会員総会</td></tr>
                        <tr><td style={tdFirstStyle}>18:00-21:00</td><td style={tdStyle}>ガラディナー</td></tr>
                    </tbody>
                </table>

                <p style={pStyle}><strong>9月19日(金)</strong></p>
                <table style={tableStyle}>
                    <tbody>
                        <tr><td style={tdFirstStyle}>9:30-10:30</td><td style={tdStyle}>パラレルセッション（4セッション）</td></tr>
                        <tr><td style={tdFirstStyle}>11:00-12:30</td><td style={tdStyle}>全体会議4「今後20年のイノベーション空間の発展トレンド」</td></tr>
                        <tr><td style={tdFirstStyle}>12:30-13:15</td><td style={tdStyle}>閉幕式</td></tr>
                    </tbody>
                </table>

                <H2>参加登録について</H2>
                <H3>登録方法</H3>
                <p style={pStyle}>参加登録は、IASP公式カンファレンスウェブサイト（<a href="https://www.iaspworldconference.com/" target="_blank" rel="noopener noreferrer" style={linkStyle}>https://www.iaspworldconference.com/</a>）にて受付けております。</p>

                <H3>参加費用（ユーロ）</H3>
                <table style={tableStyle}>
                    <thead>
                        <tr><th style={thStyle}>参加区分</th><th style={thStyle}>標準価格</th></tr>
                    </thead>
                    <tbody>
                        <tr><td style={tdFirstStyle}>IASP正式会員</td><td style={tdStyle}>€715</td></tr>
                        <tr><td style={tdFirstStyle}>IASP附属会員</td><td style={tdStyle}>€765</td></tr>
                        <tr><td style={tdFirstStyle}>IASP準会員</td><td style={tdStyle}>€825</td></tr>
                        <tr><td style={tdFirstStyle}>非会員</td><td style={tdStyle}>€895</td></tr>
                        <tr><td style={tdFirstStyle}>発表者</td><td style={tdStyle}>€475</td></tr>
                        <tr><td style={tdFirstStyle}>1日券（7月中下旬より販売）</td><td style={tdStyle}>€220</td></tr>
                    </tbody>
                </table>

                <p style={pStyle}><strong>登録期限</strong><br/>- 早期割引適用期間：2025年5月13日（火）～7月2日（水）<br/>- 通常料金適用期間：2025年7月3日（木）以降<br/>- 登録締切日：2025年9月8日（月）</p>

                <H3>IASP会員登録</H3>
                <p style={pStyle}>IASP会員価格での参加をご希望の場合は、事前にIASP会員登録が必要となります。<br/>会員登録の詳細：<a href="https://www.iasp.ws/join/membership-fees/" target="_blank" rel="noopener noreferrer" style={linkStyle}>https://www.iasp.ws/join/membership-fees/</a></p>

                <H2>期待される成果</H2>
                <p style={pStyle}>本大会では、世界各国のサイエンスパーク運営者、政策立案者、研究機関、企業経営者が参集し、以下の点において重要な成果が見込まれています。</p>
                <ul style={ulStyle}>
                    <li style={liStyle}>グローバルなイノベーション戦略およびパーク運営のベストプラクティス共有</li>
                    <li style={liStyle}>国際的な産学官連携プラットフォームの構築</li>
                    <li style={liStyle}>AI、DX（デジタルトランスフォーメーション）、サステナビリティ等の先端技術動向の把握</li>
                    <li style={liStyle}>中国およびグローバルサイエンスパークとの戦略的提携機会の創出</li>
                </ul>

                <H2>お問い合わせ</H2>
                <p style={pStyle}>日本からの参加に関する詳細情報およびお問い合わせは、下記までお気軽にご連絡ください。</p>
                <p style={pStyle}><strong>北京中関村日本駐在事務所</strong><br/>メールアドレス：<a href="mailto:zgc@z-park.jp" style={linkStyle}>zgc@z-park.jp</a><br/>担当：総代表 / 王 洪燕（オウ コウエン）</p>
            </div>
        )
    },
    {
        id: '20250419',
        date: '2025-04-19',
        title: {
            zh: '北京-日本经济贸易合作推介交流会（东京）即将举办',
            en: 'Beijing-Japan Economic and Trade Cooperation Matchmaking Event (Tokyo)',
            ja: '北京-日本経済貿易協力プロモーション交流会のご案内'
        },
        category: { zh: '商务对接', en: 'B2B Matchmaking', ja: 'イベント開催・募集' },
        thumbnail: '/images/news/2025/0419.png',
        summary: {
            zh: '中国国际贸易促进委员会北京市分会联合みずほ银行，将于5月7日在东京举办高级别经贸对接交流会。',
            en: 'Organized by CCPIT Beijing and supported by ZGC Japan Office, a premium trade promotion delegation will host a matchmaking event at Kioicho.',
            ja: '中国北京市より訪日する経済貿易代表団（25社）は、我が国企業との連携を目的とした交流会を開催いたします。'
        },
        contentRender: (lang) => (
            <div>
                <p style={pStyle}>このたび、中国北京市より訪日する経済貿易代表団（25社）は、IT、通信、教育、販売、金融、医療、文化等の幅広い分野において、我が国企業との連携を目的とした「北京-日本経済貿易協力プロモーション交流会」を開催いたします。</p>
                <p style={pStyle}>本交流会では、北京市政府の経済政策のご紹介をはじめ、北京市企業による製品・サービスのご提案、ならびに我が国企業との相互理解と協力関係の構築を図ることを目的としております。</p>
                <p style={pStyle}>つきましては、下記のとおりご案内申し上げますので、ご多用の折とは存じますが、ぜひともご出席賜りますようお願い申し上げます。</p>

                <H2>開催趣旨・内容</H2>
                <p style={pStyle}><strong>1. 北京市の経済政策等の紹介</strong><br/>北京市政府より、経済社会の発展方針、産業政策、ビジネス環境整備に関する最新動向についてご説明いたします。</p>
                <p style={pStyle}><strong>2. 北京市企業による協業提案</strong><br/>各企業より、自社製品・サービスの紹介とともに、研究開発・製品代理・出資など、具体的な協力意向を表明いたします。</p>
                <p style={pStyle}><strong>3. 日中企業間の意見交換および交流</strong><br/>参加企業間における自由な意見交換の場を設け、相互理解と協業の可能性を探ります。</p>

                <H2>開催概要</H2>
                <ul style={ulStyle}>
                    <li style={liStyle}><strong>日　時：</strong>2025年（令和7年）5月7日（水）14:30～16:30（日本時間）</li>
                    <li style={liStyle}><strong>会　場：</strong>東京都千代田区紀尾井町1番4号<br/>東京ガーデンテラス紀尾井町 紀尾井タワー4階<br/>「MAIN B+C+D 会議室」</li>
                </ul>

                <H2>主催・協力・後援</H2>
                <ul style={ulStyle}>
                    <li style={liStyle}><strong>主　催：</strong>中国国際貿易促進委員会北京市分会、北京国際商会</li>
                    <li style={liStyle}><strong>協　力：</strong>日本国際貿易促進協会</li>
                    <li style={liStyle}><strong>後　援：</strong>みずほ銀行、三菱UFJ銀行、三井住友銀行、科大訊飛、北京中関村日本駐在事務所</li>
                </ul>

                <H2>参加申込方法</H2>
                <p style={pStyle}>以下のいずれかの方法にて、事前のお申し込みをお願いいたします。</p>

                <H3>方法１：メールによる申込</H3>
                <p style={pStyle}>氏名、所属（会社名）、役職、ご連絡先電話番号をご記入のうえ、以下の連絡先へご送付ください。</p>
                <p style={pStyle}><strong>申込先（担当）：</strong>モウモウ<br/><strong>メールアドレス：</strong><a href="mailto:maoyibu@ccpitbj.org" style={linkStyle}>maoyibu@ccpitbj.org</a></p>

                <H3>方法２：QRコードによる申込</H3>
                <p style={pStyle}>以下のQRコードを読み取り、必要事項をご入力のうえお申し込みください。</p>
                <div style={{ display: 'flex', maxWidth: '570px', margin: '20px 0', gap: '50px' }}>
                    <div><NewsImage src="/images/news/2025/0419-1.png" alt="QR 1" /></div>
                    <div><NewsImage src="/images/news/2025/0419-2.png" alt="QR 2" /></div>
                </div>

                <H2>お問い合わせ先</H2>
                <p style={pStyle}>その他、本件に関するお問い合わせは、下記メールアドレス宛までご連絡ください。</p>
                <p style={pStyle}><strong>担当（総代表）：</strong>王 洪燕 (オウ コウエン)<br/><strong>メールアドレス：</strong><a href="mailto:zgc@z-park.jp" style={linkStyle}>zgc@z-park.jp</a></p>
            </div>
        )
    },
    {
        id: '20250208',
        date: '2025-02-08',
        title: {
            zh: '2025年中关村论坛（ZGC Forum）年会将于3月27日至31日在北京盛大召开',
            en: 'ZGC Forum 2025 Annual Conference Staged for March 27 to 31 in Beijing',
            ja: '2025 年「中関村フォーラム（ZGC Forum）」開催のお知らせ'
        },
        category: { zh: '活动预告', en: 'Upcoming Event', ja: '開催のお知らせ' },
        thumbnail: '/images/news/2025/2025-zpark-cover-2.jpg',
        summary: {
            zh: '2025年中关村论坛（ZGC Forum）年会将于3月27日至31日在北京盛大召开',
            en: 'The ZGC Forum 2025 locks its annual window from March 27 to 31.',
            ja: '2025 年の ZGC フォーラムは、2025 年 3 月 27 日から 3 月 31 日に中国・北京で開催される予定となっております。'
        },
        contentRender: (lang) => (
            <div>
                <p style={pStyle}>中国初の国家レベルのハイテク開発地区である「中関村（Zhongguancun）」は、世界トップクラスのイノベーション拠点を目指し、2007 年に「イノベーションと発展」をテーマに掲げた中関村フォーラム（ZGC Forum）を設立しました。このフォーラムは、科学技術分野での国際的な交流と協力を促進するための重要なイベントとして進化を遂げてきました。<br/>2019 年と 2023 年には習近平国家主席から祝辞が寄せられ、2021 年には開会式でビデオメッセージを通じて国際イノベーション交流の深化に期待が示されました。</p>

                <H2>科学技術の進化と産業変革</H2>
                <p style={pStyle}>近年、科学技術は急速に進化しており、異分野の研究が連携して新しい発見や発展を生み出しています。科学技術は、経済や社会全体に深く浸透し、持続可能な発展のためには国際的な協力が必要不可欠となっています。</p>
                <p style={pStyle}>中国は、科学者や技術者同士の国際連携をさらに拡大し、オープンで信頼性のある研究環境を提供することを目指しています。この ZGC フォーラムを通じて、世界中の科学者、企業、投資家との協力関係を強化していきます。</p>

                <H2>2024 年フォーラムの成果</H2>
                <p style={pStyle}>2024 年の ZGC フォーラムでは、合計 128 のイベントが開催され、102 か国・地域から 23,000 人以上が参加しました。参加機関は、約 200 の大学、225 のベンチャーキャピタル（VC）、100 社以上のユニコーン企業（企業評価額 10 億ドル以上の未上場企業）、1 万を超える研究機関およびハイテク企業が含まれています。<br/>また、ノーベル賞、フィールズ賞（数学の最高賞）、チューリング賞（コンピュータ科学分野の最高賞）受賞者を含む世界的な研究者が講演を行いました。</p>
                <p style={pStyle}>さらに、163 のメディアと 1,657 名の記者が取材に訪れ、ZGC フォーラムは国際的なイノベーション交流の場として大きな成功を収めました。</p>

                <H2>2025 年フォーラムの概要</H2>
                <p style={pStyle}>2025 年の ZGC フォーラムは、2025 年 3 月 27 日から 3 月 31 日に中国・北京で開催される予定となっております。本フォーラムは、中国科学技術部、国家発展改革委員会、北京市人民政府など複数の政府機関が共同で主催します。</p>
                <p style={pStyle}>フォーラムでは以下の主要なプログラムがオンライン・オフライン両方で行われます。</p>
                <ul style={ulStyle}>
                    <li style={liStyle}>メインフォーラム（講演・パネルディスカッション）</li>
                    <li style={liStyle}>技術取引フェア（商談会）</li>
                    <li style={liStyle}>成果発表（新技術やプロジェクトの公開）</li>
                    <li style={liStyle}>競技会（技術コンペティション）</li>
                    <li style={liStyle}>関連イベント（ネットワーキング・展示会など）</li>
                </ul>
                <p style={pStyle}>また、年次会議以外にも年間を通じて関連イベントが開催され、「持続的な ZGC フォーラム」というビジョンを実現していきます。</p>

                <H2>グローバルイノベーションの促進</H2>
                <p style={pStyle}>2025 年のフォーラムには、世界中の科学者、研究機関、企業家、投資家が集まり、デジタル経済、人工知能（AI）、ライフサイエンス（生命科学）、カーボンニュートラル（脱炭素）といった分野について意見を交換する<strong>並行フォーラム（セッション）</strong>が開催されます。</p>
                <p style={pStyle}>また、新技術や事業化を加速するため、以下のようなプログラムが実施されます。</p>
                <ul style={ulStyle}>
                    <li style={liStyle}>技術政策の発表</li>
                    <li style={liStyle}>企業ピッチ・プレゼンテーション</li>
                    <li style={liStyle}>契約締結式・マッチングイベント</li>
                </ul>
                <p style={pStyle}>さらに、最先端の科学技術プロジェクトを選定し、スタートアップ企業に対して成長支援を行う「国際フロンティア技術コンペティション」も開催されます。</p>
                <p style={pStyle}>ZGC フォーラムは、世界中の科学者、企業家、投資家が集うグローバルな交流プラットフォームとして、相互理解を深め、協力関係を築く機会を提供します。<br/>国際的なイノベーションを支えるこのフォーラムに、皆さまのご参加をお待ちしております。</p>

                <H3>開催予定</H3>
                <p style={pStyle}>2025 年 3 月 27 日 ~ 3 月 31 日</p>

                <H3>お問い合わせ</H3>
                <p style={pStyle}>北京中関村日本駐在事務所: <a href="mailto:zgc@z-park.jp" style={linkStyle}>zgc@z-park.jp</a><br/>担当: 総代表 / 王 洪燕 (オウ コウエン)</p>
            </div>
        )
    },
    {
        id: '20250101',
        date: '2025-01-01',
        title: { zh: '2025 谨贺新年', en: 'Happy New Year 2025', ja: '謹賀新年' },
        category: { zh: '公告', en: 'Announcement', ja: 'お知らせ' },
        thumbnail: '/images/news/2025/2025-zpark-cover.jpg',
        summary: {
            zh: '值此新春佳节，北京中关村日本驻在事务所由衷感谢各位跨境创新生态圈伙伴的长久支持。',
            en: 'Wishing you a prosperous 2025.',
            ja: '2025年1月1日、元日。旧年中は多大なるご尽力をいただき誠にありがとうございました。'
        },
        contentRender: (lang) => (
            <div>
                <p style={pStyle}>明けましておめでとうございます。</p>
                <p style={pStyle}>平素はご愛顧を賜わり、厚く御礼申し上げます。</p>
                <p style={pStyle}>旧年中は、多大なるご尽力をいただき、誠にありがとうございました。<br/>2025 年も、より一層のご支援、お引立てを賜りますようお願い申し上げます。</p>
                <p style={pStyle}>本年も宜しくお願い申し上げます。</p>
                <p style={pStyle}>2025 年 1 月 1 日　元日</p>
            </div>
        )
    }
];
