import React from "react";
import { Code2 } from "lucide-react";
import {
  RiFirebaseFill,
  RiNextjsFill,
  RiNodejsFill,
  RiReactjsFill,
} from "react-icons/ri";
import {
  SiChakraui,
  SiDocker,
  SiExpress,
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiShadcnui,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";

const SKILL_MAP: Record<string, { title: string; icon: React.ReactNode }> = {
  react: { title: "React", icon: <RiReactjsFill /> },
  nextjs: { title: "Next.js", icon: <RiNextjsFill /> },
  next: { title: "Next.js", icon: <RiNextjsFill /> },
  ts: { title: "TypeScript", icon: <SiTypescript /> },
  typescript: { title: "TypeScript", icon: <SiTypescript /> },
  js: { title: "JavaScript", icon: <SiJavascript /> },
  javascript: { title: "JavaScript", icon: <SiJavascript /> },
  tailwind: { title: "Tailwind CSS", icon: <SiTailwindcss /> },
  node: { title: "Node.js", icon: <RiNodejsFill /> },
  nodejs: { title: "Node.js", icon: <RiNodejsFill /> },
  express: { title: "Express.js", icon: <SiExpress /> },
  postgres: { title: "PostgreSQL", icon: <SiPostgresql /> },
  postgresql: { title: "PostgreSQL", icon: <SiPostgresql /> },
  mongo: { title: "MongoDB", icon: <SiMongodb /> },
  mongodb: { title: "MongoDB", icon: <SiMongodb /> },
  firebase: { title: "Firebase", icon: <RiFirebaseFill /> },
  supabase: { title: "Supabase", icon: <SiSupabase /> },
  prisma: { title: "Prisma", icon: <SiPrisma /> },
  docker: { title: "Docker", icon: <SiDocker /> },
  python: { title: "Python", icon: <SiPython /> },
  vue: { title: "Vue.js", icon: <SiVuedotjs /> },
  chakra: { title: "Chakra UI", icon: <SiChakraui /> },
  shadcn: { title: "Shadcn UI", icon: <SiShadcnui /> },
  framermotion: { title: "Framer Motion", icon: <TbBrandFramerMotion /> },
};

export function resolveDockSkills(
  keys: string[]
): { title: string; icon: React.ReactNode }[] {
  return keys.map((raw) => {
    const normalized = raw.trim().toLowerCase();
    const match = SKILL_MAP[normalized];
    if (match) return match;
    return {
      title: raw.trim(),
      icon: <Code2 className="w-4 h-4" />,
    };
  });
}
