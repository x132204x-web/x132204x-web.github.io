import type { Metadata } from "next";
import { personalSummary, portfolioTitle } from "./full-content";
import "./globals.css";

const title = portfolioTitle.en;
const description = personalSummary.en;
const images = ["/ashley-en.jpg"];

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  metadataBase: new URL("https://x132204x-web.github.io"),
  openGraph: { title, description, images, locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
