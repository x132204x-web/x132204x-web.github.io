"use client";

import { useRef, useState } from "react";
import type { FullLocale } from "./full-content";

const demos = {
  finalace: {
    file: "finalace-demo",
    duration: "0:38",
    zh: {
      label: "FinalACE 产品演示",
      format: "中英字幕 · 无声",
      description: "上传高数讲义，查看考点，选择「定积分」一章刷题。跟着解析补上漏算的一段，再练一道有两个变号点的新题。",
    },
    en: {
      label: "FinalACE demo",
      format: "Chinese and English · Silent",
      description: "A student uploads calculus notes, reviews the outline and practices definite integrals. The feedback reveals a missed interval. A second problem tests the same skill with two sign changes.",
    },
  },
  "cloud-catalog": {
    file: "cloud-catalog",
    duration: "0:16",
    zh: {
      label: "云品册产品演示",
      format: "无声",
      description: "业务员在微信里搜索保温杯，核对价格和规格，再把只读画册发给客户。供应商信息和内部备注只有团队成员能看到。",
    },
    en: {
      label: "Cloud Catalog demo",
      format: "Chinese · Silent",
      description: "A sales rep searches for a tumbler in WeChat, checks its price and specifications, then shares a read-only catalog with the customer. Only the team can see supplier details and internal notes.",
    },
  },
};

export function ProjectDemo({ slug, locale, compact = false }: { slug: string; locale: FullLocale; compact?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [showCover, setShowCover] = useState(compact);
  if (slug !== "finalace" && slug !== "cloud-catalog") return null;
  const { file, duration, [locale]: copy } = demos[slug];
  const descriptionId = `${slug}-demo-description`;
  return (
    <figure className="project-demo" id={compact ? undefined : "demo"}>
      <figcaption>
        <span>{locale === "zh" ? "产品演示" : "Product demo"}</span>
        <span>{copy.format} · {duration}</span>
      </figcaption>
      {showCover && (
        <button
          type="button"
          className="project-play"
          aria-label={locale === "zh" ? `播放${copy.label}` : `Play ${copy.label}`}
          aria-describedby={descriptionId}
          onClick={() => {
            const player = video.current;
            if (!player) return;
            setShowCover(false);
            player.play().catch(() => { /* Native controls remain available for a retry. */ });
            requestAnimationFrame(() => player.focus({ preventScroll: true }));
          }}
        >
          <img src={`/${file}.jpg`} alt="" width="1920" height="1080" />
          <svg aria-hidden="true" viewBox="0 0 48 48" width="48" height="48">
            <path d="M19 14.6a1 1 0 0 1 1.5-.85l15 9.4a1 1 0 0 1 0 1.7l-15 9.4a1 1 0 0 1-1.5-.85z" fill="currentColor" />
          </svg>
        </button>
      )}
      <video
        ref={video}
        onPlay={event => {
          for (const other of document.querySelectorAll<HTMLVideoElement>(".project-demo video")) {
            if (other !== event.currentTarget) other.pause();
          }
        }}
        src={`/${file}.mp4`}
        poster={`/${file}.jpg`}
        width="1920"
        height="1080"
        controls
        playsInline
        preload="none"
        aria-label={copy.label}
        aria-describedby={descriptionId}
      >
        <a href={`/${file}.mp4`}>{copy.label}</a>
      </video>
      <p id={descriptionId} className={compact ? "fd-sr-only" : undefined}>{copy.description}</p>
    </figure>
  );
}
