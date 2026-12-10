import { ApnaFormulaPage } from "@/components/ApnaFormulaPage";
import { DevBreakUiWrapper } from "@/components/DevBreakUiWrapper";
import { SITE_CONTENT } from "@/data/content";

export default function Home() {
  if (process.env.NODE_ENV === "development") {
    return <DevBreakUiWrapper />;
  }
  return <ApnaFormulaPage content={SITE_CONTENT} />;
}
