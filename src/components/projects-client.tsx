"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
// @ts-ignore
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css/core";
import "@splidejs/react-splide/css";
import type { PortfolioProject } from "@/lib/portfolio-types";

export default function ProjectsClient({
  projects,
}: {
  projects: PortfolioProject[];
}) {
  const visibleProjects = projects.filter((p) => p.visible);

  return (
    <div className="container mx-auto px-4 md:px-[50px] xl:px-[150px] text-zinc-300 h-full pb-20">
      <h1 className="text-4xl mt-[100px] mb-[50px]">Projects</h1>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 place-items-center">
        {visibleProjects.map((project) => {
          const images =
            project.screenshots.length > 0 ? project.screenshots : [project.src];
          return (
            <li
              className="w-full max-w-[340px] min-h-[400px] border-[.5px] rounded-md border-zinc-600 flex flex-col justify-between"
              key={project.id}
              style={{ backdropFilter: "blur(2px)" }}
            >
              <div>
                <div className="h-[200px]">
                  <Splide
                    options={{
                      type: "loop",
                      interval: 3000,
                      autoplay: true,
                      speed: 2000,
                      perMove: 1,
                      rewind: true,
                      easing: "cubic-bezier(0.25, 1, 0.5, 1)",
                      arrows: false,
                    }}
                    aria-label={`${project.title} screenshots`}
                  >
                    {images.map((image) => (
                      <SplideSlide key={image}>
                        <Image
                          src={image}
                          alt={`screenshot of ${project.title}`}
                          className="w-[300px] h-[200px] rounded-md bg-zinc-900 object-cover"
                          width={300}
                          height={200}
                          style={{ height: "200px" }}
                        />
                      </SplideSlide>
                    ))}
                  </Splide>
                </div>
                <div className="p-4 text-zinc-300">
                  <h2 className="text-xl">{project.title}</h2>
                  <p className="mt-2 text-xs text-zinc-400 line-clamp-4">
                    {project.description}
                  </p>
                </div>
              </div>
              <div className="px-4 pb-4 flex gap-3 text-xs">
                {project.live && (
                  <Link
                    href={project.live}
                    target="_blank"
                    className="underline underline-offset-4 hover:text-white"
                  >
                    Live Demo
                  </Link>
                )}
                {project.github && (
                  <Link
                    href={project.github}
                    target="_blank"
                    className="underline underline-offset-4 hover:text-white"
                  >
                    GitHub
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
