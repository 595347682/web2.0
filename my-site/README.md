## 目录结构

```bash
my-site/
├─ components/
│  ├─ Carousel.jsx
│  ├─ Footer.jsx
│  ├─ Header.jsx
│  ├─ HeroBanner.jsx
│  ├─ LanguageSwitcher.jsx
│  ├─ Layout.jsx
│  └─ WizardForm.jsx
│
├─ context/
│  └─ LanguageContext.jsx
│
├─ data/
│  ├─ copy.js
│  ├─ formConfigs.js
│  ├─ news.js
│  ├─ reports.js
│  ├─ seminars.js
│  └─ leads.json
│
├─ pages/
│  ├─ _app.jsx
│  ├─ index.jsx
│  ├─ about.jsx
│  ├─ corporate.jsx
│  ├─ startup.jsx
│  ├─ news.jsx
│  ├─ career.jsx
│  ├─ report.jsx
│  ├─ search.jsx
│  ├─ tour.jsx
│  │
│  ├─ seminar/
│  │  ├─ index.jsx
│  │  ├─ forum.jsx
│  │  ├─ talent.jsx
│  │  ├─ consulting.jsx
│  │  ├─ cocreate.jsx
│  │  └─ tour.jsx
│  │
│  └─ api/
│     └─ leads.js
│
├─ public/
│  └─ images/
│
├─ styles/
│  └─ globals.css 
│
├─ package.json
├─ next.config.js
└─ README.md
```

## 安装依赖
在项目根目录执行： 
```bash
npm install
```
如果你使用的是 pnpm： 
```bash
pnpm install
```
如果你使用的是 yarn：
```bash
yarn install
```
## 启动项目
开发环境启动：
```bash
npm run dev
```
然后浏览器访问：
```bash
http://localhost:3000
```
## 构建生产版本
```bash
npm run build
```
启动生产环境：
```bash
npm run start
```

## 文件说明
输出的表单数据暂时存储在my-site/data包中,之后还得改
### 1、pages/_app.jsx
全局入口文件，用于： 注入 LanguageProvider 、包裹全站 Layout 、引入全局样式 globals.css
### 2、pages/index.jsx
首页页面： 首页 Hero 区、轮播图、快捷入口导航、根据语言显示不同文案
### 3、pages/about.jsx
关于我们页面：公司介绍、团队信息、发展历程 、使命与愿景等内容（只展示模块布局，剩下的得你自己填）
### 4、pages/corporate.jsx
公司页面： 展示公司相关介绍与内容
### 5、pages/startup.jsx
创业项目页面： 展示创业板块相关信息
### 6、pages/news.jsx
新闻列表页： 展示新闻内容、数据来源于 data/news.js（暂时编的）
### 7、pages/career.jsx
职业发展页面： 展示招聘/人才相关内容
### 8、pages/report.jsx
报告页面： 展示研究报告内容，数据来源于 data/reports.js
### 9、pages/search.jsx
检索页面： 网站搜索/检索入口
### 10、pages/tour.jsx
科技之旅页面： 展示科技参访、考察等内容
### 11、pages/seminar/index.jsx
论坛栏目首页： 展示 Seminar 分类入口 使用轮播和卡片导航
### 12、pages/seminar/forum.jsx
中关村论坛服务页： 使用 WizardForm 负责多步骤表单配置与提交
### 13、pages/seminar/talent.jsx
人才
### 14、pages/seminar/consulting.jsx
咨询服务页： 展示咨询类服务内容
### 15、pages/seminar/cocreate.jsx
共创日页面：占位
### 16、pages/seminar/tour.jsx
占位
### 17、pages/api/leads.js
本地 API 接口：（之后要改成连接后端的api） 接收前端 POST 的 JSON 表单数据。追加写入 data/leads.json，支持 GET 查看所有提交记录
### 18、components/Header.jsx
网站头部导航： Logo / 主菜单 / 移动端菜单，语言切换入口、子菜单展开逻辑
### 19、components/Footer.jsx
网站底部： 版权信息、底部导航、联系方式/说明等
### 20、components/Layout.jsx
全局布局组件： 包裹 Header + Footer 、统一全站页面结构 
### 21、components/HeroBanner.jsx
通用 Banner 组件： 页面顶部大图区域 、支持标题、副标题、图片、插槽内容
### 22、components/Carousel.jsx
简单轮播组件： 自动轮播、手动切换 、首页或栏目页使用
### 23、components/LanguageSwitcher.jsx
语言切换组件： 中文 / English / 日本語 切换 、与 LanguageContext 联动
### 24、components/WizardForm.jsx
多步骤表单组件： 支持 single / multi / fields / textarea / file 、支持 other 补充输入 、支持多语言文案 、提交时组装标准 JSON 、调用 /api/leads 保存到本地
### 25、context/LanguageContext.jsx
全局语言上下文： 管理当前语言状态 、提供 lang 和 setLang 、支持本地持久化
### 26、data/copy.js  （这里没想到好的语言切换方法，想着你只是页面固定布局，写死了，大段更新的话语言得写在后端..之后得改）
多语言文案字典： 中/英/日公共文案 、通过 t(lang, key) 获取对应语言文本
### 27、data/formConfigs.js
表单配置文件： 定义论坛表单字段 、定义多步骤结构 、支持中/英/日三语
### 28、data/news.js
新闻数据源： 存放新闻列表数据
### 29、data/reports.js
报告数据源： 存放报告列表数据
### 30、data/seminars.js
Seminar 服务数据源： 存放论坛/活动服务信息
### 31、data/leads.json
表单提交记录存储文件： API 会把提交记录写入这里
### 32、styles/globals.css
全局样式文件： 页面基础样式 布
### 33、public/images/
静态资源目录： 首页轮播图、Banner 图 、页面插图等
