import FullPage from "../../full-page";
import { personalSummary, portfolioTitle } from "../../full-content";
import { fullMetadata } from "../../full-metadata";

export const metadata = fullMetadata("zh", portfolioTitle.zh, personalSummary.zh);

export default function Page() {
  return <FullPage locale="zh" />;
}
