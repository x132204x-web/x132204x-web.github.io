import { finalaceCover, fullArticles, fullProjects, travelEntries, readingEntries, experiments } from "./full-content";
import { resumeData, type ResumeLocale } from "./resume-data";
import { FullHeader, FullFooter } from "./full-shell";
import { CloudCatalogDemo } from "./cloud-catalog-demo";
import { NotebookAlbum, ReadingAnnotations, Snapshots } from "./full-interactions";
import "./full.css";
import "./portfolio.css";

const funFacts = {
  en: [
    "My trip to Russia tested my patience and my sense of humor.",
    "When I admire someone, I try one of their habits.",
    "I like my desk a little too tidy.",
    "I still think better with a pen in my hand.",
    "I’d rather try a rough first version than keep imagining it.",
    "I get more joy from giving than receiving.",
  ],
  zh: [
    "去了趟俄罗斯，耐心和幽默感都派上了用场。",
    "遇到佩服的人，我会挑一个习惯跟着学。",
    "桌面乱一点，我就忍不住想收拾。",
    "想事情的时候，手里还是得有支笔。",
    "有了想法，我喜欢先做个粗糙的版本试试。",
    "比起收到礼物，我更喜欢送礼物。",
  ],
};

function Experience({ locale }: { locale: ResumeLocale }) {
  const zh = locale === "zh";
  const { education, internships, activities, downloadName } = resumeData[locale];
  const groups = [
    { id: "education", title: zh ? "教育背景" : "Education", items: education },
    { id: "internship", title: zh ? "实习经历" : "Internship", items: internships },
    { id: "activities", title: zh ? "校园与社会实践" : "Campus & volunteering", items: activities },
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
              return (
                <li key={title}>
                  <span>{item.period}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{job ? item.role : item.degree}</p>
                    {job && <p>{item.highlights[0]}</p>}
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
            <p className="availability">{zh ? "正在寻找 AI 产品或商务方向的实习" : "Open to AI product and business internships"}</p>
            <h1 id="pf-title">
              {zh ? "你好，我是" : "Hi, I’m "}<em>{zh ? "夏诗淇" : "Ashley"}
                <svg aria-hidden="true" viewBox="0 0 298 23" preserveAspectRatio="none">
                  <path d="M3 17C58 5 209 -4 295 11M57 20C114 13 209 9 250 14" />
                </svg>
              </em>{zh ? "。" : "."}
            </h1>
            <p className="pf-bio">{zh
              ? <>每次发现新的 <strong>AI 工具</strong>，我都想拿手边的难题试一试。期末复习时，我好奇它能不能从课件里出题，帮我找到没学懂的地方。于是我做了 FinalACE。</>
              : <>When I discover a new <strong>AI tool</strong>, I want to try it on a real problem. Could it quiz me on my lecture slides and show me what I’d missed? That question led me to build FinalACE.</>}</p>
            <p className="pf-bio">{zh
              ? "我在中国农业大学读地理信息科学，也去加州大学圣迭戈分校交换过一学期，学习国际商务。我很好奇，同一个产品换个地方，大家会怎么用？"
              : "I study Geographic Information Science at China Agricultural University and spent a semester studying International Business at UC San Diego. I’m curious how people in different places use the same product."}</p>
            <nav className="pf-links" aria-label={zh ? "从这里开始" : "Start here"}>
              <a className="work-link" href="#projects">{zh ? "看看我的项目" : "Explore my work"} <span aria-hidden="true">↓</span></a>
              <a href={`/${locale}/`}>{zh ? "简历" : "Résumé"} <span aria-hidden="true">↗</span></a>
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
            <h2 id="pf-work-title">{zh ? "精选项目" : "Selected work"}</h2>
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
                    <a href={path}>{zh ? "项目手记" : "Read the case study"} <span aria-hidden="true">→</span></a>
                    {project.publicUrl && <a href={`${project.publicUrl}/#product-proof`} target="_blank" rel="noopener noreferrer">{zh ? "免登录试做一题" : "Try a question"} <span aria-hidden="true">↗</span></a>}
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
                  ? "有的同学自己建好了模型，有的只是想印个喜欢的小挂件。我参与了小程序的需求梳理和产品设计，也负责协调开发、测试下单流程。"
                  : "Some students design their own models. Others just want to print a keychain they like. I helped define what each group needed, worked on the mini program’s design, coordinated development and tested both ordering paths."}</p>
                <h4>{zh ? "上传自己的模型" : "Bring your own model"}</h4>
                <p>{zh
                  ? "从微信聊天中导入 STL 文件，旋转预览模型。调整尺寸、材料或填充率，预估费用和打印时间会跟着变。管理员审核并确认报价后，就能下单。"
                  : "Students import an STL file from WeChat and rotate the model to inspect it. Changing the size, material or infill updates the cost and time estimates. An operator reviews the file and confirms the price before checkout."}</p>
                <h4>{zh ? "从模型社区挑一件" : "Choose a community design"}</h4>
                <p>{zh
                  ? "社区里已审核的模型有固定单价，选好颜色就能下单。学生可以选择校内自提或配送，线下付款，之后在小程序里查看进度。"
                  : "Pre-approved designs have fixed prices. Students can pick a color, choose campus pickup or delivery, pay offline and track the order in WeChat."}</p>
                <p className="printing-lesson">{zh
                  ? "测试时我发现，「预估多少钱」和「现在能不能下单」是两个问题，界面要把它们分开讲清楚。"
                  : "One thing I learned from testing was how easily a price estimate can look like a final quote. Students need to know when they can place the order."}</p>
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
              <h3>{zh ? "小实验" : "Experiments"}</h3>
              <p>{zh ? "我喜欢试新东西，也会记下它在哪一步帮了忙，又在哪一步让我失望。" : "I keep notes on what surprised me, what worked and where I got stuck."}</p>
              <a className="pf-link" href={`${base}articles/my-ai-workflow/`}>{zh ? "我怎么试用 AI 工具" : "How I test new AI tools"} ↗</a>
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

        <section className="pf-opening pb-wrap" id="about" aria-labelledby="pf-about-title">
          <div className="pf-hello">
            <div><h2 id="pf-about-title">{zh ? "不只是在电脑前。" : "Away from the screen."}</h2></div>
            <figure><img src="/portrait-st-petersburg-crop.jpg" width="920" height="1260" alt={zh ? "夏诗淇在圣彼得堡冬宫" : "Ashley at the Hermitage in St. Petersburg"} loading="lazy" /><figcaption>{zh ? "圣彼得堡。" : "St. Petersburg."}</figcaption></figure>
          </div>
          <div className="pf-facts"><h2>{zh ? "有趣的小事" : "Fun Facts"}</h2><ol>{funFacts[locale].map(fact => <li key={fact}>{fact}</li>)}</ol></div>
          <div className="pf-photo-strip">
            <figure id="xinjiang"><img src="/portrait-xinjiang-stage.jpg" width="1255" height="760" alt={zh ? "夏诗淇在新疆的山间" : "Ashley in the mountains of Xinjiang"} loading="lazy" /><figcaption className="pf-photo-story">
              <h3>{zh ? "一场独自出发的新疆冒险。" : "A solo adventure in Xinjiang."}</h3>
              <p className="pf-photo-meta">{zh ? "新疆 · 2026 年 4 月" : "Xinjiang · April 2026"}</p>
              <p>{zh ? "第四次到新疆，终于租车好好逛了一趟。路线临时改，山慢慢爬。徒步后的一碗方便面，也能让我很满足。" : "On my fourth trip to Xinjiang, I rented a car and went exploring alone. I changed plans along the way and found that instant noodles taste better after a hike."}</p>
            </figcaption></figure>
            <figure id="volunteering"><img src="/teaching-workshop.jpg" width="1400" height="933" alt={zh ? "夏令营期间，在课桌旁一起准备活动" : "Preparing activities together at summer camp"} loading="lazy" /><figcaption className="pf-volunteer-story">
              <h3>{zh ? "当了一回支教老师。" : "A summer on the other side of the classroom."}</h3>
              <p className="pf-volunteer-meta">{zh ? "种太阳公益夏令营 · 2025" : "Zhong Taiyang Volunteer Summer Camp · 2025"}</p>
              <p>{zh ? "我设计、试讲并教授地理、烹饪和科学课程，也负责活动记录、每日团队复盘和结项报告。" : "I designed and taught geography, cooking, and science lessons. I also led camp records, daily team reflections, and the final report."}</p>
              <p>{zh ? "孩子们让我更有耐心，也更愿意把感谢说出口。" : "The children taught me patience and reminded me to say thank you out loud."}</p>
            </figcaption></figure>
          </div>
        </section>

        <section id="travel" className="pf-travel pb-wrap" aria-labelledby="travel-title">
          <NotebookAlbum locale={locale} entries={travelEntries[locale]} />
        </section>

        <section className="pb-notes pb-wrap" id="notebook" aria-labelledby="pb-notes-title">
          <div className="pb-section-head"><h2 id="pb-notes-title">{zh ? "随手记" : "Notes"}</h2></div>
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
            <summary>{zh ? "读书与旧文" : "Reading & earlier notes"}<span aria-hidden="true">＋</span></summary>
            <div className="pb-personal-content">
              <section id="reading">
                <h3>{zh ? "读过之后留下的" : "What stayed with me"}</h3>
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
            <h2>{zh ? "来聊聊吧。" : "Let’s talk."}</h2>
            <p>{zh ? "如果你有 AI 产品或商务实习机会，或是想找人一起试试新点子，欢迎用中文或英文给我写信。" : "I’d love to hear about AI product and business internships, or an idea you’d like to try together. You can write to me in English or Chinese."}</p>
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
