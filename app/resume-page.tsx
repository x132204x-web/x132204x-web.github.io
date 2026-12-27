import { resumeData, type ResumeExperience, type ResumeLocale } from "./resume-data";
import "./resume.css";

const labels = {
  zh: {
    document: "个人简历", fullSite: "作品集", pdf: "下载中文简历 PDF",
    education: "教育背景", internship: "实习经历", projects: "项目经历", activities: "实践经历",
    skills: "技能与语言", contact: "联系方式", role: "我的职责",
    visit: "访问产品", caseStudy: "项目详情", email: "邮箱", phone: "电话 / 微信",
    github: "GitHub", skip: "跳到简历内容", nav: "简历导航", languages: "选择语言",
    more: "作品集包含项目案例、产品演示与实践总结。", moreLink: "查看作品集",
    back: "回到顶部", imageAlt: "夏诗淇在新疆旅行", footer: "夏诗淇 · 个人简历",
  },
  en: {
    document: "RÉSUMÉ", fullSite: "Portfolio", pdf: "Download English résumé PDF",
    education: "Education", internship: "Internship", projects: "Selected projects", activities: "Campus & volunteering",
    skills: "Skills & languages", contact: "Contact", role: "My role",
    visit: "Visit product", caseStudy: "Read the case study", email: "Email", phone: "Phone / WeChat",
    github: "GitHub", skip: "Skip to résumé", nav: "Résumé navigation", languages: "Choose language",
    more: "The portfolio includes project case studies, product demos and work experience.", moreLink: "View portfolio",
    back: "Back to top", imageAlt: "Ashley Xia in Xinjiang", footer: "Ashley Xia · Résumé",
  },
} as const;

function ExperienceSection({ id, title, entries }: {
  id: string;
  title: string;
  entries: readonly ResumeExperience[];
}) {
  return (
    <section className="resume-section" id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <div className="resume-section-body">
        {entries.map(item => (
          <article key={item.id} className="resume-entry">
            <div className="resume-entry-heading"><h3>{item.organization}</h3><span>{item.period}</span></div>
            <p className="resume-subtitle">{item.role}</p>
            <ul className="resume-highlights">{item.highlights.map(detail => <li key={detail}>{detail}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function ResumePage({ locale }: { locale: ResumeLocale }) {
  const data = resumeData[locale];
  const copy = labels[locale];
  const pdf = `/resume-xia-shiqi-${locale}.pdf`;

  return (
    <main className="resume-page" lang={locale === "zh" ? "zh-CN" : "en"} id="top">
      <a className="resume-skip" href="#resume-content">{copy.skip}</a>
      <header className="resume-topbar">
        <a className="resume-brand" href={`/${locale}/`}>{data.name}<span>{copy.document}</span></a>
        <nav className="resume-version-nav" aria-label={copy.languages}>
          <div className="resume-language-switch">
            <a href="/zh/" lang="zh-CN" hrefLang="zh-CN" aria-current={locale === "zh" ? "page" : undefined}>中文</a>
            <a href="/en/" lang="en" hrefLang="en" aria-current={locale === "en" ? "page" : undefined}>EN</a>
          </div>
          <a className="resume-full-link" href={`/${locale}/full/`}>{copy.fullSite}</a>
        </nav>
      </header>

      <div className="resume-sheet" id="resume-content">
        <section className="resume-intro" aria-labelledby="resume-name">
          <div>
            <p className="resume-eyebrow">{copy.document} / ASHLEY XIA</p>
            <div className="resume-name-line"><h1 id="resume-name">{data.name}</h1><span lang={locale === "zh" ? "en" : "zh-CN"}>{data.alternateName}</span></div>
            <p className="resume-summary">{data.summary}</p>
            <p className="resume-location">{data.location}</p>
            <div className="resume-intro-actions">
              <a className="resume-download" href={pdf} download={data.downloadName}>{copy.pdf}</a>
              <a className="resume-inline-link" href={data.contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a className="resume-inline-link" href={`mailto:${data.contact.email}`}>{data.contact.email}</a>
            </div>
          </div>
          <img className="resume-portrait" src="/portrait-xinjiang-crop.jpg" alt={copy.imageAlt} width="148" height="184" />
        </section>

        <nav className="resume-sections-nav" aria-label={copy.nav}>
          <a href="#education">{copy.education}</a>
          <a href="#experience">{copy.internship}</a>
          <a href="#activities">{copy.activities}</a>
          <a href="#work">{copy.projects}</a>
          <a href="#skills">{copy.skills}</a>
          <a href="#contact">{copy.contact}</a>
        </nav>

        <section className="resume-section" id="education" aria-labelledby="education-title">
          <h2 id="education-title">{copy.education}</h2>
          <div className="resume-section-body">
            {data.education.map((item) => (
              <article key={item.school} className="resume-entry">
                <div className="resume-entry-heading"><h3>{item.school}</h3><span>{item.period}</span></div>
                <p className="resume-subtitle">{item.degree} · {item.location}</p>
                {item.notes.map(note => <p className="resume-education-notes" key={note}>{note}</p>)}
              </article>
            ))}
          </div>
        </section>

        <ExperienceSection id="experience" title={copy.internship} entries={data.internships} />
        <ExperienceSection id="activities" title={copy.activities} entries={data.activities} />

        <section className="resume-section" id="work" aria-labelledby="work-title">
          <h2 id="work-title">{copy.projects}</h2>
          <div className="resume-section-body">
            {data.projects.map((project) => (
              <article className="resume-entry resume-project" key={project.slug}>
                <div className="resume-entry-heading"><h3>{project.name}</h3>{project.period && <span>{project.period}</span>}</div>
                <p className="resume-subtitle">{project.category}</p>
                <p className="resume-role"><span>{copy.role}</span>{project.role}</p>
                <ul className="resume-highlights">
                  {project.highlights.map(item => typeof item === "string"
                    ? <li key={item}>{item}</li>
                    : <li key={item.result}>{item.before}<strong>{item.result}</strong>{item.after}</li>)}
                </ul>
                <div className="resume-project-links">
                  {project.publicUrl && <a className="resume-inline-link" href={project.publicUrl} target="_blank" rel="noreferrer">{copy.visit}</a>}
                  <a className="resume-inline-link" href={project.slug === "campus-3d-printing"
                    ? `/${locale}/full/#campus-3d-printing`
                    : `/${locale}/full/projects/${project.slug}/?from=${locale}`}>{copy.caseStudy}</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section" id="skills" aria-labelledby="skills-title">
          <h2 id="skills-title">{copy.skills}</h2>
          <div className="resume-skills">
            {data.skills.map((item) => <div key={item.category}><h3>{item.category}</h3><p>{item.items.join(" · ")}</p></div>)}
          </div>
        </section>

        <section className="resume-section resume-contact" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">{copy.contact}</h2>
          <dl>
            <div><dt>{copy.email}</dt><dd><a href={`mailto:${data.contact.email}`}>{data.contact.email}</a></dd></div>
            <div><dt>{copy.phone}</dt><dd><a href={`tel:${data.contact.phone}`}>{data.contact.phone}</a></dd></div>
            <div><dt>LinkedIn</dt><dd><a href={data.contact.linkedin} target="_blank" rel="noreferrer">Ashley Xia ↗</a></dd></div>
            <div><dt>{copy.github}</dt><dd><a href={data.contact.github} target="_blank" rel="noreferrer">{data.contact.githubLabel}</a></dd></div>
          </dl>
        </section>
        <aside className="resume-more"><p>{copy.more}</p><a className="resume-inline-link" href={`/${locale}/full/`}>{copy.moreLink}</a></aside>
      </div>
      <footer className="resume-footer"><span>© 2026 {copy.footer}</span><a href="#top">{copy.back}</a></footer>
    </main>
  );
}
