import React from "react";
import PortfolioHome from "@/components/portfolio-home";
import { getPortfolioContent } from "@/lib/blob-store";

export const dynamic = "force-dynamic";

export default async function MainPage() {
  const content = await getPortfolioContent();
  return <PortfolioHome content={content} />;
}
