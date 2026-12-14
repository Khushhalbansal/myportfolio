import React from "react";
import AboutClient from "@/components/about-client";
import { getPortfolioContent } from "@/lib/blob-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "About | Khushhal Bansal Portfolio",
};

export default async function AboutPage() {
  const { profile } = await getPortfolioContent();
  return <AboutClient profile={profile} />;
}
