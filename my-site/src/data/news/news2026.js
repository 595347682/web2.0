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

// 🎯 扁平化商务风格组件图标 (完美对齐 Footer 极简风格)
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

const NewsImage = ({ src, alt }) => (
    <img 
        src={src} 
        alt={alt} 
        loading="lazy"
        onError={(e) => { e.target.src = '/images/news/2026/news-head-cover.jpg'; }}
        style={imgStyle} 
    />
);

export const news2026 = [
    // ==========================================
    // 💡 您已经手动精调过的 04-08，完全保持原样，一字未动
    // ==========================================
    {
        id: '20260408',
        date: '2026-04-08',
        title: {
            zh: '2026年中关村论坛年会闭幕：100余国超千名代表参集，21项最新科技成果发布',
            en: 'ZGC Forum 2026 Concludes: Over 1,000 Global Guests Gather, 21 Cutting-Edge Tech Achievements Released',
            ja: '2026年中関村フォーラムが閉幕 ― 100カ国超・1,000名が参集、21の最新科学技術成果を発表'
        },
        category: { zh: '论坛快讯', en: 'Forum News', ja: '開催レポート' },
        thumbnail: '/images/news/2026/0408-7.jpeg',
        summary: {
            zh: '2026年中关村论坛年会圆满落幕。619.91亿元规模投资项目签约，并发布21项重大科学技术成果。',
            en: 'The ZGC Forum 2026 wrapped up in Beijing. Securing 61.9B RMB in investment matching and presenting 21 world-class tech accomplishments.',
            ja: '2026年中関村フォーラム年会が3月25日から29日まで北京で開催され、盛況のうちに閉幕しました。'
        },
        contentRender: (lang) => (
            <div>
                <NewsImage src="/images/news/2026/0408-1.jpg" alt="2026年中関村フォーラム年会" />
                <p style={pStyle}>2026年中関村フォーラム年会が3月25日から29日までの5日間にわたり北京で開催され、盛況のうちに閉幕しました。「科学技術イノベーションと産業イノベーションの深化する融合」をテーマに、100以上の国と地域から1,000名を超えるゲストが参集。619.91億元規模の投資プロジェクトが成約し、21項目の重大科学技術成果が発表されるなど、世界の科学技術イノベーションの最前線を示す5日間となりました。</p>

                <H2>開催概要</H2>
                <table style={tableStyle}>
                    <tbody>
                        <tr><td style={tdFirstStyle}>会期</td><td style={tdStyle}>2026年3月25日（水）〜29日（日）</td></tr>
                        <tr><td style={tdFirstStyle}>会場</td><td style={tdStyle}>中関村国際イノベーションセンター ほか北京市内3会場</td></tr>
                        <tr><td style={tdFirstStyle}>テーマ</td><td style={tdStyle}>科学技術イノベーションと産業イノベーションの深化する融合</td></tr>
                        <tr><td style={tdFirstStyle}>参加規模</td><td style={tdStyle}>100以上の国・地域から1,000名超のゲスト</td></tr>
                        <tr><td style={tdFirstStyle}>主催</td><td style={tdStyle}>中国科学技術部、国家発展改革委員会、北京市政府 ほか</td></tr>
                        <tr><td style={tdFirstStyle}>構成</td><td style={tdStyle}>フォーラム・会議／技術取引／フロンティア・コンテスト／成果発表／付随イベント</td></tr>
                    </tbody>
                </table>

                <H2>中関村フォーラムとは</H2>
                <p style={pStyle}>中関村フォーラム（ZGC FORUM）は2007年に創設され、「イノベーションと発展」を恒久的なテーマとして掲げています。2021年に国家級プラットフォームへ格上げされ、中国科学技術部、国家発展改革委員会、工業情報化部、中国科学院、中国工程院など8つの国家級省庁・機関と北京市政府が共同主催する、中国を代表する科学技術イノベーションの国際プラットフォームです。</p>

                <H2>ハイライト</H2>
                <H3>中関村国際イノベーションセンター</H3>
                <p style={pStyle}>開幕式、全体会議、および各分野の専門パラレルフォーラムが開催されました。</p>
                
                <NewsImage src="/images/news/2026/0408-2.jpeg" alt="投資北京大会" />
                <p style={pStyle}><strong>投資北京大会（3月25日）：</strong> 800以上の企業・機関、600名超のゲストが参加。科学技術サービスや医療健康など13の産業分野にわたる34の重大投資プロジェクトが成約し、総額は619.91億元に達しました。</p>
                <p style={pStyle}><strong>世界先進科学技術園区発展フォーラム（3月26日）：</strong> 24の中関村特色産業園が新たに認定され、累計64箇所に。国内外の園区やイノベーション主体間で20の協力提携が結ばれ、16の重点プロジェクトが集中契約されました。</p>
                
                <NewsImage src="/images/news/2026/0408-3.jpeg" alt="世界先進科学技術園区発展フォーラム" />
                <p style={pStyle}><strong>汎用人工知能フォーラム（3月29日）：</strong> AIの最新成果である「通通（TongTong）」3.0や、汎用具身知能（エンボディドAI）コアエンジン「通脳（TongNao）」が発表されました。</p>
                <NewsImage src="/images/news/2026/0408-4.jpeg" alt="汎用人工知能フォーラム" />

                <H3>中関村国際技術取引センター</H3>
                <NewsImage src="/images/news/2026/0408-6.jpeg" alt="中関村国際技術取引大会" />
                <ul style={ulStyle}>
                    <li style={liStyle}><strong>人材基盤の強化：</strong> 科技サービス人材チームの建設を強化するための16の支援措置を発表。</li>
                    <li style={liStyle}><strong>「ブルーベスト」計画：</strong> 技術マネージャーを5年間で1,000人規模にする「BLUE 1000計画」が始動。</li>
                    <li style={liStyle}><strong>体験型取引：</strong> 「橙果ショップ」で裸眼3Dディスプレイ、バイオニック霊巧手などのフロンティア製品が初公開。発表・体験・交流が一体となった技術取引の新しい形が示されました。</li>
                </ul>

                <H3>中関村国家自主イノベーションデモンストレーション区展示センター</H3>
                <NewsImage src="/images/news/2026/0408-7.jpeg" alt="展示センター" />
                <p style={pStyle}>フロンティア科技製品と大会の盛況な様子が集中して展示されました。</p>
                <NewsImage src="/images/news/2026/0408-8.jpg" alt="展示" />
                <NewsImage src="/images/news/2026/0408-9.jpg" alt="展示" />

                <H2>発表された21の科学技術成果</H2>
                <NewsImage src="/images/news/2026/0408-5.jpeg" alt="重大成果発表" />
                <p style={pStyle}>中国の科学技術イノベーションの実力を代表する21項目の重大成果が集中発表されました。基础研究から产业应用まで多角的な分野を網羅しています。以下、分野別に紹介します。</p>

                <H3>AI・半导体制・次世代コンピューティング</H3>
                <ul style={ulStyle}>
                    <li style={liStyle}><strong>AIオペレーティングシステム「衆智 FlagOS 2.0」：</strong> 演算チップの断片化を解決。新モデルのチップを跨いだデプロイをわずか1〜2日に短縮。</li>
                    <li style={liStyle}><strong>6G全周波数帯光電融合チップ：</strong> 従来の電子アーキテクチャの帯域制限を突破、全周波数帯で50-100Gbpsの高速伝送を実現。</li>
                    <li style={liStyle}><strong>再構成可能なインテリジェント演算超ノード：</strong> 演算能力が500 PFLOPSを突破。相互接続コストは海外スキーム比で90%低减。</li>
                    <li style={liStyle}><strong>汎用ロボット「通通」の脑：</strong> 「感知—意思決定—実行」のクローズドループを構築、具身知能（エンボディドAI）の大規模社会実装を推進。</li>
                    <li style={liStyle}><strong>リアルタイム対話型世界モデル「PixVerse RT」</strong></li>
                </ul>

                <H3>先端材料・基础科学</H3>
                <ul style={ulStyle}>
                    <li style={liStyle}><strong>高エネルギー放射光施設（HEPS）：</strong> アジア初の第4世代放射光装置。航空宇宙、半導体、医薬品などの分野にイノベーションを提供。</li>
                    <li style={liStyle}><strong>世界最高磁場の全超導マグネット：</strong> 磁場強度35.5テスラで世界記録を更新。</li>
                    <li style={liStyle}><strong>二次元金属材料の突破：</strong> 金、銀、鉛などの金属を原子レベルの厚さまで薄膜化に成功。超小型・低消費電力トランジスタへの応用が期待される。</li>
                    <li style={liStyle}><strong>二次元半導体インジウム・セレン：</strong> 電子移動度で新記録を樹立。「ポスト・ムーア時代」のチップに新たな道筋を提供。</li>
                    <li style={liStyle}><strong>サブオングストローム級分光イメージングチップ「玉衡」:</strong>探知効率が国際的な同類装置を100倍以上上回る。</li>
                </ul>

                <H3>医疗・ライフサイエンス</H3>
                <ul style={ulStyle}>
                    <li style={liStyle}><strong>パーキンソン病の致病機能回路の発見：</strong> 精密脳回路システムにより、臨床有効率は従来療法の25倍に。</li>
                    <li style={liStyle}><strong>「北脳1号」ブレイン・マシン・インターフェース：</strong> 100チャンネル以上の完全埋込型・半侵襲式BMI製品として世界初の実用化。</li>
                    <li style={liStyle}><strong>均一粒径マイクロ粒子製剤：</strong> 粒径の変動係数を5%以内に制御する世界的難題を突破。</li>
                    <li style={liStyle}><strong>脳疾患の精密投薬：</strong> 免疫細胞を薬剤キャリアとして活用し、薬効を50%以上向上。全身の副作用を大幅に軽減。</li>
                    <li style={liStyle}><strong>国内初の股関節置換手術ロボット:</strong>高精度かつ個別化された操作を実現。</li>
                </ul>

                <H3>エネルギー・环境・农业</H3>
                <ul style={ulStyle}>
                    <li style={liStyle}><strong>175MPa超高压ウェルヘッド装置：</strong> 耐圧能力を25%向上、超深層油ガス安全採掘の装備空白を埋めた。</li>
                    <li style={liStyle}><strong>AES100民間用ターボシャフトエンジン：</strong> 中国初の完全自主知的財産権を持つ1000キロワット級先進ターボシャフトエンジン。</li>
                    <li style={liStyle}><strong>二酸化炭素深海ハイドレート固化封存技術：</strong> 水深1695メートルの超深海試験に世界初成功。</li>
                    <li style={liStyle}><strong>寄生雑草耐性遺伝子の発見：</strong> モロコシのストライガ耐性遺伝子を世界初発見。寄生率を67〜94%低下。</li>
                    <li style={liStyle}><strong>万トン級环境配慮型バイオ材料PHA:</strong>合成生物学で生産コストを40%削減。</li>
                    <li style={liStyle}><strong>カンキツグリーニング病治療薬「APP3-14」</strong></li>
                </ul>

                <H2>会場を彩った展示・体験イベント</H2>
                <NewsImage src="/images/news/2026/0408-10.jpeg" alt="具身知能と人型ロボット" />
                <NewsImage src="/images/news/2026/0408-11.jpg" alt="ロボット実演" />
                <p style={pStyle}><strong>具身知能と人型ロボット：</strong> 高精度力制御ロボットが「針に糸を通す」精密操作や、伝統的な軽食「氷糖葫芦」の調理を実演。視覚フィードバックと多段階タスク処理能力を披露しました。
</p>

                <NewsImage src="/images/news/2026/0408-12.jpg" alt="展示製品" />
                <p style={pStyle}><strong>精密低侵襲医疗：</strong> 脳動脈瘤などの高リスク脳血管疾患に対する極微小な神経介入医療機器（密網ステントなど）が展示されました。</p>

                <H3>30カ国以上の海外ゲストが中関村の産業園を訪問</H3>
                <NewsImage src="/images/news/2026/0408-13.jpg" alt="科学技術パーク訪問交流" />
                <NewsImage src="/images/news/2026/0408-14.jpg" alt="パーク訪問" />
                <p style={pStyle}>30以上の国と地域から50名近い海外ゲストが中関村の産業園を訪問。「新世代情報技術と人工知能」「生物医薬と精密医療」「ハイエンド製造とグリーンテクノロジー」の3テーマで、北京の科学技術イノベーションの最前線を体感しました。</p>

                <H3>スマート農業から家庭生活まで100余りの没入型シーンを通じて、AIの概念をリアルに体感できるイベントが海淀公園にて開催されました。</H3>
                <NewsImage src="/images/news/2026/0408-15.jpg" alt="屋外科学普及活動" />

                <H2>2027年に向けて</H2>
                <p style={pStyle}>中関村フォーラムは、世界トップクラスのイノベーションリソースとの接続、最先端技術の応用シーン探索、そして国を越えた投資・海外進出のチャンスを提供するプラットフォームです。2027年の次回開催に向けて、ぜひ今から参加をご検討ください。</p>
            </div>
        )
    },

    // ==========================================
    // 💡 您已经手动精调过的 03-23，完全保持原样，一字未动
    // ==========================================
    {
        id: '20260323',
        date: '2026-03-23',
        title: {
            zh: '2026年中关村论坛年会全日程确定：精选平行论坛与商务对接指南发布',
            en: 'ZGC Forum 2026 Full Agenda Confirmed: Selected Highlights for Global Enterprises',
            ja: '2026年中関村フォーラム年次総会：全日程が確定、注目プログラムを一挙紹介'
        },
        category: { zh: '日程发布', en: 'Agenda', ja: '開催のお知らせ' },
        thumbnail: '/images/news/2026/0323-cover.jpg',
        summary: {
            zh: '2026年中关村论坛年会日程全公开！围绕通用AI、脑机接口、绿色低碳等设置60余场平行论坛。',
            en: 'The complete schedule for ZGC Forum 2026 is locked. Highlights include over 60 parallel forums.',
            ja: '2026年中関村フォーラム年次総会の全日程が確定しました。「科学技術イノベーションと産業イノベーションの深い融合」をテーマにしています。'
        },
        contentRender: (lang) => (
            <div>
                <p style={pStyle}>2026年中関村フォーラム年次総会が、3月25日（水）から29日（日）まで北京にて開催されます。今年のテーマは「科学技術イノベーションと産業イノベーションの深い融合」。全日程が確定しましたので、日本企業・スタートアップの皆さまに向けて、注目べきプログラムを厳選してご紹介します。</p>

                <H2>重要イベント</H2>
                <table style={tableStyle}>
                    <thead>
                        <tr><th style={thStyle}>日程</th><th style={thStyle}>イベント</th><th style={thStyle}>場所</th></tr>
                    </thead>
                    <tbody>
                        <tr><td style={tdFirstStyle}>3月25日 午前</td><td style={tdStyle}>開幕式兼全体会議</td><td style={tdStyle}>中関村国際イノベーションセンター</td></tr>
                        <tr><td style={tdFirstStyle}>3月25日 午後</td><td style={tdStyle}>中関村国際技術取引大会 开幕式</td><td style={tdStyle}>中関村国際イノベーションセンター</td></tr>
                        <tr><td style={tdFirstStyle}>3月25日 午後</td><td style={tdStyle}>北京投资论坛</td><td style={tdStyle}>中関村国際イノベーションセンター</td></tr>
                        <tr><td style={tdFirstStyle}>3月26日</td><td style={tdStyle}>中関村国際先端テクノロジーコンテスト 決勝戦</td><td style={tdStyle}>中関村国際イノベーションセンター</td></tr>
                        <tr><td style={tdFirstStyle}>3月27日</td><td style={tdStyle}>中国サイエンス・フィクション大会 開幕式</td><td style={tdStyle}>首鋼園（首钢园）</td></tr>
                        <tr><td style={tdFirstStyle}>3月29日</td><td style={tdStyle}>重大成果特別発表会</td><td style={tdStyle}>稲香湖</td></tr>
                    </tbody>
                </table>

                <H2>注目のパラレルフォーラム</H2>
                <p style={pStyle}>60を超えるパラレルフォーラムの中から、日本企業にとって関連性の高いプログラムをテーマ別にご紹介します。</p>

                <H3>AI・先端技術</H3>
                <table style={tableStyle}>
                    <thead>
                        <tr><th style={thStyle}>日程</th><th style={thStyle}>フォーラム</th></tr>
                    </thead>
                    <tbody>
                        <tr><td style={tdFirstStyle}>3月25日</td><td style={tdStyle}>メタバース・イノベーション発展フォーラム</td></tr>
                        <tr><td style={tdFirstStyle}>3月26日</td><td style={tdStyle}>RISC-Vエコシステムテクノロジーフォーラム</td></tr>
                        <tr><td style={tdFirstStyle}>3月27日</td><td style={tdStyle}>ブレイン・マシン・インターフェース（BMI）フォーラム</td></tr>
                        <tr><td style={tdFirstStyle}>3月27日</td><td style={tdStyle}>具身智能与通用人工智能论坛</td></tr>
                        <tr><td style={tdFirstStyle}>3月29日</td><td style={tdStyle}>通用人工知能（AGI）フォーラム</td></tr>
                    </tbody>
                </table>

                <H3>ヘルスケア・バイオ</H3>
                <table style={tableStyle}>
                    <thead>
                        <tr><th style={thStyle}>日程</th><th style={thStyle}>フォーラム</th></tr>
                    </thead>
                    <tbody>
                        <tr><td style={tdFirstStyle}>3月26日～27日</td><td style={tdStyle}>世界デジタルヘルスフォーラム</td></tr>
                        <tr><td style={tdFirstStyle}>3月27日</td><td style={tdStyle}>レギュラトリーサイエンス・バイオ医薬品高品質発展フォーラム</td></tr>
                        <tr><td style={tdFirstStyle}>3月28日</td><td style={tdStyle}>遺伝子治療イノベーションフォーラム</td></tr>
                        <tr><td style={tdFirstStyle}>3月29日</td><td style={tdStyle}>グローバル健康・発展フォーラム</td></tr>
                    </tbody>
                </table>

                <H3>グリーン・エネルギー</H3>
                <table style={tableStyle}>
                    <thead>
                        <tr><th style={thStyle}>日程</th><th style={thStyle}>フォーラム</th></tr>
                    </thead>
                    <tbody>
                        <tr><td style={tdFirstStyle}>3月26日</td><td style={tdStyle}>脱炭素エネルギー発展フォーラム</td></tr>
                        <tr><td style={tdFirstStyle}>3月28日</td><td style={tdStyle}>グリーンエネルギー国際協力シンポジウム</td></tr>
                        <tr><td style={tdFirstStyle}>3月29日</td><td style={tdStyle}>世界グリーンデザインフォーラム</td></tr>
                    </tbody>
                </table>

                <H3>ググローバル連携・投資</H3>
                <table style={tableStyle}>
                    <thead>
                        <tr><th style={thStyle}>日程</th><th style={thStyle}>フォーラム</th></tr>
                    </thead>
                    <tbody>
                        <tr><td style={tdFirstStyle}>3月26日</td><td style={tdStyle}>ASEANイノベーション協力発展フォーラム</td></tr>
                        <tr><td style={tdFirstStyle}>3月26日</td><td style={tdStyle}>未来産業イノベーション発展フォーラム</td></tr>
                        <tr><td style={tdFirstStyle}>3月29日</td><td style={tdStyle}>ペイシェント・キャピタル産業発展支援フォーラム</td></tr>
                        <tr><td style={tdFirstStyle}>3月29日</td><td style={tdStyle}>グローバル・ユニコーン企業カンファレンス</td></tr>
                        <tr><td style={tdFirstStyle}>3月29日</td><td style={tdStyle}>AI未来フォーラム「共創・投資・共生」</td></tr>
                    </tbody>
                </table>

                <H3>スタートアップ・産学連携</H3>
                <table style={tableStyle}>
                    <thead>
                        <tr><th style={thStyle}>日程</th><th style={thStyle}>フォーラム</th></tr>
                    </thead>
                    <tbody>
                        <tr><td style={tdFirstStyle}>3月26日</td><td style={tdStyle}>産業第一線科学技術人材イノベーション発展フォーラム</td></tr>
                        <tr><td style={tdFirstStyle}>3月27日</td><td style={tdStyle}>企業発展・税制フォーラム</td></tr>
                        <tr><td style={tdFirstStyle}>3月28日</td><td style={tdStyle}>北京国際青年イノベーション発展フォーラム</td></tr>
                        <tr><td style={tdFirstStyle}>3月28日</td><td style={tdStyle}>グローバル・ベンチマーク・インキュベーター・フォーラム</td></tr>
                    </tbody>
                </table>

                <H2>技術取引・ビジネスマッチング</H2>
                <p style={pStyle}>中関村国際技術取引大会の一環として、各国・各分野のマッチングセッションが開催されます。</p>
                <table style={tableStyle}>
                    <thead>
                        <tr><th style={thStyle}>日程</th><th style={thStyle}>イベント</th></tr>
                    </thead>
                    <tbody>
                        <tr><td style={tdFirstStyle}>3月25日</td><td style={tdStyle}>イタリア・デジタル製造技術取引マッチング・セッション</td></tr>
                        <tr><td style={tdFirstStyle}>3月26日</td><td style={tdStyle}>韓国AI技術取引マッチング・セッション</td></tr>
                        <tr><td style={tdFirstStyle}>3月27日</td><td style={tdStyle}>大中小企業連携イノベーション・特需マッチング会</td></tr>
                        <tr><td style={tdFirstStyle}>3月27日</td><td style={tdStyle}>シナリオ駆動型電子通信材料科学技術成果マッチング会</td></tr>
                        <tr><td style={tdFirstStyle}>3月28日</td><td style={tdStyle}>スイス・グリーン社会責任技術取引マッチング・セッション</td></tr>
                        <tr><td style={tdFirstStyle}>3月28日</td><td style={tdStyle}>国家重点実験室 生命健康分野 技術取引マッチング会</td></tr>
                        <tr><td style={tdFirstStyle}>3月28日</td><td style={tdStyle}>グローバル・テクノロジー・マネージャー・組織ネットワーク弁論大会</td></tr>
                    </tbody>
                </table>

                 <H2>体験型イベント・展示</H2>
                <p style={pStyle}>中関村国際技術取引大会の一環として、各国・各分野のマッチングセッションが開催されます。</p>
                <table style={tableStyle}>
                    <thead>
                        <tr><th style={thStyle}>日程</th><th style={thStyle}>イベント</th></tr>
                    </thead>
                    <tbody>
                        <tr><td style={tdFirstStyle}>3月25日</td><td style={tdStyle}>イタリア・デジタル製造技術取引マッチング・セッション</td></tr>
                        <tr><td style={tdFirstStyle}>3月26日</td><td style={tdStyle}>韓国AI技術取引マッチング・セッション</td></tr>
                        <tr><td style={tdFirstStyle}>3月27日</td><td style={tdStyle}>大中小企業連携イノベーション・特需マッチング会</td></tr>
                        <tr><td style={tdFirstStyle}>3月27日</td><td style={tdStyle}>シナリオ駆動型電子通信材料科学技術成果マッチング会</td></tr>
                        <tr><td style={tdFirstStyle}>3月28日</td><td style={tdStyle}>スイス・グリーン社会責任技術取引マッチング・セッション</td></tr>
                        <tr><td style={tdFirstStyle}>3月28日</td><td style={tdStyle}>国家重点実験室 生命健康分野 技術取引マッチング会</td></tr>
                        <tr><td style={tdFirstStyle}>3月28日</td><td style={tdStyle}>グローバル・テクノロジー・マネージャー・組織ネットワーク弁論大会</td></tr>
                    </tbody>
                </table>

                <H2>全日程の確認</H2>
                <p style={pStyle}>フォーラム全体のプログラム構成は、以下の公式日程表（PDF）よりご確認いただけます。</p>
                <p style={pStyle}>
                    <a href="/pdf/news/2026_zgc_forum_schedule_JA.pdf" target="_blank" rel="noopener noreferrer" style={linkStyle}>
                        [PDF] 2026年中関村フォーラム年次総会 日程表（日本語版）↗
                    </a>
                </p>
                 <p style={pStyle}>The full schedule is also available in English:</p>
                 <p style={pStyle}>
                    <a href="/pdf/news/2026_zgc_forum_schedule_en.pdf" target="_blank" rel="noopener noreferrer" style={linkStyle}>
                        [PDF] 2026 ZGC Forum Annual Conference Schedule (PDF, English)↗
                    </a>
                </p>
            </div>
        )
    },

    // ==========================================
    // 💡 修复重塑部分：2026-03-08 (100% 一字未删，纯正日文展现)
    // ==========================================
    {
        id: '20260308',
        date: '2026-03-08',
        title: {
            zh: '2026年中关村论坛年会：专业观众与跨境投资人注册购票通道正式开启',
            en: 'ZGC Forum 2026: Registration Open for Professional Visitors and Investors',
            ja: '2026年中関村フォーラム年次総会：有料プロフェッショナル来場者の登録受付を開始'
        },
        category: { zh: '通知公告', en: 'Notice', ja: '募集のお知らせ' },
        thumbnail: '/images/news/2026/0308-cover.jpg',
        summary: {
            zh: '2026年中关村论坛专业观众系统上线，接受来自全球的入场申请。',
            en: 'Professional visitor registration system for ZGC Forum 2026 is officially live. Applications close on March 22.',
            ja: '2026年中関村フォーラム年次総会、プロフェッショナル来場者の申し込み受付が全面的に開始されました。'
        },
        contentRender: (lang) => (
            <div>
                <p style={pStyle}>2026年中関村フォーラム年次総会は、3月25日から29日まで北京で開催されます。今年のテーマは「科学技術イノベーションと産業イノベーションの深い融合」です。現在、有料プロフェッショナル来場者の申し込み受付が全面的に開始されました。</p>
                <p style={pStyle}>公式チケット購入ルートである「中関村フォーラム公式サイト」および「公式WeChat公式アカウント（下記のQRコード参照）」の専用ページより、必要事項を記入の上、お申し込み・チケット購入が可能です。</p>

                <H2>登録対象者</H2>
                <p style={pStyle}>プロフェッショナル来場者証の購入を希望されるイノベーション・起業主体、テクノロジー企業、高等教育機関、研究機関、投資機関、業界団体などを対象としています。なお、登録にはフォーラムが定める参加資格審査の規定に適合する必要があります。</p>

                <H2>入場証の種類および権限</H2>
                <H3>全日パスA（通票A）</H3>
                <p style={pStyle}>クローズドイベントおよび別途チケットが必要なイベントを除く、年次総会期間中のすべての活動（開幕式兼全体会議、パラレルフォーラム、技術取引、フロンティアコンテスト、成果発表、付随イベントなど）に参加可能です。</p>
                
                <H3>全日パスB（通票B）</H3>
                <p style={pStyle}>開幕式兼全体会議、クローズドイベント、別途チケットが必要なイベントを除く、年次総会期間中の活動（パラレルフォーラム、技術取引、フロンティアコンテスト、成果発表、付随イベントなど）に参加可能です。</p>
                
                <H3>ワンデーパス（単日票）</H3>
                <p style={pStyle}>券面に記載された当日のみ有効。当日に開催される非クローズドイベントに参加可能です。</p>

                <H2>お申し込み方法</H2>
                <p style={pStyle}>下記のQRコードをスキャンするか、中関村フォーラム公式サイト（<a href="https://www.zgcforum.com" target="_blank" rel="noopener noreferrer" style={linkStyle}>www.zgcforum.com</a>）にアクセスし、「报名注册（申し込み・登録）」→「专业观众注册（プロフェッショナル来場者登録）」をクリックしてお申し込みください。詳細は申し込みページをご確認ください。</p>
                
                <div style={{ textAlign: 'center', margin: '24px 0' }}>
                    <NewsImage src="/images/news/2026/0308-qr.png" alt="Registration QR" style={{ width: '150px', display: 'inline-block' }} />
                </div>

                <H2>締め切り</H2>
                <p style={pStyle}>有料プロフェッショナル来場者の登録システムは、<strong>2026年3月22日</strong>に終了します。ただし、すでに資格審査を通過した方に限り、年次総会終了までチケットの購入が可能です。</p>

                <H2>中関村フォーラム（ZGC Forum）について</H2>
                <p style={pStyle}>2007年に創設された中関村フォーラムは、「イノベーションと発展」を恒久的なテーマとし、グローバルな科学技術イノベーションの交流・協力に向けた中国の国家級プラットフォームです。本フォーラムは、科学技術部、国家発展改革委員会、工業情報化部、国務院国有資産監督管理委員会、中国科学院、中国工程院、中国科学技術協会、および北京市政府が共同で主催しています。年次総会は主に「フォーラム会議」「成果発表」「技術取引」「フロンティアコンテスト」「付随イベント」の5つのセクションで構成されており、年間を通じて常設のシリーズイベントも開催し、世界のイノベーションリソースを高度に連携させ、科学技術成果の社会実装を推進しています。</p>
            </div>
        )
    },

    // ==========================================
    // 💡 修复重塑部分：2026-02-26 (100% 一字未删，纯正日文展现)
    // ==========================================
    {
        id: '20260226',
        date: '2026-02-26',
        title: {
            zh: '经国务院批准，2026年中关村论坛年会将于3月25日在北京盛大开幕',
            en: 'Approved by State Council: ZGC Forum 2026 Annual Conference to Open on March 25',
            ja: '2026年中関村フォーラム年次総会、3月25日に北京で開幕'
        },
        category: { zh: '官方公告', en: 'Official Notice', ja: '開催のお知らせ' },
        thumbnail: '/images/news/2026/022601-cover.jpg',
        summary: {
            zh: '2026年中关村论坛年会定于3月25日至29日在北京隆重举办。',
            en: 'Approved by the State Council, the ZGC Forum 2026 will open on March 25.',
            ja: '国務院の承認を得て、2026年中関村フォーラム年次総会が3月25日から29日まで北京にて開催されます。'
        },
        contentRender: (lang) => (
            <div>
                <p style={pStyle}>国務院の承認を得て、2026年中関村フォーラム年次総会が3月25日から29日まで北京にて開催されます。本年度の年次総会は、科学技術部、国家発展改革委員会、工業情報化部、国務院国有資産監督管理委員会、中国科学院、中国工程院、中国科学技術協会、および北京市政府の共同主催により行われます。</p>

                <H2>中関村フォーラムとは</H2>
                <p style={pStyle}>中関村フォーラムは、中国が世界に向けて科学技術イノベーションの交流・協力を推進する国家級プラットフォームです。2007年の創設以来、「イノベーションと発展」を恒久的なテーマとして掲げ、各国が先端技術や未来産業の発展動向を共に議論し、グローバルなイノベーション規則やガバナンスを共に協議し、イノベーション思想と発展理念を広く共有することで、科学技術イノベーションが世界の繁栄と発展を牽引する原動力となることを目指しています。</p>

                <H2>2026年年次総会の概要</H2>
                <p style={pStyle}>2026年中関村フォーラム年次総会は「科学技術イノベーションと産業イノベーションの深化する融合」を年度テーマに掲げ、「フォーラム会議」「成果発表」「技術取引」「先端技術コンテスト」「付帯イベント」の5つのセクションで構成されます。</p>
                <p style={pStyle}>期間中には、開幕式兼全体会議やパラレルフォーラム、重大成果特別発表会、中関村国際技術取引大会、中関村国際先端技術コンテスト総決勝などの活動が行われるほか、科学技術文化、科学普及、企業向け特別セッションなどの付帯イベントも実施される予定です。</p>

                <H2>開催情報</H2>
                <table style={tableStyle}>
                    <tbody>
                        <tr><td style={tdFirstStyle}>開催期間</td><td style={tdStyle}>2026年3月25日（水）〜 3月29日（日）</td></tr>
                        <tr><td style={tdFirstStyle}>開催地</td><td style={tdStyle}>北京</td></tr>
                        <tr><td style={tdFirstStyle}>主催</td><td style={tdStyle}>科学技術部、国家発展改革委員会、工業情報化部、国務院国有資産監督管理委員会、中国科学院、中国工程院、中国科学技術協会、北京市政府</td></tr>
                    </tbody>
                </table>
                <p style={pStyle}>（出典：新華社）</p>
            </div>
        )
    },

    
    {
        id: '20260101',
        date: '2026-01-01',
        title: { zh: '2026 谨贺新年', en: 'Happy New Year 2026', ja: '謹賀新年' },
        category: { zh: '公告', en: 'Announcement', ja: 'お知らせ' },
        thumbnail: '/images/news/2026/0101-cover.jpg',
        summary: {
            zh: '北京中关村日本驻在事务所全体员工向您致以最诚挚的新年问候。',
            en: 'Happy New Year 2026.',
            ja: '明けましておめでとうございます。平素はご愛顧を賜わり、厚く御礼申し上げます。'
        },
        contentRender: (lang) => (
            <div>
                <p style={pStyle}>明けましておめでとうございます。</p>
                <p style={pStyle}>平素はご愛顧を賜わり、厚く御礼申し上げます。</p>
                <p style={pStyle}>旧年中は、多大なるご尽力をいただき、誠にありがとうございました。<br/>2026 年も、より一層のご支援、お引立てを賜りますようお願い申し上げます。</p>
                <p style={pStyle}>本年も宜しくお願い申し上げます。</p>
                <p style={pStyle}>2026 年 1 月 1 日　元日</p>
            </div>
        )
    }
];