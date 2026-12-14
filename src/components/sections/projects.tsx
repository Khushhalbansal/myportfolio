"use client";
import Image from "next/image";
import React from "react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalTrigger,
} from "../ui/animated-modal";
import { FloatingDock } from "../ui/floating-dock";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import SmoothScroll from "../smooth-scroll";
import SlideShow from "../slide-show";
import { Button } from "../ui/button";
import { TypographyH3, TypographyP } from "../ui/typography";
import { DEFAULT_PORTFOLIO_CONTENT } from "@/lib/portfolio-defaults";
import type { PortfolioProject } from "@/lib/portfolio-types";
import { resolveDockSkills } from "@/lib/skill-icons";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ProjectsSection = ({
  projects = DEFAULT_PORTFOLIO_CONTENT.projects,
}: {
  projects?: PortfolioProject[];
}) => {
  const visibleProjects = projects.filter((p) => p.visible);

  return (
    <SectionWrapper id="projects" className="max-w-7xl mx-auto py-16 md:py-0 md:min-h-[110vh]">
      <SectionHeader id="projects" title="Projects" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4">
        {visibleProjects.map((project) => (
          <ProjectModal key={project.id} project={project} />
        ))}
      </div>
      <div className="sr-only">
        {visibleProjects.map((project) => (
          <article key={`seo-${project.id}`}>
            <h3>{project.title}</h3>
            <p>{project.category}</p>
            <p>{project.description}</p>
            {project.live && <a href={project.live}>{project.title} Live</a>}
            {project.github && (
              <a href={project.github}>{project.title} GitHub</a>
            )}
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
};

const ProjectModal = ({ project }: { project: PortfolioProject }) => {
  return (
    <div className="flex items-center justify-center w-full">
      <Modal>
        <ModalTrigger className="bg-transparent flex justify-center group/modal-btn w-full px-0 sm:px-4">
          <div
            className="relative w-full max-w-[400px] h-auto rounded-lg overflow-hidden"
            style={{ aspectRatio: "3/2" }}
          >
            <Image
              className="absolute w-full h-full top-0 left-0 object-cover hover:scale-[1.05] transition-all"
              src={project.src}
              alt={project.title}
              width={400}
              height={300}
            />
            <div className="absolute w-full h-1/2 bottom-0 left-0 bg-gradient-to-t from-black via-black/85 to-transparent pointer-events-none">
              <div className="flex flex-col h-full items-start justify-end p-6">
                <div className="text-lg text-left text-white">
                  {project.title}
                </div>
                <div className="text-xs bg-white text-black rounded-lg w-fit px-2">
                  {project.category}
                </div>
              </div>
            </div>
          </div>
        </ModalTrigger>
        <ModalBody className="md:max-w-4xl md:max-h-[80%] overflow-auto">
          <SmoothScroll isInsideModal={true}>
            <ModalContent>
              <ProjectContents project={project} />
            </ModalContent>
          </SmoothScroll>
          <ModalFooter className="gap-4">
            <button className="px-2 py-1 bg-gray-200 text-black dark:bg-black dark:border-black dark:text-white border border-gray-300 rounded-md text-sm w-28">
              Cancel
            </button>
            {project.live && (
              <Link href={project.live} target="_blank">
                <button className="bg-black text-white dark:bg-white dark:text-black text-sm px-2 py-1 rounded-md border border-black w-28">
                  Visit
                </button>
              </Link>
            )}
          </ModalFooter>
        </ModalBody>
      </Modal>
    </div>
  );
};

export default ProjectsSection;

const ProjectContents = ({ project }: { project: PortfolioProject }) => {
  const frontendItems = resolveDockSkills(project.frontendSkills);
  const backendItems = resolveDockSkills(project.backendSkills);
  const galleryImages =
    project.screenshots.length > 0 ? project.screenshots : [project.src];

  return (
    <>
      <h4 className="text-lg md:text-2xl text-neutral-600 dark:text-neutral-100 font-bold text-center mb-8">
        {project.title}
      </h4>
      <div className="flex flex-col md:flex-row md:justify-evenly max-w-screen overflow-hidden md:overflow-visible">
        {frontendItems.length > 0 && (
          <div className="flex flex-row md:flex-col-reverse justify-center items-center gap-2 text-3xl mb-8">
            <p className="text-sm mt-1 text-neutral-600 dark:text-neutral-500">
              Frontend
            </p>
            <FloatingDock items={frontendItems} />
          </div>
        )}
        {backendItems.length > 0 && (
          <div className="flex flex-row md:flex-col-reverse justify-center items-center gap-2 text-3xl mb-8">
            <p className="text-sm mt-1 text-neutral-600 dark:text-neutral-500">
              Backend
            </p>
            <FloatingDock items={backendItems} />
          </div>
        )}
      </div>

      <div>
        <TypographyP className="font-mono">{project.description}</TypographyP>

        <div className="flex flex-col md:flex-row gap-3 my-4">
          {project.live && (
            <Link href={project.live} target="_blank" rel="noopener">
              <Button size="sm">
                Live / Demo
                <ArrowUpRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          )}
          {project.github && (
            <Link href={project.github} target="_blank" rel="noopener">
              <Button size="sm" variant="outline">
                GitHub
                <ArrowUpRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          )}
        </div>

        {project.features.length > 0 && (
          <>
            <TypographyH3 className="mt-8">Key Features</TypographyH3>
            <ul className="list-disc ml-6 font-mono">
              {project.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          </>
        )}

        <SlideShow images={galleryImages} />
      </div>
    </>
  );
};
