import type { Metadata } from "next";
import ResumePage from "../resume-page";

const title = "夏诗淇｜个人简历";
const description = "夏诗淇的个人简历，涵盖 AI 产品与实习经历、中国农业大学地理信息科学专业，以及加州大学圣迭戈分校交换期间的全球化、空间分析和认知科学课程。";
const images = ["/ashley-zh.jpg"];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/zh/", languages: { "zh-CN": "/zh/", en: "/en/", "x-default": "/en/" } },
  openGraph: { title, description, images, url: "/zh/", locale: "zh_CN" },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function ChineseResume() {
  return <ResumePage locale="zh" />;
}
