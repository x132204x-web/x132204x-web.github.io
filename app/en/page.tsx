import type { Metadata } from "next";
import ResumePage from "../resume-page";

const title = "Ashley Xia | Résumé";
const description = "Ashley Xia’s AI product work, GIS studies at China Agricultural University, International Business exchange at UC San Diego, and internship experience.";
const images = ["/ashley-en.jpg"];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/en/", languages: { "zh-CN": "/zh/", en: "/en/", "x-default": "/en/" } },
  openGraph: { title, description, images, url: "/en/", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function EnglishResume() {
  return <ResumePage locale="en" />;
}
