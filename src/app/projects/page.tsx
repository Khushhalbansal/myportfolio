import React from "react";
import ProjectsClient from "@/components/projects-client";
import { getPortfolioContent } from "@/lib/blob-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Projects by Khushhal Bansal (Khushhal Kumar Bansal) | Portfolio",
  description:
    "Explore projects built by Khushhal Bansal (Khushhal Kumar Bansal), including Story Spark AI, Bideros, Career Pilot, and Civitas Portal.",
  alternates: {
    canonical: "/projects",
  },
};

export default async function ProjectsPage() {
  const { projects } = await getPortfolioContent();
  return <ProjectsClient projects={projects} />;
}
