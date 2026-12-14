const config = {
  title: "Khushhal Bansal Portfolio | Full Stack Web Developer",
  description: {
    long: "Official portfolio of Khushhal Bansal (Khushhal Kumar Bansal), a Computer Science undergraduate and Full Stack Web Developer building interactive 3D, React, and Next.js web experiences.",
    short:
      "Official portfolio of Khushhal Bansal (Khushhal Kumar Bansal), Full Stack Web Developer building interactive 3D and Next.js web experiences.",
  },

  keywords: [
    "Khushhal Bansal",
    "Khushhal Bansal portfolio",
    "Khushhal Kumar Bansal",
    "Khushhal Kumar Bansal portfolio",
    "Khushhalbansal",
    "Full Stack Web Developer",
    "creative web developer",
    "3D portfolio",
    "Next.js developer",
    "React developer",
    "TypeScript",
    "Story Spark AI",
    "Bideros",
    "Career Pilot",
    "Civitas Portal",
    "GSAP",
    "Framer Motion",
    "Tailwind CSS",
  ],
  author: "Khushhal Kumar Bansal",
  email: "khushhal12196@gmail.com",
  site: process.env.NEXT_PUBLIC_SITE_URL || "https://khushhal-bansal-portfolio.vercel.app",
  alternateSite: "https://solution-challege-code-404.web.app",

  // for github stars button
  githubUsername: "Khushhalbansal",
  githubRepo: "myportfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    linkedin: "https://www.linkedin.com/in/khushhal-kumar-bansal-8b1756392/",
    instagram: "https://www.instagram.com/khushhalbansal_/",
    github: "https://github.com/Khushhalbansal",
    twitter: "https://twitter.com/khushhalbansal",
  },
};
export { config };