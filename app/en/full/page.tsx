import FullPage from "../../full-page";
import { personalSummary, portfolioTitle } from "../../full-content";
import { fullMetadata } from "../../full-metadata";

export const metadata = fullMetadata("en", portfolioTitle.en, personalSummary.en);

export default function Page() {
  return <FullPage locale="en" />;
}
