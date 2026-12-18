import type { Metadata } from "next";
import ResumePage from "../resume-page";

const title = "夏诗淇｜个人简历";
const description = "夏诗淇的中英文简历，涵盖 AI 产品项目、中国农业大学地理信息科学专业、加州大学圣迭戈分校国际商务交换及实习经历。";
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
