import React from "react";
import ProjectsClient from "@/components/projects-client";
import { getPortfolioContent } from "@/lib/blob-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Projects | Khushhal Bansal Portfolio",
};

export default async function ProjectsPage() {
  const { projects } = await getPortfolioContent();
  return <ProjectsClient projects={projects} />;
}
