import { useMemo } from "react";
import { useLanguage } from "../context/LanguageContext";
import { t } from "../data/copy";

const members = [
    { name: "Member A", role: "Director" },
    { name: "Member B", role: "Project Lead" },
    { name: "Member C", role: "Coordinator" },
];

function useInViewOnce({ threshold = 0.22, rootMargin = "0px 0px -12% 0px" } = {}) {
    const { useEffect, useRef, useState } = require("react");
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el || inView) return;

        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    io.disconnect();
                }
            },
            { threshold, rootMargin }
        );

        io.observe(el);
        return () => io.disconnect();
    }, [inView, threshold, rootMargin]);

    return { ref, inView };
}

function AboutRevealBlock({ bgImage, children }) {
    const { ref, inView } = useInViewOnce();

    return (
        <section ref={ref} className="about-reveal">
            <div
                className={`about-reveal__bg ${inView ? "is-show" : ""}`}
                aria-hidden="true"
                style={{ backgroundImage: bgImage ? `url(${bgImage})` : "none" }}
            />
            <div className={`about-reveal__content ${inView ? "is-show" : ""}`}>{children}</div>
        </section>
    );
}

export default function AboutPage() {
    const { lang } = useLanguage();

    const page = useMemo(
        () => ({
            title: t(lang, "aboutTitle"),
            desc: t(lang, "aboutDesc"),
            teamTitle: t(lang, "aboutTeamTitle"),
            historyTitle: t(lang, "aboutHistoryTitle"),

            missionTitle: t(lang, "aboutMissionTitle"),
            missionDesc: t(lang, "aboutMissionDesc"),
            teamDesc: t(lang, "aboutTeamDesc"),
            historyDesc: t(lang, "aboutHistoryDesc"),
        }),
        [lang]
    );

    return (
        <div className="about-page">
            {/* 顶部大标题图 */}
            <section className="about-hero">
                <div
                    className="about-hero__bg"
                    aria-hidden="true"
                    style={{
                        // 这里给占位：你改成自己的 hero 大图文件名即可
                        backgroundImage:
                            'linear-gradient(90deg, rgba(10,20,40,.82), rgba(10,20,40,.45)), url(/images/about/about-hero.jpg)',
                    }}
                />
                <div className="container about-hero__inner">
                    <div className="about-hero__badge">Takumi</div>
                    <h1 className="about-hero__title">{page.title}</h1>
                    <p className="about-hero__subtitle">{page.desc}</p>
                </div>
            </section>

            {/* 模块：使命 */}
            <AboutRevealBlock bgImage="/images/about/about-mission.jpg">
                <div className="container">
                    <div className="about-module">
                        <h2 className="about-module__title">{page.missionTitle}</h2>
                        <p className="about-module__desc">{page.missionDesc}</p>
                    </div>
                </div>
            </AboutRevealBlock>

            {/* 模块：团队（你的原内容也会一起延迟展示） */}
            <AboutRevealBlock bgImage="/images/about/about-team.jpg">
                <div className="container">
                    <div className="about-module">
                        <h2 className="about-module__title">{page.teamTitle}</h2>
                        <p className="about-module__desc">{page.teamDesc}</p>

                        <div className="card-grid" style={{ marginTop: 18 }}>
                            {members.map((m) => (
                                <div key={m.name} className="card about-card">
                                    <strong>{m.name}</strong>
                                    <p>{m.role}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </AboutRevealBlock>

            {/* 模块：历史（你的原内容也会一起延迟展示） */}
            <AboutRevealBlock bgImage="/images/about/about-history.jpg">
                <div className="container">
                    <div className="about-module">
                        <h2 className="about-module__title">{page.historyTitle}</h2>
                        <p className="about-module__desc">{page.historyDesc}</p>

                        <div className="card about-card about-card--history" style={{ marginTop: 18 }}>
                            <p>2024 - Project launched</p>
                            <p>2025 - Service expanded</p>
                            <p>2026 - Multilingual website rollout</p>
                        </div>
                    </div>
                </div>
            </AboutRevealBlock>
        </div>
    );
}
