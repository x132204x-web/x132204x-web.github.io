"use client";

import { useState } from "react";
import type { FullLocale } from "./full-content";
import "./finalace-history.css";

// Dates identify archived screenshots, not release dates. June is from FinalACE
// 074e2f2, July and August from portfolio d28ad63 and eb9bde8. September and
// December are dated browser captures. See FinalACE f423a06 and c6460a6.
const stages = [
  {
    date: "2026-06-02", src: "/finalace-history/2026-06-02.png", width: 1394, height: 1024,
    zh: {
      title: "先上传资料",
      alt: "早期首页以 FinalACE 名称和「立即开始」按钮居中，下方展示文件预览",
      text: "最初，我把「立即开始」放在首页正中。学生知道可以上传 PDF 或 Word，但要先建课、上传资料，才能看到生成的题目和解析。",
    },
    en: {
      title: "Upload first",
      alt: "The original homepage centers the product name and a start button above a sample file.",
      text: "My first homepage told students which files they could upload. They had to create a course and add their notes before they could see a question and its explanation.",
    },
    extra: { href: "/finalace-quiz.png", zh: "查看早期答题页", en: "See the early quiz" },
  },
  {
    date: "2026-07-25", src: "/finalace-history/2026-07-25.png", width: 1440, height: 742,
    zh: {
      title: "把步骤放上首页",
      alt: "左右分栏的首页，右侧依次展示上传材料、AI 整理和开始刷题",
      text: "我把首页改成左右两栏。左边保留建课入口，右边用一份高数讲义串起上传、整理考点和刷题。学生在选文件前就能看懂接下来要做什么。",
    },
    en: {
      title: "Preview the steps",
      alt: "A two-column layout pairs course creation with three steps illustrated by a calculus handout.",
      text: "I moved course creation to the left and used a calculus handout on the right to show three steps. Students could see how a file became an outline and a quiz before choosing a file.",
    },
  },
  {
    date: "2026-08-17", src: "/finalace-study-path.png", width: 2480, height: 1494,
    zh: {
      title: "聚焦考试范围",
      alt: "首页列出课件、考试范围与真题，右侧保留三步预览",
      text: "我保留了右侧的三步预览，把「看看用法」从主按钮旁移走。左侧直接说明要准备哪些材料，包括课件、考试范围和真题。",
    },
    en: {
      title: "Focus on the exam",
      alt: "The homepage names lecture notes, the exam scope and past papers alongside the three steps.",
      text: "The preview already showed how to study, so I removed the extra “How it works” button. The introduction now listed what to bring for an exam, including lecture notes, the exam scope and past papers.",
    },
  },
  {
    date: "2026-09-07", src: "/finalace-history/2026-09-07.png", width: 2580, height: 1400,
    zh: {
      title: "让学生先试一道题",
      alt: "首页右侧可以在刷题、考点和掌握度间切换，示例中分部积分法的进度条最短",
      text: "我把静态步骤换成可以操作的例题。学生能在刷题、考点和掌握度之间切换。示例中的综合掌握度是 72%，分部积分法却只有 48%。分项对比让人知道下一步该练什么。",
    },
    en: {
      title: "Try a question",
      alt: "An interactive example with tabs for practice, topics and mastery. Integration by parts has the shortest bar.",
      text: "I replaced the static steps with a question students could answer. The sample mastery view showed 72% overall but only 48% for integration by parts, giving students a specific topic to revisit.",
    },
  },
  {
    date: "2026-12-21", src: "/finalace-history/2026-12-21.png", width: 2312, height: 1088,
    zh: {
      title: "指出哪一步算错了",
      alt: "免登录练习展示一道含绝对值的定积分题，四个选项中包含 5/6",
      text: "我把概念选择题换成了一道需要分段计算的定积分题。选 5/6 时，解析会指出漏算了右半段的 1/6。学生可以免登录重做，也可以登录后用自己的课件继续练习。",
    },
    en: {
      title: "Explain the mistake",
      alt: "A calculus problem with an absolute value and four answers, including five sixths.",
      text: "I replaced the definition question with a definite integral. Choose 5/6 and the explanation points to the missing 1/6 on the right. Students can retry without signing in or continue with their own notes.",
    },
    extra: { href: "/finalace-history/2026-12-21-feedback.png", zh: "查看选错后的解析", en: "See the feedback" },
  },
];

export function FinalaceHistory({ locale }: { locale: FullLocale }) {
  const [active, setActive] = useState(0);
  const zh = locale === "zh";
  const newTab = zh ? "（在新标签页打开）" : " (opens in a new tab)";
  const date = new Intl.DateTimeFormat(zh ? "zh-CN" : "en-US", { month: "short", day: "numeric", timeZone: "UTC" });

  return (
    <section className="ace-history" id="timeline" aria-labelledby="history-title">
      <p className="fd-eyebrow">{zh ? "界面迭代 · 2026 年截图存档" : "Design timeline · 2026 screenshot archive"}</p>
      <h2 id="history-title">{zh ? "从「立即开始」到先做一道题" : "From “Get started” to a question you can try"}</h2>
      <div className="ace-archive">
        <ol className="ace-rail" aria-label={zh ? "首页截图日期" : "Homepage captures"}>
          {stages.map((stage, i) => (
            <li key={stage.date}>
              <button type="button" aria-pressed={active === i} aria-controls="ace-preview" onClick={() => setActive(i)}>
                <img src={stage.src} width={stage.width} height={stage.height} alt="" loading="lazy" />
                <span><time dateTime={stage.date}>{date.format(new Date(stage.date))}</time>{stage[locale].title}</span>
              </button>
            </li>
          ))}
        </ol>
        <div id="ace-preview" aria-live="polite">
          {stages.map((stage, i) => (
            <figure key={stage.date} className={active === i ? "is-current" : undefined}>
              <figcaption>
                <time dateTime={stage.date}>{date.format(new Date(stage.date))}</time>
                <h3>{stage[locale].title}</h3>
                <p>{stage[locale].text}</p>
                <div>
                  <a href={stage.src} target="_blank" rel="noopener noreferrer">
                    {zh ? "查看大图" : "Full screenshot"} <span aria-hidden="true">↗</span><span className="fd-sr-only">{newTab}</span>
                  </a>
                  {stage.extra && <a href={stage.extra.href} target="_blank" rel="noopener noreferrer">
                    {stage.extra[locale]} <span aria-hidden="true">↗</span><span className="fd-sr-only">{newTab}</span>
                  </a>}
                </div>
              </figcaption>
              <a className="ace-shot" href={stage.src} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
                <img src={stage.src} width={stage.width} height={stage.height} alt={stage[locale].alt} loading="lazy" />
              </a>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
