import type { FullLocale } from "./full-content";

export function CloudCatalogDemo({ locale, compact = false }: { locale: FullLocale; compact?: boolean }) {
  const zh = locale === "zh";
  const label = zh ? "云品册产品演示" : "Cloud Catalog demo";

  return (
    <figure className="catalog-demo">
      <figcaption>
        <span>{zh ? "产品演示" : "Product demo"}</span>
        <span>{zh ? "无声" : "Chinese · Silent"} · 0:16</span>
      </figcaption>
      <video
        src="/cloud-catalog.mp4"
        poster="/cloud-catalog.jpg"
        width="1920"
        height="1080"
        controls
        playsInline
        preload="none"
        aria-label={label}
        aria-describedby="catalog-demo-description"
      >
        <a href="/cloud-catalog.mp4">{label}</a>
      </video>
      <p id="catalog-demo-description" className={compact ? "fd-sr-only" : undefined}>
        {zh
          ? "业务员在微信里搜索保温杯，核对价格和规格，再把只读画册发给客户。供应商信息和内部备注只有团队成员能看到。"
          : "A sales rep searches for a tumbler in WeChat, checks its price and specifications, then shares a read-only catalog with the customer. Only the team can see supplier details and internal notes."}
      </p>
    </figure>
  );
}
