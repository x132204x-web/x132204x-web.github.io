import { notFound } from "next/navigation";
import { finalaceCover, fullProjects } from "./full-content";
import ProjectReturnLink from "./project-return-link";
import { FullFooter, FullHeader } from "./full-shell";
import { FinalaceHistory } from "./finalace-history";
import { ProjectDemo } from "./project-demo";
import "./full.css";
import "./full-detail.css";
import "./portfolio.css";

type Locale = "zh" | "en";
type DetailProps = { locale: Locale; slug: string };

const imageSizes: Record<string, { width: number; height: number }> = {
  [finalaceCover.src]: finalaceCover,
  "/finalace-history/2026-12-21-course.png": { width: 950, height: 676 },
  "/finalace-upload.png": { width: 906, height: 1024 },
  "/finalace-quiz.png": { width: 1003, height: 1057 },
};

const words = {
  zh: {
    case: "项目案例",
    role: "个人职责",
    status: "项目进展",
    context: "项目背景与目标",
    decisions: "关键设计决策",
    workflow: "业务流程",
    materials: "新建课程时，学生要先填什么？",
    viewImage: "查看大图",
    learning: "项目总结",
    visit: "体验在线示例",
    newTab: "（在新标签页打开）",
    nextProject: "下一个项目",
    imageCaptions: ["2026 年 6 月", "2026 年 12 月"],
    courseNotes: ["上传框排在课程名称、科目类型和复习模式之后。学生还没选文件，就得先考虑如何复习。", "选课件后自动填入课程名。课件和真题分开上传，复习目标和节奏收进可选设置。"],
  },
  en: {
    case: "Case study",
    role: "Responsibilities",
    status: "Project status",
    context: "Project overview",
    decisions: "Design decisions",
    workflow: "Merchant workflow",
    materials: "What should students fill in first?",
    viewImage: "View full image",
    learning: "Key insight",
    visit: "Interactive demo",
    newTab: " (opens in a new tab)",
    nextProject: "Next project",
    imageCaptions: ["June 2026", "December 2026"],
    courseNotes: ["The upload area came after the course name, subject type and study mode. Students saw decisions about how to study before they could choose a file.", "Choosing a file fills in the course name. Lecture notes and past papers have separate upload areas, and review goals sit inside optional settings."],
  },
} as const;

function SectionHeading({ children }: { number: string; children: React.ReactNode }) {
  return <div className="fd-section-heading"><h2>{children}</h2></div>;
}

export function FullProjectPage({ locale, slug }: DetailProps) {
  const collection = fullProjects[locale];
  const projectIndex = collection.findIndex((item) => item.slug === slug);
  const project = collection[projectIndex];
  if (!project) notFound();

  const w = words[locale];
  const next = collection[(projectIndex + 1) % collection.length];
  const isFinalace = slug === "finalace";
  const zh = locale === "zh";

  return (
    <main className="full-site full-detail" lang={locale === "zh" ? "zh-CN" : "en"}>
      <FullHeader locale={locale} page="project" slug={slug} />
      <article className="fd-project fd-wrap" id="main-content" tabIndex={-1}>
        <div className="fd-return"><ProjectReturnLink locale={locale} /></div>
        {isFinalace ? (
          <>
            <header className="fd-project-opening fd-study-opening">
              <div>
                <h1>{project.name}</h1>
                <p className="fd-project-type">{zh ? "独立设计与开发 · 用课件生成练习题和分步解析" : "I designed and built a study tool that turns class notes into quizzes and worked solutions."}</p>
              </div>
              <div className="fd-study-links">
                <a className="fd-text-link" href={`/${locale}/full/#finalace-demo`}>
                  {zh ? "首页看 38 秒演示" : "Watch the 38s demo"} <span aria-hidden="true">↗</span>
                </a>
                {project.publicUrl && (
                  <a className="fd-text-link" href={`${project.publicUrl}/#product-proof`} target="_blank" rel="noopener noreferrer">
                    {w.visit} <span aria-hidden="true">↗</span><span className="fd-sr-only">{w.newTab}</span>
                  </a>
                )}
              </div>
            </header>
            <div className="pf-beta">
              <p>{zh
                ? "复习时，我常常整理完一章才发现手边没有配套的题。我借助 AI 编程工具，花 5 天做出首版。两轮内测有 50–100 人参与。有人反馈大型 PPT 解析慢，我就调整了文件解析和 AI 处理流程。"
                : "I’d finish reviewing a chapter and have no matching questions to practice on. I built the first version in 5 days with AI coding tools. Across two beta rounds, 50–100 people tried it. When testers reported long waits for large slide decks, I revised how the app parsed files and processed them with AI."}</p>
            </div>
            <FinalaceHistory locale={locale} />
            <aside className="pf-next-test">
              <p className="fd-eyebrow">{zh ? "下一轮想验证什么" : "What I’d test next"}</p>
              <p>{project.learning}</p>
            </aside>
            <section className="fd-materials" aria-labelledby="project-materials-title">
              <div className="fd-section-heading"><h2 id="project-materials-title">{w.materials}</h2></div>
              <div className="fd-screenshot-list">
                {project.images?.map((src, index) => <figure className="fd-screenshot" key={src}>
                  <figcaption>
                    <strong>{w.imageCaptions[index]}</strong>
                    <a href={src} target="_blank" rel="noopener noreferrer">{w.viewImage}<span aria-hidden="true"> ↗</span><span className="fd-sr-only">{w.newTab}</span></a>
                    <p>{w.courseNotes[index]}</p>
                  </figcaption>
                  <a href={src} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
                    <img src={src} {...imageSizes[src]} alt={`${project.name} · ${w.materials} · ${w.imageCaptions[index]}`} loading="lazy" decoding="async" />
                  </a>
                </figure>)}
              </div>
            </section>
          </>
        ) : (
          <>
            <header className="fd-project-opening">
              <div>
                <p className="fd-eyebrow">{w.case}<span aria-hidden="true"> / </span>{String(projectIndex + 1).padStart(2, "0")}</p>
                <h1>{project.name}</h1>
                <p className="fd-project-type">{project.type}</p>
              </div>
              <p className="fd-project-question">{project.question}</p>
            </header>
            <ProjectDemo slug={slug} locale={locale} />
            <div className="fd-project-layout">
              <aside className="fd-project-margin" aria-label={w.role}>
                <div className="fd-meta-block">
                  <h2>{w.role}</h2>
                  <ul>{project.role.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
                <div className="fd-meta-block">
                  <h2>{w.status}</h2>
                  <p className="fd-status"><span aria-hidden="true" />{project.status}</p>
                </div>
              </aside>

              <div className="fd-project-body">
                <section className="fd-prose-section">
                  <SectionHeading number="01">{w.context}</SectionHeading>
                  <p className="fd-lede">{project.summary}</p>
                  <p>{project.solution}</p>
                </section>

                <section className="fd-prose-section">
                  <SectionHeading number="02">{w.decisions}</SectionHeading>
                  <div className="fd-decisions">
                    {project.decisions.map((decision) => <div className="fd-decision" key={decision.title}><h3>{decision.title}</h3><p>{decision.body}</p></div>)}
                  </div>
                </section>

                <section className="fd-prose-section">
                  <SectionHeading number="03">{w.workflow}</SectionHeading>
                  <ol className="fd-workflow">
                    {project.features.map((feature, index) => <li key={feature}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><p>{feature}</p></li>)}
                  </ol>
                </section>

                <section className="fd-prose-section">
                  <SectionHeading number="04">{w.status}</SectionHeading>
                  <p>{project.progress}</p>
                </section>
              </div>
            </div>

            <aside className="fd-learning">
              <p className="fd-eyebrow">{w.learning}</p>
              <p>{project.learning}</p>
            </aside>
          </>
        )}

        <nav className="fd-endnav" aria-label={locale === "zh" ? "项目导航" : "Project navigation"}>
          <ProjectReturnLink locale={locale} />
          {next && next.slug !== slug && <a className="fd-next" href={`/${locale}/full/projects/${next.slug}/`}><span>{w.nextProject}</span><strong>{next.name}<span aria-hidden="true"> ↗</span></strong></a>}
        </nav>
      </article>
      <FullFooter locale={locale} />
    </main>
  );
}
