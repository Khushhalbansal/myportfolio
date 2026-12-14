import { config } from "@/data/config";
import { EXPERIENCE } from "@/data/constants";
import type { PortfolioContent } from "./portfolio-types";

export const DEFAULT_PORTFOLIO_CONTENT: PortfolioContent = {
  profile: {
    name: config.author,
    heroGreeting: "Hi, I am",
    heroTitleFirst: "Khushhal",
    heroTitleSecond: "Kumar",
    heroSubtitle: "A Full Stack Web Developer",
    resumeUrl:
      "https://drive.google.com/file/d/1BIgFnH0sU42krLzbxb4O42X0FeIoC8TZ/view?usp=sharing",
    email: config.email,
    phone: "9004163657",
    aboutRole: "Web Developer",
    aboutBio:
      "Hey there! I'm Khushhal Kumar Bansal, a Fullstack developer passionate about creating meaningful digital experiences. With a strong foundation in web development, I thrive on turning ideas into reality through coding and design. My journey began with a fascination for technology and a drive to make a positive impact.",
    aboutHobbies:
      "When I'm not coding, you can find me exploring new technologies, experimenting with 3D web interactions, or sipping coffee while brainstorming my next project.",
    social: {
      github: config.social.github,
      linkedin: config.social.linkedin,
      twitter: config.social.twitter,
      instagram: config.social.instagram,
    },
  },
  projects: [
    {
      id: "story-spark-ai",
      title: "Story Spark AI",
      category: "AI / Creativity",
      description:
        "Story Spark AI is an open-source platform designed for creative minds to generate and share multiple story variations from a single prompt. It utilizes AI to help users break through writer's block and explore endless narrative possibilities.",
      features: [
        "Multiple AI story generation variants",
        "Sleek, modern UI with dark mode aesthetics",
        "Fast and responsive user experience",
      ],
      src: "/assets/projects-screenshots/story-spark-ai/landing.png",
      screenshots: ["/assets/projects-screenshots/story-spark-ai/landing.png"],
      live: "https://storysparkai.vercel.app",
      github: "https://github.com/Khushhalbansal/story-spark-ai",
      frontendSkills: ["react", "tailwind"],
      backendSkills: ["node"],
      visible: true,
    },
    {
      id: "bideros",
      title: "Bideros",
      category: "E-Commerce / Bidding",
      description:
        "Bideros is a premium online bidding and auction platform that allows users to place bids on exciting products. The platform boasts a stunning user interface built with high attention to detail and modern web standards.",
      features: [
        "Real-time auction and bidding system",
        "Premium design with elegant typography and neon accents",
        "Secure and reliable backend architecture",
      ],
      src: "/assets/projects-screenshots/bideros/landing.png",
      screenshots: ["/assets/projects-screenshots/bideros/landing.png"],
      live: "https://bideros.vercel.app",
      github: "https://github.com/Khushhalbansal/bideros",
      frontendSkills: ["react", "tailwind"],
      backendSkills: ["node"],
      visible: true,
    },
    {
      id: "career-pilot",
      title: "Career Pilot",
      category: "AI / EdTech",
      description:
        "An open-source, AI-powered career platform designed to help candidates land their dream jobs. It features resume optimization, interactive mock interviews, and robust job tracking tools all packed in a beautiful dashboard.",
      features: [
        "AI resume analysis and optimization",
        "Interactive mock interview simulator",
        "Comprehensive job application tracking",
      ],
      src: "/assets/projects-screenshots/career-pilot/landing.png",
      screenshots: ["/assets/projects-screenshots/career-pilot/landing.png"],
      live: "https://github.com/Khushhalbansal/career-pilot",
      github: "https://github.com/Khushhalbansal/career-pilot",
      frontendSkills: ["react", "tailwind"],
      backendSkills: ["node"],
      visible: true,
    },
    {
      id: "civitas-portal",
      title: "Civitas Portal",
      category: "Civic-Tech",
      description:
        "Civitas Portal is a Civic-Tech AI Election Assistant powered by Gemini 2.0 Flash and Firebase. Designed to educate and assist voters by providing accurate election data, candidate profiles, and an interactive AI chat interface.",
      features: [
        "Intelligent AI election assistant (Gemini 2.0 Flash)",
        "Comprehensive candidate and election data",
        "Robust architecture tested with 30 unit tests",
      ],
      src: "/assets/projects-screenshots/civitas-portal/landing.png",
      screenshots: ["/assets/projects-screenshots/civitas-portal/landing.png"],
      live: "https://github.com/Khushhalbansal/civitas-portal",
      github: "https://github.com/Khushhalbansal/civitas-portal",
      frontendSkills: ["react", "tailwind"],
      backendSkills: ["node"],
      visible: true,
    },
  ],
  experience: EXPERIENCE.map((item) => ({
    id: String(item.id),
    startDate: item.startDate,
    endDate: item.endDate,
    title: item.title,
    company: item.company,
    description: item.description,
    skills: item.skills,
  })),
  updatedAt: new Date(0).toISOString(),
};
