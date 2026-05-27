# 北京中関村日本駐在事務所 公式ウェブサイト (ZGC Japan Portal)

本プロジェクトは、北京中関村日本駐在事務所のグローバルイノベーションエコシステム、中関村フォーラム（ZGC Forum）関連サービス、日中クロスボーダー企業コンサルティング、および国際人材育成などの基盤業務を統合的に発信する、多言語（中国語・英語・日本語）対応オフィシャルポータルサイトである。


## 1. 主要機能と技術的特徴 (Key Features)

本システムは、保守性とアクセシビリティを最優先したモダンフロントエンドアーキテクチャを採用している。

* **一元化多言語制御センター (Unified Multi-language Context)**: `LanguageProvider` による一元的な状態管理。全サイト文案（中/英/日）をリアルタイムで同期し、表示の遅延やちらつきを完全に排除している。
* **高堅牢性レスポンシブ・レイアウト (Fluid Responsive Design)**: デスクトップ全画面、モバイル縦画面、および PC 画面分割（50%スプリット）など、あらゆる表示環境に完全追従する。`order: -1` 反転技術により、モバイル表示時の図文崩れを防止する。
* **ステップ式動的フォームとデータ監査 (Smart Wizard Form & Validation)**: 高効率な `WizardForm` を実装。`Zod` による高精度な型安全性と境界保護を実現し、Lark ワークフローと非同期連携する。
* **低結合モジュール型アーキテクチャ (Low Coupling Layout Patterns)**: グローバル `Layout` 構造により Header と Footer を高凝集に制御し、各ページコンポーネントの独立性を維持する。

---

## 2. 開発環境とインストール (Getting Started)

### 前提条件
* **Node.js**: `v18.0.0` 以上を推奨 (LTS 安定版)
* **パッケージマネージャー**: `npm` または `yarn`

### インストールと実行
```bash
# 1. 依存関係のインストール
npm install

# 2. ローカル開発サーバーの起動
npm run dev

# 3. 本番環境用ビルド
npm run build

```

---

## 3. プロジェクト構造 (Project Structure)

本システムのディレクトリ構成および各レイヤーの責務定義は以下の通りである。
my-site/
├── src/
│   ├── components/      # 高い凝集度を持ち、再利用可能な原子レベルのUIコンポーネント
│   │   ├── Header.jsx     # トップナビゲーション：多言語リアルタイム切り替え、バイリンガル全体検索機関を統合
│   │   ├── Footer.jsx     # フッター：事務所連絡先マトリックス、キー不要のGoogle Maps安全埋め込み層を統合
│   │   ├── Layout.jsx     # グローバル共有レイアウトカプセル化層（Header/Footerの一元注入）
│   │   ├── Carousel.jsx   # カルーセルスライドコンポーネント
│   │   ├── HeroBanner.jsx  # ページ上部ワイドバナーコンポーネント
│   │   ├── SearchModal.jsx  # 全サイトバイリンガル検索モーダルポップアップ
│   │   └── WizardForm.jsx  # ステップ形式アンケートフォームコンポーネント (Lark飛書自動化ワークフロー連携)
│   ├── context/           # 状態管理層
│   │   └── LanguageContext.jsx  # 全サイト多言語コンテキスト環境管理
│   ├── data/              # 静的データマトリックス層
│   │   ├── copy.js        # 全サイト核心多言語マッピング辞書
│   │   ├── formConfigs.js  # ビジネスアンケート動的フォーム核心設定ファイル
│   │   └── news/          # 過去数年のニュース静的データセット (index.js / news2023.js - news2026.js)
│   ├── pages/             # Next.js ファイルシステムベースのルーティング層 (Page Router)
│   │   ├── _app.jsx       # アプリケーション唯一のグローバルエントリー（Layout集中ラップポイント）
│   │   ├── index.jsx      # 事務所総合トップページ（戦略的発展タイムライン、厳選イノベーション要素セクションを統合）
│   │   ├── privacy-policy.jsx  # プライバシーポリシーコンプライアンスページ
│   │   ├── terms.jsx      # ユーザー利用規約ページ
│   │   ├── api/lark/      # 飛書フォーム非同期データフロー送信インターフェース (submit.js)
│   │   ├── news/          # ニュース・動向の二次集約ページ (index.jsx)
│   │   └── service/       # 業務紹介二次ルーティング (index.jsx / consulting.jsx / forum.jsx / talent.jsx)
│   └── styles/            # スタイルシート層
│       └── globals.css    # グローバルスタイル宣言、アトミックCSS変数、レスポンシブメディアクエリ
├── public/                # 静的リソースルートディレクトリ
│   ├── images/            # 全サイト視覚リソースフォルダー (brand logos, homepage, news, service)
│   └── pdf/               # デリバリーレベル多言語PDFドキュメント (中関村フォーラム最新日程 JA/EN/ZH を含む)
└── tsconfig.json          # TypeScriptコンパイラ核心設定ファイル