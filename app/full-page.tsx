import { finalaceCover, fullArticles, fullProjects, travelEntries, readingEntries, experiments } from "./full-content";
import { resumeData, type ResumeLocale } from "./resume-data";
import { FullHeader, FullFooter } from "./full-shell";
import { CloudCatalogDemo } from "./cloud-catalog-demo";
import { NotebookAlbum, ReadingAnnotations, Snapshots } from "./full-interactions";
import "./full.css";
import "./portfolio.css";

function Experience({ locale }: { locale: ResumeLocale }) {
  const zh = locale === "zh";
  const { education, internships, activities, downloadName } = resumeData[locale];
  const groups = [
    { id: "education", title: zh ? "教育背景" : "Education", items: education },
    { id: "internship", title: zh ? "实习经历" : "Internship", items: internships },
    { id: "activities", title: zh ? "校园与社会实践" : "Campus & volunteer experience", items: activities },
  ];

  return (
    <div className="pb-wrap pf-background" id="experience">
      {groups.map(group => (
        <section key={group.id} className="pf-timeline" id={group.id} aria-labelledby={`${group.id}-title`}>
          <div>
            <h2 id={`${group.id}-title`}>{group.title}</h2>
            {group.id === "education" && (
              <div className="pf-links">
                <a className="pf-link" href={`/${locale}/`}>{zh ? "查看简历" : "View résumé"} ↗</a>
                <a className="pf-link" href={`/resume-xia-shiqi-${locale}.pdf`} download={downloadName}>
                  {zh ? "下载中文简历 PDF" : "Download PDF"} ↓
                </a>
              </div>
            )}
          </div>
          <ol>
            {group.items.map(item => {
              const job = "organization" in item;
              const title = job ? item.organization : item.school;
              const details = job ? item.highlights : item.showNotesOnHomepage && item.notes;
              return (
                <li key={title}>
                  <span>{item.period}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{job ? item.role : item.degree}</p>
                    {details && details.map(note => <p key={note}>{note}</p>)}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}

export default function FullPage({ locale }: { locale: ResumeLocale }) {
  const zh = locale === "zh";
  const data = resumeData[locale];
  const projects = fullProjects[locale];
  const printing = data.projects.find(item => item.slug === "campus-3d-printing");
  const articles = fullArticles[locale];
  const base = `/${locale}/full/`;
  return (
    <main className="full-site full-home builder-home simpler-home" lang={zh ? "zh-CN" : "en"}>
      <FullHeader locale={locale} />
      <div id="main-content" tabIndex={-1}>
        <section className="pf-landing pb-wrap" aria-labelledby="pf-title">
          <div className="pf-intro">
            <p className="availability">{zh ? "求职意向 · AI 产品经理实习生 / 商务运营实习生" : "Seeking AI product and business internships"}</p>
            <h1 id="pf-title">
              {zh ? "夏诗淇" : "Ashley"} <em lang="en">{zh ? "Ashley Xia" : "Xia"}</em>
            </h1>
            <p className="pf-bio">{zh
              ? <>我专注于 <strong>AI 产品设计与开发</strong>，独立开发了基于课件生成练习题的复习工具 FinalACE，并在智健启能科技实习期间参与 AI 健康应用的界面设计与开发。</>
              : <>I design and build <strong>AI products</strong>. I developed FinalACE to generate practice questions from course materials. At Zhijian Qineng Technology, I helped design and build interfaces for AI health applications.</>}</p>
            <p className="pf-bio">{zh
              ? "中国农业大学地理信息科学专业本科生，预计 2028 年毕业。2026 年秋季赴加州大学圣迭戈分校交换学习。"
              : "I study Geographic Information Science at China Agricultural University (Class of 2028). I spent fall 2026 as an exchange student at UC San Diego."}</p>
            <nav className="pf-links" aria-label={zh ? "简历与项目" : "Résumé and projects"}>
              <a className="work-link" href={`/${locale}/`}>{zh ? "查看简历" : "View résumé"} <span aria-hidden="true">↗</span></a>
              <a href="#projects">{zh ? "项目经历" : "Projects"} <span aria-hidden="true">↓</span></a>
              <a href={data.contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            </nav>
          </div>
          <Snapshots locale={locale} />
        </section>

        <section className="pf-work pb-wrap" id="projects" aria-labelledby="pf-work-title">
          <span id="lab" className="pb-anchor" /><span id="exploration" className="pb-anchor" /><span id="collaboration" className="pb-anchor" /><span id="process" className="pb-anchor" />
          <div className="pb-section-head">
            <svg viewBox="0 0 54 52" className="ink-star" aria-hidden="true">
              <path d="M26 4C24 18 25 35 27 48M5 26Q28 23 49 26M10 9Q28 24 43 43M9 42Q24 25 43 9" />
            </svg>
            <h2 id="pf-work-title">{zh ? "项目经历" : "Selected projects"}</h2>
          </div>
          <div className="pf-project-grid">
            {projects.map(project => {
              const isStudy = project.slug === "finalace";
              const path = `${base}projects/${project.slug}/`;
              return (
                <article className="pf-project" key={project.slug} data-project={project.slug}>
                  <div className="pf-project-image">
                    <h3>
                      <a href={path}>{project.name}
                        <span className="project-arrow" aria-hidden="true">↗</span>
                      </a>
                    </h3>
                    <p>{isStudy ? (zh ? "根据课件生成练习的 AI 复习工具" : "AI study companion") : (zh ? "商家与客户的共享商品目录 · 16 秒演示" : "Merchant catalog · 16s demo")}</p>
                    {isStudy ? (
                      <a className="study-shot" href={path} tabIndex={-1} aria-hidden="true">
                        <img {...finalaceCover} alt="" loading="lazy" />
                      </a>
                    ) : <CloudCatalogDemo locale={locale} compact />}
                  </div>
                  <p className="project-role">{isStudy ? (zh ? "独立设计与开发" : "Independent design & development") : (zh ? "团队项目 · 微信小程序" : "Team project · WeChat mini program")}</p>
                  <p>{project.summary}</p>
                  <div className="pf-links">
                    <a href={path}>{zh ? "项目详情" : "Case study"} <span aria-hidden="true">→</span></a>
                    {project.publicUrl && <a href={`${project.publicUrl}/#product-proof`} target="_blank" rel="noopener noreferrer">{zh ? "在线体验" : "Interactive demo"} <span aria-hidden="true">↗</span></a>}
                  </div>
                </article>
              );
            })}
          </div>
          {printing && (
            <article className="pf-printing" id="campus-3d-printing" aria-labelledby="printing-title">
              <div>
                <h3 id="printing-title">{printing.name}</h3>
                <p className="printing-role">{zh ? "团队项目 · 微信小程序" : "Team project · WeChat mini program"}</p>
                <p>{zh
                  ? "我参与了校园 3D 打印小程序的需求分析和产品设计，协调开发并测试了两种下单流程。"
                  : "I helped define requirements and design the campus 3D printing service. I coordinated development and tested two ordering processes."}</p>
                <h4>{zh ? "自定义模型报价" : "Custom model quotes"}</h4>
                <p>{zh
                  ? "学生从微信导入 STL 文件后可旋转预览模型。系统根据尺寸、材料和填充率估算费用与打印时间，管理员核价后开放下单。"
                  : "Students upload an STL file in WeChat and preview the model. Size, material and infill determine the estimated cost and print time. An operator confirms the price before checkout."}</p>
                <h4>{zh ? "社区模型订购" : "Fixed-price orders"}</h4>
                <p>{zh
                  ? "已审核的社区模型采用固定单价。学生可选择颜色、校内自提或配送，线下付款后在小程序内跟踪订单。"
                  : "Students choose a pre-approved model, select a color and arrange campus pickup or delivery. They pay offline and track the order in WeChat."}</p>
                <p className="printing-lesson">{zh
                  ? "测试中发现，界面需要明确区分预估费用与正式报价，并标明订单是否仍需审核。"
                  : "Testing highlighted the need to distinguish an estimate from a confirmed quote so students know when they can place an order."}</p>
              </div>
              <figure className="printing-previews">
                <div>
                  <a href="/printing-home.png" target="_blank" rel="noopener noreferrer">
                    <img src="/printing-home.png" alt={zh ? "从微信选择 STL 模型文件" : "STL file picker in WeChat"} width="750" height="1580" loading="lazy" />
                    <span>{zh ? "上传模型" : "Upload an STL"} ↗</span>
                  </a>
                  <a href="/printing-community.png" target="_blank" rel="noopener noreferrer">
                    <img src="/printing-community.png" alt={zh ? "模型社区里的挂件、单价和预计打印时间" : "Keychains with prices and print times in the community library"} width="750" height="1580" loading="lazy" />
                    <span>{zh ? "模型社区" : "Model library"} ↗</span>
                  </a>
                </div>
                <figcaption>
                  {zh ? "小程序界面预览。挂件模型来自 " : "Interface previews. Keychains by "}
                  <a href="https://github.com/Obijuan/freecad-key-chain-library">Obijuan {zh ? "及贡献者" : "& contributors"}</a>
                  {" · "}<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
                </figcaption>
              </figure>
            </article>
          )}
          <div className="pf-experiments">
            <div>
              <h3>{zh ? "技术探索" : "Technical explorations"}</h3>
              <p>{zh ? "我通过实际开发任务评估 AI 工具，重点检查生成结果是否符合需求，并分析偏差的原因。" : "I evaluate AI tools on development tasks by checking their output against product requirements and identifying where it falls short."}</p>
              <a className="pf-link" href={`${base}articles/my-ai-workflow/`}>{zh ? "AI 工具评估方法" : "How I test new AI tools"} ↗</a>
            </div>
            <div>{experiments[locale].map(item => (
              <details className="pf-experiment" key={item.id}>
                <summary><span>{item.name}</span><small>{item.status}</small><span className="pb-plus" aria-hidden="true">＋</span></summary>
                <p>{item.note} {item.id === "mac-notch" && <a className="pf-link" href={data.contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>}</p>
              </details>
            ))}</div>
          </div>
        </section>

        <Experience locale={locale} />

        <section className="pf-timeline pb-wrap" id="about" aria-labelledby="pf-about-title">
          <h2 id="pf-about-title">{zh ? "专业技能" : "Skills & languages"}</h2>
          <dl className="pf-skills">
            {data.skills.map(skill => (
              <div key={skill.category}>
                <dt>{skill.category}</dt>
                <dd>{skill.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="pf-opening pb-wrap" aria-labelledby="beyond-title">
          <div className="pb-section-head"><h2 id="beyond-title">{zh ? "旅行与志愿服务" : "Travel & volunteering"}</h2></div>
          <div className="pf-photo-strip">
            <figure id="xinjiang"><img src="/portrait-xinjiang-stage.jpg" width="1255" height="760" alt={zh ? "夏诗淇在新疆的山间" : "Ashley in the mountains of Xinjiang"} loading="lazy" /><figcaption className="pf-photo-story">
              <h3>{zh ? "新疆自驾与地理观察" : "A road trip through Xinjiang"}</h3>
              <p className="pf-photo-meta">{zh ? "新疆 · 2026 年 4 月" : "Xinjiang · April 2026"}</p>
              <p>{zh ? "第四次到新疆时，我从乌鲁木齐独自驾车出发，沿天山记录山地、草原和湖泊之间的地貌变化。" : "On my fourth visit to Xinjiang, I drove from Urumqi along the Tian Shan, photographing the transition from mountain slopes to grasslands and lakes."}</p>
            </figcaption></figure>
            <figure id="volunteering"><img src="/teaching-workshop.jpg" width="1400" height="933" alt={zh ? "夏令营期间，在课桌旁一起准备活动" : "Preparing activities together at summer camp"} loading="lazy" /><figcaption className="pf-volunteer-story">
              <h3>{zh ? "公益夏令营课程设计与教学" : "Curriculum design and volunteer teaching"}</h3>
              <p className="pf-volunteer-meta">{zh ? "种太阳公益夏令营 · 2025" : "Zhong Taiyang Volunteer Summer Camp · 2025"}</p>
              <p>{zh ? "我设计并教授地理、烹饪和科学课程，根据试讲反馈调整教案。作为队记负责人，我组织每日教学复盘并撰写结项报告。" : "I designed and taught geography, cooking, and science lessons, revising the plans after trial sessions. I also led daily team reviews and wrote the final report."}</p>
            </figcaption></figure>
          </div>
        </section>

        <section id="travel" className="pf-travel pb-wrap" aria-labelledby="travel-title">
          <NotebookAlbum locale={locale} entries={travelEntries[locale]} />
        </section>

        <section className="pb-notes pb-wrap" id="notebook" aria-labelledby="pb-notes-title">
          <div className="pb-section-head"><h2 id="pb-notes-title">{zh ? "文章选读" : "Selected writing"}</h2></div>
          <div id="writing">
            {articles.slice(0, 3).map(article => (
              <a className="pf-note-row" href={`${base}articles/${article.slug}/`} key={article.slug}>
                <time dateTime={article.date.replace(".", "-")}>{article.date}</time>
                <h3>{article.title}</h3>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          <details className="pb-personal pf-personal-notes">
            <summary>{zh ? "阅读与往期文章" : "Reading and earlier articles"}<span aria-hidden="true">＋</span></summary>
            <div className="pb-personal-content">
              <section id="reading">
                <h3>{zh ? "读书笔记" : "Reading notes"}</h3>
                <ReadingAnnotations locale={locale} entries={readingEntries[locale]} />
              </section>
              <nav className="earlier-notes" aria-label={zh ? "旧文" : "Earlier notes"}>
                {articles.slice(3).map(article => (
                  <a className="fn-text-link" href={`${base}articles/${article.slug}/`} key={article.slug}>{article.title} ↗</a>
                ))}
                <a id="updates" className="fn-text-link" href="/updates/">{zh ? "更早的记录" : "Earlier notes (Chinese)"} ↗</a>
              </nav>
            </div>
          </details>
        </section>

        <section className="pf-contact pb-wrap" id="contact">
          <div>
            <h2>{zh ? "联系方式" : "Contact"}</h2>
            <p>{zh ? "欢迎就 AI 产品管理、商务运营实习或项目合作与我联系。可使用中文或英文沟通。" : "Please contact me about AI product management or business operations internships and project collaborations. I work in English and Mandarin."}</p>
          </div>
          <div>
            <a className="pb-email" href={`mailto:${data.contact.email}`}>{data.contact.email} <span aria-hidden="true">↗</span></a>
            <div className="pf-links">
              <a href={data.contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href={data.contact.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href={`/${locale}/`}>{zh ? "简历" : "Résumé"} ↗</a>
            </div>
          </div>
        </section>
      </div>
      <FullFooter locale={locale} />
    </main>
  );
}
