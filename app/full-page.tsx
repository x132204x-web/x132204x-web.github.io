import { fullArticles, fullProjects, travelEntries, readingEntries, experiments } from "./full-content";
import { resumeData, type ResumeLocale } from "./resume-data";
import { FullHeader, FullFooter } from "./full-shell";
import { CloudCatalogDemo } from "./cloud-catalog-demo";
import { NotebookAlbum, ReadingAnnotations } from "./full-interactions";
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
  const { education, experiences } = resumeData[locale];
  const [exchange, university] = education;
  const timeline = [
    exchange,
    ...experiences.filter(item => item.id !== "campus-3d-printing"),
    university,
  ];

  return (
    <section id="experience" className="pf-timeline pb-wrap" aria-labelledby="experience-title">
      <div>
        <h2 id="experience-title">{zh ? "学习与经历" : "Experience & education"}</h2>
        <a className="pf-link" href={`/${locale}/`}>{zh ? "查看简历" : "View résumé"} ↗</a>
      </div>
      <ol>
        {timeline.map(item => {
          const job = "organization" in item;
          const title = job ? item.organization : item.school;
          return (
            <li key={title} id={job && item.id === "zhijian-internship" ? "internship" : undefined}>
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
  );
}

export default function FullPage({ locale }: { locale: ResumeLocale }) {
  const zh = locale === "zh";
  const data = resumeData[locale];
  const projects = fullProjects[locale];
  const printing = data.experiences.find(item => item.id === "campus-3d-printing");
  const articles = fullArticles[locale];
  const base = `/${locale}/full/`;
  return (
    <main className="full-site full-home builder-home simpler-home" lang={zh ? "zh-CN" : "en"}>
      <FullHeader locale={locale} />
      <div id="main-content" tabIndex={-1}>
        <section className="pf-landing pb-wrap" aria-labelledby="pf-title">
          <div className="pf-intro">
            <p className="pf-kicker">{zh ? "AI 产品设计与开发" : "AI product builder"}</p>
            <h1 id="pf-title">{zh ? <>你好，<span>我是夏诗淇。</span></> : "Hi, I’m Ashley."}</h1>
            <p>{zh
              ? "我喜欢用 AI 解决自己遇到的小麻烦。我在中国农业大学读地理信息科学，曾到加州大学圣迭戈分校交换一学期，学习国际商务。"
              : "I build AI products around problems I run into. I study Geographic Information Science at China Agricultural University and spent a semester studying International Business at UC San Diego."}</p>
            <p>{zh
              ? "我在寻找 AI 产品或商务方向的实习机会，也想和你聊聊正在做的项目。"
              : "I’m looking for AI product and business internships, and I’d love to meet people building interesting things."}</p>
            <nav className="pf-links" aria-label={zh ? "从这里开始" : "Start here"}>
              <a href="#projects">{zh ? "看看我的项目" : "Explore my work"} ↓</a>
              <a href={`/${locale}/`}>{zh ? "简历" : "Résumé"} ↗</a>
              <a href={data.contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            </nav>
          </div>
          <figure className="pf-main-photo">
            <img src="/ashley-main-clean.jpg" srcSet="/ashley-main-clean-small.jpg 640w, /ashley-main-clean.jpg 1151w" sizes="(max-width: 700px) 128px, 360px" width="1151" height="1440" alt={zh ? "夏诗淇戴着绿色帽子，在街上拿着一块面包" : "Ashley in a green cap, holding a snack on a city street"} fetchPriority="high" />
          </figure>
        </section>

        <section className="pf-work pb-wrap" id="projects" aria-labelledby="pf-work-title">
          <span id="lab" className="pb-anchor" /><span id="exploration" className="pb-anchor" /><span id="collaboration" className="pb-anchor" /><span id="process" className="pb-anchor" />
          <div className="pb-section-head"><h2 id="pf-work-title">{zh ? "精选项目" : "Selected work"}</h2></div>
          <div className="pf-project-grid">
            {projects.map(project => {
              const isStudy = project.slug === "finalace";
              const path = `${base}projects/${project.slug}/`;
              return (
                <article className="pf-project" key={project.slug}>
                  {isStudy ? (
                    <a className="pf-project-image" href={path} aria-label={zh ? "查看 FinalACE 项目" : "Read about FinalACE"}>
                      <img src="/finalace-home.png" alt={zh ? "FinalACE 早期版本首页" : "An early version of the FinalACE homepage"} width="1353" height="1070" loading="lazy" />
                    </a>
                  ) : (
                    <div className="pf-project-image"><CloudCatalogDemo locale={locale} compact /></div>
                  )}
                  <p className="pf-kicker">{isStudy ? (zh ? "独立设计与开发" : "Independent build") : (zh ? "团队项目 · 微信小程序" : "Team project · WeChat")}</p>
                  <h3><a href={path}>{project.name}{!isStudy && (zh ? " · Cloud Catalog" : " · 云品册")}</a></h3>
                  <p>{project.summary}</p>
                  <p>{project.learning}</p>
                  <div className="pf-links">
                    {project.publicUrl && <a href={`${project.publicUrl}/#product-proof`} target="_blank" rel="noopener noreferrer">{zh ? "免登录试做一题" : "Try a practice question"} ↗</a>}
                    <a href={path}>{zh ? "项目手记" : "Read the case study"} →</a>
                  </div>
                </article>
              );
            })}
          </div>
          {printing && <article className="pf-printing">
            <h3>{printing.organization}</h3>
            <div>
              <p>{zh
                ? "从上传文件到打印出实物，中间要经过哪些步骤？我参与小程序的产品设计，协调开发和测试，梳理文件处理和连接打印机的流程。"
                : "How does a student get a model from a laptop to a campus printer? I help design the mini program, coordinate development, and test the steps from upload to printing."}</p>
              <p>{zh ? "我学到，测试不能停在「上传成功」这一步，还得看打印机能不能接到任务。" : "The key distinction for me was between a file reaching the server and a job reaching the printer."}</p>
            </div>
          </article>}
          <div className="pf-experiments">
            <h3>{zh ? "小实验" : "Experiments"}</h3>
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

        <section className="pb-notes pb-wrap" id="notebook" aria-labelledby="pb-notes-title">
          <div className="pb-section-head"><h2 id="pb-notes-title">{zh ? "随手记" : "Notes"}</h2></div>
          <div id="writing">{articles.slice(0, 3).map(article => <a className="pf-note-row" href={`${base}articles/${article.slug}/`} key={article.slug}><h3>{article.title}</h3><span aria-hidden="true">↗</span></a>)}
            <details className="pb-personal pf-more-notes"><summary>{zh ? "更多文字" : "More writing"}<span aria-hidden="true">＋</span></summary>{articles.slice(3).map(article => <a className="pf-note-row" href={`${base}articles/${article.slug}/`} key={article.slug}><h3>{article.title}</h3><span aria-hidden="true">↗</span></a>)}</details>
          </div>
          <details className="pb-personal pf-personal-notes"><summary>{zh ? "旅行和书页" : "Places & pages"}<span aria-hidden="true">＋</span></summary><div className="pb-personal-content"><section id="travel"><h3>{zh ? "在路上" : "On the road"}</h3><NotebookAlbum locale={locale} entries={travelEntries[locale]} /></section><section id="reading"><h3>{zh ? "读过之后留下的" : "What stayed with me"}</h3><ReadingAnnotations locale={locale} entries={readingEntries[locale]} /></section><a id="updates" className="fn-text-link" href="/updates/">{zh ? "更早的记录" : "Earlier notes (Chinese)"} ↗</a></div></details>
        </section>

        <section className="pf-contact pb-wrap" id="contact">
          <div>
            <h2>{zh ? "聊聊你在做的事吧。" : "What are you working on?"}</h2>
            <p>{zh ? "如果你有 AI 产品或商务实习机会，或是想找人一起试试新点子，欢迎给我写信。" : "I’d love to hear about AI product and business internships, or an idea you’d like to try together."}</p>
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
