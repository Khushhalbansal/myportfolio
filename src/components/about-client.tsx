"use client";
import React, { useEffect, useState } from "react";
import { DiMongodb, DiNginx, DiNpm, DiPostgresql, DiVim } from "react-icons/di";
import {
  FaAws,
  FaCss3,
  FaDocker,
  FaEnvelope,
  FaGit,
  FaGithub,
  FaHtml5,
  FaLinkedin,
  FaLinux,
  FaNodeJs,
  FaPhone,
  FaReact,
  FaVuejs,
  FaYarn,
} from "react-icons/fa6";
import { RiFirebaseFill, RiTailwindCssFill } from "react-icons/ri";
import {
  SiExpress,
  SiJavascript,
  SiKubuntu,
  SiPrettier,
  SiTypescript,
  SiVercel,
  SiVscodium,
} from "react-icons/si";
// @ts-ignore
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { TbTerminal2 } from "react-icons/tb";
import type { PortfolioProfile } from "@/lib/portfolio-types";

const TOOLS = [
  { name: "JavaScript", icon: <SiJavascript size={"50px"} color={"#f0db4f"} /> },
  { name: "TypeScript", icon: <SiTypescript size={"50px"} color={"#007acc"} /> },
  { name: "HTML", icon: <FaHtml5 size={"50px"} color="#e34c26" /> },
  { name: "CSS", icon: <FaCss3 size={"50px"} color="#563d7c" /> },
  { name: "Nodejs", icon: <FaNodeJs size={"50px"} color="#6cc24a" /> },
  { name: "React.js", icon: <FaReact size={"50px"} color="#61dafb" /> },
  { name: "Docker", icon: <FaDocker size={"50px"} color="#2496ed" /> },
  { name: "NginX", icon: <DiNginx size={"50px"} color="#008000" /> },
  { name: "Vue.js", icon: <FaVuejs size={"50px"} color="#41b883" /> },
  { name: "Express.js", icon: <SiExpress size={"50px"} color="#fff" /> },
  { name: "PostgreSQL", icon: <DiPostgresql size={"50px"} color="#336791" /> },
  { name: "MongoDB", icon: <DiMongodb size={"50px"} color="#4db33d" /> },
  { name: "Tailwind CSS", icon: <RiTailwindCssFill size={"50px"} color="#06b6d4" /> },
  { name: "Firebase", icon: <RiFirebaseFill size={"50px"} color="#FFCA28" /> },
  { name: "Git", icon: <FaGit size={"50px"} color="#f05032" /> },
  { name: "GitHub", icon: <FaGithub size={"50px"} color="#fff" /> },
  { name: "VS Code", icon: <SiVscodium size={"50px"} color="#007acc" /> },
  { name: "VIM", icon: <DiVim size={"50px"} color="#fff" /> },
  { name: "Prettier", icon: <SiPrettier size={"50px"} color="#f7b93c" /> },
  { name: "NPM", icon: <DiNpm size={"50px"} color="#CB3837" /> },
  { name: "Yarn", icon: <FaYarn size={"50px"} color="#2C8EBB" /> },
  { name: "Vercel", icon: <SiVercel size={"50px"} color="#fff" /> },
  { name: "Linux", icon: <FaLinux size={"50px"} color="#fff" /> },
  { name: "Kubuntu", icon: <SiKubuntu size={"50px"} color="#0077C4" /> },
  { name: "Terminal", icon: <TbTerminal2 size={"50px"} color="#fff" /> },
  { name: "AWS", icon: <FaAws size={"50px"} color="#3f51b5" /> },
];

export default function AboutClient({
  profile,
}: {
  profile: PortfolioProfile;
}) {
  const [toolsLoaded, setToolsLoaded] = useState(false);
  useEffect(() => {
    setToolsLoaded(true);
  }, []);

  const contactLinks = [
    {
      name: "Email",
      content: profile.email,
      href: `mailto:${profile.email}`,
      icon: <FaEnvelope height={"50px"} />,
    },
    {
      name: "Phone",
      content: profile.phone,
      href: `tel:${profile.phone}`,
      icon: <FaPhone height={"50px"} />,
    },
    {
      name: "LinkedIn",
      href: profile.social.linkedin,
      content: "LinkedIn Profile",
      icon: <FaLinkedin height={"50px"} />,
    },
    {
      name: "GitHub",
      href: profile.social.github,
      content: "GitHub Profile",
      icon: <FaGithub height={"50px"} />,
    },
  ];

  return (
    <div className="container mx-auto px-4 md:px-[50px] xl:px-[200px] text-zinc-300 pt-20 pb-20">
      <div className="flex flex-col lg:flex-row gap-5">
        <aside className="w-full md:basis-1/4">
          <div
            className="p-4 md:p-8 lg:p-10 rounded-2xl border-[.5px] border-zinc-600"
            style={{ backdropFilter: "blur(2px)" }}
          >
            <div className="flex flex-row lg:flex-col items-center">
              <div className="flex justify-center items-center lg:w-full lg:aspect-square bg-zinc-800 rounded-xl lg:mb-5">
                <img
                  className="rounded-full p-4 lg:p-10 w-[100px] md:w-[150px] lg:w-[200px] aspect-square bg-zinc-800"
                  alt={profile.name}
                  src="/assets/me.jpg"
                />
              </div>
              <div className="flex flex-col gap-2 sm:gap-3 lg:items-center ml-4 sm:ml-8 md:ml-20 lg:ml-0">
                <p className="text-left lg:text-center text-lg sm:text-xl">
                  {profile.name}
                </p>
                <div className="text-xs bg-zinc-700 w-fit px-3 py-1 rounded-full">
                  {profile.aboutRole}
                </div>
              </div>
            </div>
            <div className="mt-6 lg:mt-0">
              <hr className="my-6 lg:my-10 border-zinc-600" />
              <ul className="flex flex-col gap-3">
                {contactLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      className="flex items-center px-3 gap-3 w-full h-12 border-zinc-700 bg-zinc-800 hover:border-zinc-600 border-[.5px] rounded-md"
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                    >
                      <div className="w-8">{link.icon}</div>
                      <div className="flex flex-col overflow-hidden">
                        <div className="text-sm">{link.name}</div>
                        <div className="text-xs text-zinc-500 truncate">
                          {link.content}
                        </div>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
        <main className="basis-3/4 w-full max-w-[700px]">
          <div
            className="p-6 md:p-10 border-[.5px] rounded-md border-zinc-600"
            style={{ backdropFilter: "blur(2px)" }}
          >
            <h1 className="text-3xl mb-10 lg:md-20">
              About Khushhal Bansal{" "}
              <span className="sr-only">(Khushhal Kumar Bansal)</span>
            </h1>
            <p className="mb-10 text-roboto">{profile.aboutBio}</p>
            <p className="mb-10">{profile.aboutHobbies}</p>
            <h2 className="text-3xl mb-10 lg:md-20">Stuff I use</h2>
            <div className="mb-5">
              {!toolsLoaded ? (
                <p className="h-[100px]"></p>
              ) : (
                <Splide
                  options={{
                    type: "loop",
                    interval: 2000,
                    autoplay: true,
                    pagination: false,
                    speed: 2000,
                    perPage: 5,
                    perMove: 1,
                    rewind: true,
                    easing: "cubic-bezier(0.25, 1, 0.5, 1)",
                    arrows: false,
                    breakpoints: {
                      640: { perPage: 3 },
                    },
                  }}
                  aria-label="Tools I use"
                >
                  {[...TOOLS].reverse().map((tool) => (
                    <SplideSlide key={tool.name}>
                      <div className="w-fit p-2 border-[.5px] border-zinc-600 rounded-md">
                        {tool.icon}
                      </div>
                    </SplideSlide>
                  ))}
                </Splide>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
