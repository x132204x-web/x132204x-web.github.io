import { fullProjects, travelEntries, experiments } from "./full-content";
import { resumeData, type ResumeLocale } from "./resume-data";
import { FullHeader, FullFooter } from "./full-shell";
import { ProjectDemo } from "./project-demo";
import { NotebookAlbum, Snapshots } from "./full-interactions";
import "./full.css";
import "./portfolio.css";

function Experience({ locale }: { locale: ResumeLocale }) {
  const zh = locale === "zh";
  const { education, internships, activities, downloadName } = resumeData[locale];
  const groups = [
    { id: "education", title: zh ? "教育背景" : "Education", items: education },
    { id: "internship", title: zh ? "实习经历" : "Internship", items: internships },
    { id: "activities", title: zh ? "实践经历" : "Campus & volunteer experience", items: activities },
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
              const details = job ? item.highlights : item.notes;
              return (
                <li key={title}>
                  <span>{item.period}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{job ? item.role : item.degree}</p>
                    {details.map(note => <p key={note}>{note}</p>)}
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
  const base = `/${locale}/full/`;
  return (
    <main className="full-site full-home builder-home simpler-home" lang={zh ? "zh-CN" : "en"}>
      <FullHeader locale={locale} />
      <div id="main-content" tabIndex={-1}>
        <section className="pf-landing pb-wrap" aria-labelledby="pf-title">
          <div className="pf-intro">
            <h1 id="pf-title">
              {zh ? "夏诗淇" : "Ashley"} <em lang="en">{zh ? "Ashley Xia" : "Xia"}</em>
            </h1>
            <p className="pf-focus">{zh
              ? "我独立开发了 AI 备考工具和商家小程序。别人第一次试用时，我会特别留意他们在哪一步停下来。"
              : "I built an AI study tool and a catalog for small businesses. When someone tries my work for the first time, I pay attention to where they pause."}</p>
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
          <div className="pf-project-intro">
            <p>{zh ? "哪一步可以省，哪一步值得留下？" : "Which steps can I remove, and which ones matter?"}</p>
            <p>{zh
              ? "期末复习时，我想省下翻课件、找习题的时间，留住自己动笔解题的那几分钟。做商家画册时，我让系统批量导入商品资料，再逐项核对哪些信息可以分享给客户。"
              : "Studying for finals, I wanted to spend less time hunting for practice questions and keep the few minutes I needed to work out an answer myself. For a merchant catalog, I automated imports, then checked each field to decide what customers should see."}</p>
          </div>
          <div className="pf-project-grid">
            {projects.map(project => {
              const isStudy = project.slug === "finalace";
              const record = data.projects.find(item => item.slug === project.slug);
              const outcome = record?.highlights.find(item => typeof item !== "string");
              const path = `${base}projects/${project.slug}/`;
              return (
                <article className="pf-project" key={project.slug} id={`${project.slug}-demo`} data-project={project.slug}>
                  <div className="pf-project-image">
                    <h3>
                      <a href={path}>{project.name}
                        <span className="project-arrow" aria-hidden="true">↗</span>
                      </a>
                    </h3>
                    <p>{isStudy ? (zh ? "AI 备考工具 · 38 秒演示" : "AI study tool · 38s demo") : (zh ? "商家与客户的共享商品目录 · 16 秒演示" : "Merchant catalog · 16s demo")}</p>
                    <ProjectDemo slug={project.slug} locale={locale} compact />
                  </div>
                  <p className="project-role">{record?.role}</p>
                  <p>{project.summary}</p>
                  {outcome && (
                    <p className="pf-outcome">
                      <span>{isStudy
                        ? (zh ? "5 天完成首版，两轮内测" : "First version in 5 days, two beta rounds")
                        : (zh ? "尚未推广" : "No marketing to date")}</span>
                      <strong>{outcome.result}</strong>
                    </p>
                  )}
                  <div className="pf-links">
                    <a href={isStudy ? `${path}#timeline` : path}>
                      {isStudy ? (zh ? "迭代时间线" : "Design timeline") : (zh ? "项目详情" : "Case study")} <span aria-hidden="true">→</span>
                    </a>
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
                  ? "学生选好模型后，什么时候可以直接下单？关键在于价格能否提前确定。我参与设计了两条下单流程，协调开发，并在测试时核对报价和预计打印时长。"
                  : "When can a student order a print without waiting for a quote? It depends on whether we know the price upfront. I helped design both paths, coordinated development and tested the cost and print time estimates."}</p>
                <h4>{zh ? "自定义模型报价" : "Custom model quotes"}</h4>
                <p>{zh
                  ? "学生从微信导入 STL 文件后可旋转预览模型。系统根据尺寸、材料和填充率估算费用与打印时间，管理员核价后开放下单。"
                  : "Students upload an STL file in WeChat and preview the model. Size, material and infill determine the estimated cost and print time. An operator confirms the price before checkout."}</p>
                <h4>{zh ? "社区模型订购" : "Fixed-price orders"}</h4>
                <p>{zh
                  ? "已审核的社区模型采用固定单价。学生可选择颜色、校内自提或配送，线下付款后在小程序内跟踪订单。"
                  : "Students choose a pre-approved model, select a color and arrange campus pickup or delivery. They pay offline and track the order in WeChat."}</p>
                <p className="printing-status">{zh ? "已正式上线" : "Now live"}</p>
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
              <p>{zh ? "试用新的 AI 工具时，我会拿手头的开发任务来试。遇到偏差，我会把任务拆小，逐步检查是哪一步出了问题。" : "I try new AI tools on a task from a project I’m building. When the output misses the mark, I break the task down and check where it went wrong."}</p>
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
          <h2 id="pf-about-title">{zh ? "技能与语言" : "Skills & languages"}</h2>
          <dl className="pf-skills">
            {data.skills.map(skill => (
              <div key={skill.category}>
                <dt>{skill.category}</dt>
                <dd>{skill.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="interests" className="pf-interests pb-wrap" aria-labelledby="interests-title">
          <div className="pb-section-head"><h2 id="interests-title">{zh ? "其他" : "Other"}</h2></div>
          <div className="pf-photo-strip">
            <figure id="xinjiang"><img src="/portrait-xinjiang-stage.jpg" width="1255" height="760" alt={zh ? "夏诗淇在新疆的山间" : "Ashley in the mountains of Xinjiang"} loading="lazy" /><figcaption className="pf-photo-story">
              <h3>{zh ? "自驾旅行" : "Road trips"}</h3>
              <p className="pf-photo-meta">{zh ? "新疆 · 2026 年 4 月" : "Xinjiang · April 2026"}</p>
              <p>{zh ? "第四次去新疆，我一个人从乌鲁木齐出发，沿着天山开。远处的雪山像个路标。我沿途拍下山地、草原和湖泊，傍晚还看见了回家的牛羊。" : "On my fourth trip to Xinjiang, I drove solo from Urumqi along the Tian Shan. The snowy peaks in the distance were my landmarks. I stopped to photograph the mountains, grasslands and lakes and watched cattle and sheep head home at dusk."}</p>
            </figcaption></figure>
            <figure id="volunteering"><img src="/teaching-workshop.jpg" width="1400" height="933" alt={zh ? "夏令营期间，在课桌旁一起准备活动" : "Preparing activities together at summer camp"} loading="lazy" /><figcaption className="pf-volunteer-story">
              <h3>{zh ? "志愿教学" : "Volunteer teaching"}</h3>
              <p className="pf-volunteer-meta">{zh ? "种太阳公益夏令营 · 2025" : "Zhong Taiyang Volunteer Summer Camp · 2025"}</p>
              <p>{zh ? "我为乡村学生设计并讲授地理、美育和科学课程。课前聊起家乡时，有的孩子会扬起眉毛，有的会停一会儿。我慢慢学会了等一等，让他们把想法说完。" : "I designed and taught geography, art and science lessons for rural students. Before class, we talked about home. Some children lit up, others paused. I learned to wait and give them time to finish a thought."}</p>
            </figcaption></figure>
          </div>
          <div id="travel" className="pf-travel">
            <h3>{zh ? "旅行摄影" : "Travel photography"}</h3>
            <NotebookAlbum locale={locale} entries={travelEntries[locale]} />
          </div>
        </section>

        <section className="pf-contact pb-wrap" id="contact">
          <div>
            <h2>{zh ? "联系方式" : "Contact"}</h2>
            <p>{zh ? "欢迎就 AI 与商业领域的工作机会或项目合作与我联系。可使用中文或英文沟通。" : "I welcome inquiries about opportunities and collaborations in AI and business. I work in English and Mandarin."}</p>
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
