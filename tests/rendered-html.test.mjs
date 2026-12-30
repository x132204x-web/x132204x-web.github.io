import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { legacyDestination, projectLanguageDestination, resumeSource } from "../app/full-route-utils.ts";
import { projectSlugs, articleSlugs, routes } from "../scripts/static-routes.mjs";

const workerPromise = import(new URL("../dist/server/index.js", import.meta.url));

async function render(pathname) {
  const { default: worker } = await workerPromise;
  return worker.fetch(new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
}

function visibleHtml(html) {
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

async function output(route) {
  return visibleHtml(await readFile(new URL(`../out${route}/index.html`, import.meta.url), "utf8"));
}

function hasLink(html, destination, message = destination) {
  assert.ok(html.includes(`href="${destination}"`), `Missing link: ${message}`);
}

test("default entrance leads to the portfolio and former profile retains the resume", async () => {
  for (const path of ["/", "/profile"]) {
    const response = await render(path);
    assert.ok([301, 302, 303, 307, 308].includes(response.status), `${path} must redirect`);
    assert.equal(new URL(response.headers.get("location"), "http://localhost").pathname.replace(/\/$/, ""), path === "/" ? "/en/full" : "/zh");
    const html = await output(path === "/" ? "" : path);
    assert.match(html, /http-equiv="refresh"/);
    hasLink(html, path === "/" ? "/en/full/" : "/zh/");
  }
});

test("root and localized sharing previews point to published cards", async () => {
  for (const route of ["", "/en", "/zh", "/en/full", "/zh/full"]) {
    const lang = route.startsWith("/zh") ? "zh" : "en";
    const html = await output(route);
    if (!route) assert.match(html, /<html lang="en">/);
    const image = `/ashley-${lang}.jpg`;
    assert.ok(html.includes(`property="og:image" content="https://x132204x-web.github.io${image}"`), route);
    assert.ok((await readFile(new URL(`../out${image}`, import.meta.url))).length > 0);
  }
});

test("FinalACE uses its product cover in both languages and link previews", async () => {
  for (const locale of ["zh", "en"]) {
    const project = await output(`/${locale}/full/projects/finalace`);
    assert.ok(project.includes('property="og:image" content="https://x132204x-web.github.io/finalace-home.png"'));
    assert.doesNotMatch(project, /<img [^>]*src="\/finalace-home\.png"/);
    hasLink(project, "https://finalace.online/#product-proof");
  }
});

test("both resumes retain their facts, matching PDFs and language-specific full-site links", async () => {
  for (const [locale, otherLocale, school] of [["zh", "en", "中国农业大学"], ["en", "zh", "China Agricultural University"]]) {
    const response = await render(`/${locale}`);
    assert.equal(response.status, 200);
    const html = visibleHtml(await response.text());
    assert.ok(html.includes(school));
    assert.match(html, /FinalACE/);
    assert.match(html, /3\.56/);
    assert.match(html, /6\.5/);
    assert.match(html, /2024.*2028/);
    hasLink(html, "mailto:Ashleyx17@proton.me");
    assert.match(html, locale === "en" ? /Zhijian Qineng Technology/ : /智健启能科技有限公司/);
    assert.match(html, /UC San Diego/);
    assert.match(html, locale === "en" ? /Exchange student/ : /交换生/);
    hasLink(html, "https://www.linkedin.com/in/ashley-xia17/");
    hasLink(html, `/${otherLocale}/`);
    hasLink(html, `/${locale}/full/`);
    hasLink(html, `/resume-xia-shiqi-${locale}.pdf`);
    for (const slug of projectSlugs) hasLink(html, `/${locale}/full/projects/${slug}/?from=${locale}`);
    assert.doesNotMatch(html, /Narziss|PathFinder|Case study · Chinese|Full site · 中文/);
  }
});

test("résumés distinguish education, employment, projects and campus activities", async () => {
  for (const locale of ["zh", "en"]) {
    const html = await output(`/${locale}`);
    const sections = Array.from(html.matchAll(/<section class="resume-section" id="([^"]+)"[\s\S]*?<\/section>/g));
    assert.deepEqual(sections.map(match => match[1]), ["education", "experience", "activities", "work", "skills"]);
    const [education, internship, activities, work, skills] = sections.map(match => match[0]);
    const school = locale === "zh" ? "中国农业大学" : "China Agricultural University";
    assert.ok(education.indexOf(school) >= 0 && education.indexOf(school) < education.indexOf("UC San Diego"));
    assert.equal(internship.match(/<article /g).length, 1);
    assert.match(internship, /Zhijian Qineng|智健启能/);
    assert.equal(internship.match(/<li>/g).length, 3);
    assert.match(internship, /食探.*启能教链/);
    assert.match(internship, /飞书|Feishu/);
    assert.doesNotMatch(internship, /Express|10 人以内/);
    assert.match(skills, /智能体应用探索|AI agent exploration/);
    assert.doesNotMatch(skills, /PRD/);
    assert.match(activities, locale === "zh" ? /2025.09 — 至今.*2025.04 — 2025.08/ : /Sep 2025 — Present.*Apr 2025 — Aug 2025/);
    assert.match(work, /FinalACE/);
    assert.doesNotMatch(work, /撰写 PRD|Wrote the product requirements/);
    assert.match(work, locale === "zh" ? /云品册.*独立设计与开发/ : /Cloud Catalog.*Independent design and development/);
    assert.match(work, /Cloud Catalog|云品册/);
    hasLink(work, `/${locale}/full/#campus-3d-printing`);
    assert.match(activities, /Student Assistant|学生助管/);
    assert.match(activities, /Lead Course Instructor|课程导师/);
    assert.doesNotMatch(html, /求职意向|Seeking internships|校园与社会实践/);
    assert.match(activities, locale === "zh" ? />实践经历</ : /Campus &amp; volunteering/);
    assert.match(work, locale === "zh" ? /FinalACE.*校园 3D 打印平台.*云品册/ : /FinalACE.*Campus 3D Printing Platform.*Cloud Catalog/);
    assert.match(work, locale === "zh"
      ? /<strong>50–100 人参与，约 5 人付费<\/strong>.*<strong>约 8 名用户<\/strong>/
      : /<strong>50–100 testers and about 5 paying users<\/strong>.*<strong>about 8 users<\/strong>/);
    assert.doesNotMatch(skills, /TypeScript|Next\.js|Basic Python|Python（基础）/);
    const homepage = await output(`/${locale}/full`);
    for (const id of ["education", "internship", "activities"]) {
      assert.ok(homepage.includes(`id="${id}"`));
    }
    hasLink(homepage, `/resume-xia-shiqi-${locale}.pdf`);
  }
});

test("both schools list the selected coursework on the résumé and portfolio", async () => {
  for (const route of ["", "/zh", "/zh/full", "/en", "/en/full"]) {
    const html = await output(route);
    assert.doesNotMatch(html, /international business|国际商务/i, route);
    if (!route) continue;
    const education = html.match(/<section [^>]*id="education"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(education, route);
    assert.match(education, /GPA 3\.56 \/ 4\.0.*UC San Diego/);
    const [undergrad, exchange] = education.split("UC San Diego");
    const zh = route.startsWith("/zh");
    assert.match(undergrad, zh
      ? /管理学基础.*概率论与数理统计.*Python 程序设计.*地理信息系统原理/
      : /Management.*Probability and Statistics.*Python Programming.*GIS Fundamentals/);
    assert.match(exchange, zh
      ? /交换生.*全球化.*GIS II 空间分析.*心智与大脑（Minds and Brains）/
      : /Exchange student.*Globalization.*GIS II: Spatial Analysis.*Minds and Brains/);
  }
});

test("the original Chinese PDF link serves the current résumé", async () => {
  const [legacy, current] = await Promise.all(["resume-xia-shiqi.pdf", "resume-xia-shiqi-zh.pdf"].map(
    file => readFile(new URL(`../out/${file}`, import.meta.url))
  ));
  assert.ok(legacy.equals(current));
});

test("both portfolios show projects and interests without writing or reading links", async () => {
  for (const locale of ["zh", "en"]) {
    const response = await render(`/${locale}/full`);
    assert.equal(response.status, 200);
    const html = visibleHtml(await response.text());
    for (const section of ["top", "main-content", "about", "projects", "collaboration", "interests", "travel", "contact"]) {
      assert.ok(html.includes(`id="${section}"`), `Missing ${locale} section ${section}`);
    }
    hasLink(html, `/${locale}/`);
    hasLink(html, `/${locale === "zh" ? "en" : "zh"}/full/`);
    for (const slug of projectSlugs) hasLink(html, `/${locale}/full/projects/${slug}/`);
    assert.doesNotMatch(html, /id="(?:notebook|writing|reading|updates)"|#notebook|\/articles\/|\/updates\/|文章选读|Selected writing|阅读与往期文章|Reading and earlier articles/);
  }
});

test("only the case study links to the FinalACE player, both résumés retain the product link", async () => {
  for (const locale of ["zh", "en"]) {
    const home = await output(`/${locale}/full`);
    const resume = await output(`/${locale}`);
    const detail = await output(`/${locale}/full/projects/finalace`);
    hasLink(detail, `/${locale}/full/#finalace-demo`);
    hasLink(resume, "https://finalace.online");
    assert.doesNotMatch(resume, /#finalace-demo|38 秒演示|38s demo/);
    assert.doesNotMatch(detail, /<video|fd-project-layout|fd-prose-section|fd-learning|fd-workflow/);
    assert.equal(detail.match(/<h2\b/g)?.length, 2);
    for (const [slug, file] of [["finalace", "finalace-demo"], ["cloud-catalog", "cloud-catalog"]]) {
      const card = home.split(`id="${slug}-demo"`)[1].split("</article>")[0];
      assert.match(card, /<button[^>]*class="project-play"/);
      const video = card.match(/<video\b[^>]*>/)?.[0];
      assert.ok(video?.includes(`src="/${file}.mp4"`));
      assert.ok(video.includes(`poster="/${file}.jpg"`));
      assert.match(video, /\bcontrols\b/i);
      assert.match(video, /\bplaysinline\b/i);
      assert.match(video, /preload="none"/);
      assert.doesNotMatch(video, /\bautoplay\b/i);
    }
  }
});

test("Cloud Catalog plays on demand in both work sections and case studies", async () => {
  for (const locale of ["zh", "en"]) {
    for (const route of [`/${locale}/full`, `/${locale}/full/projects/cloud-catalog`]) {
      const html = await output(route);
      const video = html.match(/<video\b[^>]*src="\/cloud-catalog\.mp4"[^>]*>/)?.[0];
      assert.ok(video, route);
      assert.match(video, /src="\/cloud-catalog\.mp4"/);
      assert.match(video, /poster="\/cloud-catalog\.jpg"/);
      assert.match(video, /\bcontrols\b/i);
      assert.match(video, /\bplaysinline\b/i);
      assert.match(video, /preload="none"/);
      assert.doesNotMatch(video, /\bautoplay\b/i);
      assert.match(html, locale === "zh" ? /保温杯/ : /tumbler/);
    }
  }
});

test("all localized details render their content, collection return and language counterpart", async () => {
  for (const locale of ["zh", "en"]) {
    const other = locale === "zh" ? "en" : "zh";
    for (const slug of projectSlugs) {
      const route = `/${locale}/full/projects/${slug}`;
      const response = await render(route);
      assert.equal(response.status, 200, route);
      const html = visibleHtml(await response.text());
      assert.match(html, /<h1[^>]*>[^<]+<\/h1>/);
      assert.ok(html.includes('id="main-content"'));
      assert.ok(html.includes(`lang="${locale === "zh" ? "zh-CN" : "en"}"`));
      hasLink(html, `/${locale}/full/#projects`);
      hasLink(html, `/${other}/full/projects/${slug}/`);
      hasLink(html, `https://x132204x-web.github.io${route}/`, "localized canonical URL");
      assert.doesNotMatch(html, /href="\/more\/?|#notebook|\/articles\//);
    }
  }
});

test("exported localized documents identify their language at the HTML root", async () => {
  for (const locale of ["zh", "en"]) {
    for (const suffix of ["", "/full", ...projectSlugs.map(slug => `/full/projects/${slug}`), ...articleSlugs.map(slug => `/full/articles/${slug}`)]) {
      const html = await output(`/${locale}${suffix}`);
      assert.match(html, new RegExp(`<html\\b[^>]*lang="${locale === "zh" ? "zh-CN" : "en"}"`));
    }
  }
});

test("legacy project and more entrances expose a fallback without a competing fixed redirect", async () => {
  for (const slug of projectSlugs) {
    const response = await render(`/projects/${slug}`);
    assert.equal(response.status, 200);
    const html = visibleHtml(await response.text());
    hasLink(html, `/zh/full/projects/${slug}/`);
    assert.doesNotMatch(html, /http-equiv="refresh"/);
  }
  const more = await output("/more");
  hasLink(more, "/zh/full/");
  assert.doesNotMatch(more, /http-equiv="refresh"/);
});

test("old writing and update links lead to the portfolio without serving articles", async () => {
  for (const route of routes.filter(path => path.includes("/articles/") || path.startsWith("/updates"))) {
    const destination = route.startsWith("/en/") ? "/en/full/" : "/zh/full/";
    const response = await render(route);
    assert.ok([301, 302, 303, 307, 308].includes(response.status), route);
    assert.equal(new URL(response.headers.get("location"), "http://localhost").pathname, destination);
    const page = await output(route);
    hasLink(page, destination);
    assert.match(page, /http-equiv="refresh"/);
    assert.doesNotMatch(page, /<article\b/);
  }
});

test("legacy project redirects and language changes preserve the original resume source", () => {
  assert.equal(legacyDestination("project", "finalace", "?from=en", ""), "/en/full/projects/finalace/?from=en");
  assert.equal(legacyDestination("project", "finalace", "?from=zh", "#main-content"), "/zh/full/projects/finalace/?from=zh#main-content");
  assert.equal(legacyDestination("project", "cloud-catalog", "", ""), "/zh/full/projects/cloud-catalog/");
  assert.equal(legacyDestination("project", "finalace", "?from=other&utm_source=old", "#//external"), "/zh/full/projects/finalace/?utm_source=old");
  assert.equal(projectLanguageDestination("en", "finalace", "?from=en", "#main-content"), "/zh/full/projects/finalace/?from=en#main-content");
  assert.equal(projectLanguageDestination("zh", "finalace", "?from=en", ""), "/en/full/projects/finalace/?from=en");
  assert.equal(projectLanguageDestination("zh", "cloud-catalog", "", ""), "/en/full/projects/cloud-catalog/");
  assert.equal(resumeSource("?from=en"), "en");
  assert.equal(resumeSource("?from=other"), null);
});

test("legacy travel bookmarks are preserved and retired sections return home", () => {
  for (const hash of ["#travel", "#travel-notes"]) {
    assert.equal(legacyDestination("more", "", "", hash), "/zh/full/#travel");
  }
  for (const hash of ["", "#writing", "#reading", "#reading-notes", "#unknown"]) {
    assert.equal(legacyDestination("more", "", "", hash), "/zh/full/");
  }
});

test("unknown localized and legacy details return missing-page responses", async () => {
  for (const route of ["/projects/missing", "/articles/missing", "/zh/full/projects/missing", "/en/full/projects/missing", "/zh/full/articles/missing", "/en/full/articles/missing"]) {
    assert.equal((await render(route)).status, 404, route);
  }
});

test("portfolio prioritizes résumé access, relevant experience and skills before personal interests", async () => {
  for (const locale of ["zh", "en"]) {
    const html = await output(`/${locale}/full`);
    assert.ok(html.indexOf('id="pf-title"') < html.indexOf('id="projects"') && html.indexOf('id="projects"') < html.indexOf('id="about"'));
    const work = html.slice(html.indexOf('id="projects"'), html.indexOf('id="contact"'));
    assert.match(work, /id="lab"/);
    assert.match(work, /id="experience"/);
    assert.match(work, /Mac Notch/);
    assert.match(work, locale === "en" ? /Campus 3D Printing Platform/ : /校园 3D 打印平台/);
    hasLink(work, "https://finalace.online/#product-proof");
    assert.doesNotMatch(html, /pf-more-notes|更多文字|More writing/);
    assert.match(work, /id="campus-3d-printing"/);
    assert.match(work, /STL/);
    hasLink(work, "/printing-home.png");
    hasLink(work, "/printing-community.png");
    assert.doesNotMatch(html, /pf-personal-notes|pf-note-row|earlier-notes/);
    const skills = work.match(/<dl class="pf-skills">[\s\S]*?<\/dl>/)[0];
    assert.match(skills, /Python/);
    assert.doesNotMatch(skills, /TypeScript|Next\.js|Basic Python|Python（基础）/);
    assert.match(skills, /ArcGIS Pro/);
    assert.match(skills, /IELTS|雅思/);
    assert.ok(work.indexOf('class="pf-skills"') < work.indexOf('id="xinjiang"'));
    assert.match(work, /pf-experiment/);
    assert.match(work, /id="internship"/);
    assert.match(work, locale === "en" ? /Zhijian Qineng Technology/ : /智健启能科技有限公司/);
    assert.match(work, locale === "en" ? /Technology Intern · AI Health/ : /技术实习生 · AI 健康方向/);
    assert.match(work, /finalace-demo\.mp4/);
    hasLink(html, `/${locale}/full/#interests`);
    const interests = html.match(/<section id="interests"[\s\S]*?<\/section>/)?.[0] ?? "";
    assert.equal(interests.match(/<h2\b/g)?.length, 1);
    const label = locale === "zh" ? "其他" : "Other";
    assert.ok(interests.includes(`<h2 id="interests-title">${label}</h2>`));
    assert.ok(html.includes(`href="/${locale}/full/#interests">${label}</a>`));
    for (const id of ["xinjiang", "volunteering", "travel"]) assert.ok(interests.includes(`id="${id}"`));
    assert.match(interests, /class="travel-postcards"/);
    for (const photo of ["boat", "skydive", "dinner", "river-bend", "ice", "sandstone"]) {
      assert.ok(html.includes(`/travel-${photo}.webp`));
    }
    assert.match(html, /ashley-main-clean\.jpg/);
    assert.match(html, /portrait-xinjiang-stage\.jpg/);
    assert.match(html, /teaching-workshop\.jpg/);
    assert.match(html, /id="volunteering"/);
    assert.match(html, /id="xinjiang"/);
    assert.match(html, /Urumqi|乌鲁木齐/);
    const landing = html.slice(html.indexOf('class="pf-landing '), html.indexOf('id="projects"'));
    hasLink(landing, "#projects");
    hasLink(landing, `/${locale}/`);
    hasLink(landing, "https://www.linkedin.com/in/ashley-xia17/");
    assert.doesNotMatch(landing, /Seeking internships|求职意向/);
    assert.doesNotMatch(landing, /FinalACE|智健启能|Zhijian/);
    assert.equal(landing.match(/class="pf-bio"/g).length, 1);
    assert.match(work, locale === "en" ? /FinalACE uses AI[^<]*generates practice questions and step-by-step explanations/ : /FinalACE 利用 AI[^<]*提炼考点[^<]*生成练习题和分步解析/);
    assert.match(work, locale === "en" ? /class="printing-status">Now live/ : /class="printing-status">已正式上线/);
    assert.doesNotMatch(work, /printing-lesson/);
    assert.match(landing, /2028/);
    assert.match(landing, /Geographic Information Science|地理信息科学/);
    assert.match(landing, /UC San Diego|加州大学圣迭戈分校/);
    assert.match(landing, new RegExp(`class="work-link" href="/${locale}/"`));
    assert.match(landing, /class="photo-stack"/);
    assert.match(landing, locale === "en" ? /Show next snapshot/ : /翻到下一张照片/);
    assert.match(html, /aria-controls="portfolio-nav"/);
    assert.match(html, /id="portfolio-nav"/);
    assert.doesNotMatch(landing, /pf-landing-projects|A university student trying out ideas|大学生。用 AI/);
    assert.doesNotMatch(landing, /Build first\.|Polish later\.|先做出来。|再慢慢打磨。/);
    assert.doesNotMatch(html, /Usually making or trying something|Proof I went|确实去过|大学生。爱动手/);
    assert.doesNotMatch(html, /Fun Facts|有趣的小事|Hi, I’m Ashley|你好，我是/);
    assert.match(html, /I designed and taught geography, art and science lessons for rural students|我为乡村学生设计并讲授地理、美育和科学课程/);
    assert.match(landing.replace(/<[^>]+>/g, ""), locale === "en" ? /Ashley Xia/ : /夏诗淇 Ashley Xia/);
    const resume = await output(`/${locale}`);
    for (const page of [html, resume]) {
      const camp = page.match(/<section [^>]*id="activities"[^>]*>([\s\S]*?)<\/section>/)?.[1];
      assert.match(camp, locale === "en" ? /Lead Course Instructor · Documentation Lead/ : /课程导师 · 队记总负责人/);
      assert.match(camp, locale === "en" ? /rural students.*submissions and deadlines.*daily team reviews/ : /乡村学生.*提交进度.*每日团队复盘/);
      assert.doesNotMatch(page, /商务运营实习|产品经理实习|business operations internships/i);
    }
    if (locale === "en") {
      hasLink(html, "mailto:Ashleyx17@proton.me");
      assert.match(work, /Exploration/);
      const navigation = html.match(/<nav class="fn-header-links"[\s\S]*?<\/nav>/)[0];
      assert.doesNotMatch(navigation, /#lab/);
      assert.doesNotMatch(html, /pb-story|Room to experiment|passionate|visionary|results-driven/i);
    }
  }
});

test("both portfolios connect product decisions to the reported beta and catalog results", async () => {
  for (const locale of ["zh", "en"]) {
    const base = `/${locale}/full`;
    const home = await output(base);
    const resume = await output(`/${locale}`);
    const zh = locale === "zh";
    assert.match(home, zh ? /哪一步可以省/ : /Which steps can I remove/);
    for (const slug of projectSlugs) {
      const article = home.split(`data-project="${slug}"`)[1].split("</article>")[0];
      const outcome = article.match(/class="pf-outcome"[^>]*>.*?<strong>(.*?)<\/strong>/)?.[1];
      assert.ok(outcome && resume.includes(`<strong>${outcome}</strong>`));
      const detail = await output(`${base}/projects/${slug}`);
      if (slug === "finalace") {
        assert.match(outcome, /50–100/);
        assert.match(detail, zh ? /下一轮想验证什么/ : /What I’d test next/);
      } else {
        assert.match(outcome, /8/);
        assert.match(detail, zh ? /谁能看/ : /who could see/);
      }
    }
  }
});

test("FinalACE links the five dated homepages and compares course creation in both languages", async () => {
  for (const locale of ["zh", "en"]) {
    const path = `/${locale}/full/projects/finalace/`;
    hasLink(await output(`/${locale}/full`), `${path}#timeline`);
    const html = await output(path.slice(0, -1));
    const timeline = html.match(/<section[^>]+id="timeline"[\s\S]*?<\/section>/)?.[0];
    assert.ok(timeline && html.indexOf(timeline) < html.indexOf('class="fd-materials"'));
    const preview = timeline.split('id="ace-preview"')[1];
    assert.deepEqual([...preview.matchAll(/<time datetime="([^"]+)"/gi)].map(m => m[1]),
      ["2026-06-02", "2026-07-25", "2026-08-17", "2026-09-07", "2026-12-21"]);
    assert.equal(timeline.match(/aria-pressed="true"/g)?.length, 1);
    assert.equal(timeline.match(/aria-controls="ace-preview"/g)?.length, 5);
    for (const source of ["2026-06-02", "2026-07-25", "2026-09-07", "2026-12-21", "2026-12-21-feedback"]) {
      hasLink(preview, `/finalace-history/${source}.png`);
    }
    hasLink(preview, "/finalace-study-path.png");
    hasLink(preview, "/finalace-quiz.png");
    hasLink(html, "/finalace-upload.png");
    hasLink(html, "/finalace-history/2026-12-21-course.png");
    assert.match(preview, locale === "zh" ? /漏算了右半段/ : /missing 1\/6/);
    assert.doesNotMatch(await output(`/${locale}/full/projects/cloud-catalog`), /id="timeline"/);
  }
});
