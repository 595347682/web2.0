# 北京中关村日本驻在事务所 官方门户网站 (ZGC Japan Portal)

本项目是为北京中关村日本驻在事务所量身定制的官方门户网站，集中展示其全球科技创新生态、中关村论坛（ZGC Forum）相关服务、中日跨境企业咨询以及国际化人才培育等核心业务基盘。


## 1. 核心功能与技术优势 (Key Features)

本项目采用模块化设计，契合国际化交付标准：

* **一元化多语言控制中心 (Unified Multi-language Context)**: 基于 `LanguageProvider` 的高层状态下发，全站文案（中/英/日）一键同步切换，零闪烁。
* **高鲁棒性弹性流式排版 (Fluid Responsive Design)**: 适配桌面全屏、手机竖屏及 PC 分屏；引入 `order: -1` 反转流技术，规避了移动端图文交错布局的切割痛点。
* **分步动态问卷与数据审计 (Smart Wizard Form & Validation)**: 封装 `WizardForm` 向导，通过 `Zod` 进行底层高精度数据校验，异步对接 Lark 审批流。
* **低耦合模块化架构 (Low Coupling Layout Patterns)**: 全局 `Layout` 架构高内聚控制 Header 与 Footer，各路由页面高度解耦。

---

## 2. 开发环境与安装 (Getting Started)

### 环境要求
* **Node.js**: `v18.0.0` 或更高版本 (LTS 稳定版)
* **包管理器**: `npm` 或 `yarn`

### 安装与运行
```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器
npm run dev

# 3. 生产环境编译打包
npm run build

```

---

## 3. 项目目录树 (Project Structure)
my-site/
├── src/
│   ├── components/      # 高内聚、可复用的原子级 UI 组件
│   │   ├── Header.jsx     # 顶栏导航：集成多语言实时切换、双语全局搜索机构
│   │   ├── Footer.jsx     # 页脚：集成事务所联系矩阵、免密钥 Google Maps 安全嵌入层
│   │   ├── Layout.jsx     # 全局公共布局封装层（一元化 Header/Footer 注入）
│   │   ├── Carousel.jsx   # 轮播图幻灯片组件
│   │   ├── HeroBanner.jsx  # 页面顶部宽幅 Banner 组件
│   │   ├── SearchModal.jsx  # 全站双语检索模态弹窗
│   │   └── WizardForm.jsx  # 分步问卷表单组件 (Lark 飞书自动化工作流对接)
│   ├── context/           # 状态管理层
│   │   └── LanguageContext.jsx  # 全站多语言上下文环境管理
│   ├── data/              # 静态数据矩阵层
│   │   ├── copy.js        # 全站核心多语言映射辞书
│   │   ├── formConfigs.js  # 商务问卷动态表单核心配置文件
│   │   └── news/          # 历年新闻静态数据集 (index.js / news2023.js - news2026.js)
│   ├── pages/             # Next.js 基于文件系统的路由层 (Page Router)
│   │   ├── _app.jsx       # 应用程序全局唯一入口（Layout 集中包裹点）
│   │   ├── index.jsx      # 事务所综合首页（集成战略发展时间轴、精选创新要素板块）
│   │   ├── privacy-policy.jsx  # 隐私政策合规页面
│   │   ├── terms.jsx      # 用户服务条款页面
│   │   ├── api/lark/      # 飞书表单异步数据流提交接口 (submit.js)
│   │   ├── news/          # 新闻动态二级聚合页 (index.jsx)
│   │   └── service/       # 业务介绍二级路由 (index.jsx / consulting.jsx / forum.jsx / talent.jsx)
│   └── styles/            # 样式表层
│       └── globals.css    # 全局样式声明、原子 CSS 变量、响应式媒体查询
├── public/                # 静态资源根目录
│   ├── images/            # 全站视觉资源文件夹 (brand logos, homepage, news, service)
│   └── pdf/               # 交付级多语言 PDF 文档 (含中关村论坛最新日程 JA/EN/ZH)
└── tsconfig.json          # TypeScript 编译器核心配置文件