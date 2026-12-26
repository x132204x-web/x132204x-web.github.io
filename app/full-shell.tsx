import { ProjectLanguageLink } from "./project-return-link";
import { HomeLanguageLink, MenuToggle } from "./full-interactions";

type Locale = "zh" | "en";

export function FullHeader({ locale, page = "home", slug }: { locale: Locale; page?: "home" | "project"; slug?: string }) {
  const zh = locale === "zh";
  const base = `/${locale}/full/`;
  return (
    <header className="fn-header fn-header-minimal" id="top">
      <a className="fn-skip" href="#main-content">{zh ? "跳到正文" : "Skip to content"}</a>
      <a href={base} className="signed-name" aria-label={zh ? "夏诗淇 · 首页" : "Ashley Xia · Home"}>
        <img src="/favicon.svg" alt="" width="36" height="36" /> Ashley Xia
      </a>
      <MenuToggle locale={locale} />
      <nav className="fn-header-links" id="portfolio-nav" aria-label={zh ? "网站导航" : "Site navigation"}>
        <a href={`${base}#projects`}>{zh ? "项目" : "Projects"}</a>
        <a href={`${base}#experience`}>{zh ? "经历" : "Experience"}</a>
        <a href={`${base}#about`}>{zh ? "技能" : "Skills"}</a>
        <a href={`${base}#interests`}>{zh ? "兴趣" : "Interests"}</a>
        <span className="fn-language">
          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55">
            <circle cx="12" cy="12" r="9.5" /><ellipse cx="12" cy="12" rx="4" ry="9.5" /><path d="M2.5 12h19" />
          </svg>
          {page === "project" && slug ? <ProjectLanguageLink locale={locale} slug={slug}>{zh ? "EN" : "中文"}</ProjectLanguageLink>
            : <HomeLanguageLink locale={locale} />}
        </span>
        <a className="contact-button" href={`${base}#contact`}>{zh ? "联系" : "Contact"} <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}

export function FullFooter({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return (
    <footer className="fn-footer">
      <div className="pf-footer-links"><span>© 2026 Ashley Xia</span><a href={`/${locale}/`}>{zh ? "简历" : "Résumé"} ↗</a><a href="#top">{zh ? "回到页首" : "Back to top"} ↑</a></div>
    </footer>
  );
}
