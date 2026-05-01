import { Navigate } from "react-router-dom";
import ContentPage from "@/components/marketing/ContentPage";
import PAGES from "./pages";

function demoTargetFor(path: string): string | undefined {
  if (path.startsWith("for/universities")) return "/university";
  if (path.startsWith("for/athletes")) return "/athlete";
  if (path.startsWith("for/sponsors")) return "/sponsor";
  if (path.startsWith("product/")) return "/sponsor";
  return undefined;
}

export default function MarketingRoute({ path }: { path: string }) {
  const page = PAGES.find((p) => p.path === path);
  if (!page) return <Navigate to="/" replace />;

  return (
    <ContentPage
      eyebrow={page.eyebrow}
      title={page.title}
      lede={page.lede}
      sections={page.sections}
      demoTo={demoTargetFor(page.path)}
    />
  );
}
