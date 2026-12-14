import React from "react";
import AboutClient from "@/components/about-client";
import { getPortfolioContent } from "@/lib/blob-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "About Khushhal Bansal (Khushhal Kumar Bansal) | Portfolio",
  description:
    "Learn about Khushhal Bansal (Khushhal Kumar Bansal), a Full Stack Web Developer skilled in React, Next.js, TypeScript, Node.js, and 3D web experiences.",
  alternates: {
    canonical: "/about",
  },
};

export default async function AboutPage() {
  const { profile } = await getPortfolioContent();
  return <AboutClient profile={profile} />;
}
