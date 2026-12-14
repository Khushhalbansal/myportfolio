export type PortfolioProfile = {
  name: string;
  heroGreeting: string;
  heroTitleFirst: string;
  heroTitleSecond: string;
  heroSubtitle: string;
  resumeUrl: string;
  email: string;
  phone: string;
  aboutRole: string;
  aboutBio: string;
  aboutHobbies: string;
  social: {
    github: string;
    linkedin: string;
    twitter: string;
    instagram: string;
  };
};

export type PortfolioProject = {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  src: string;
  screenshots: string[];
  live: string;
  github: string;
  frontendSkills: string[];
  backendSkills: string[];
  visible: boolean;
};

export type PortfolioExperience = {
  id: string;
  startDate: string;
  endDate: string;
  title: string;
  company: string;
  description: string[];
  skills: string[];
};

export type PortfolioContent = {
  profile: PortfolioProfile;
  projects: PortfolioProject[];
  experience: PortfolioExperience[];
  updatedAt: string;
};

export type ContactMessage = {
  id: string;
  pathname: string;
  fullName: string;
  email: string;
  message: string;
  createdAt: string;
  read: boolean;
  emailSent: boolean;
  emailNote?: string;
};

export type ChatMessage = {
  id: string;
  pathname: string;
  sessionId: string;
  flag: string;
  country: string;
  username: string;
  avatar: string;
  color?: string;
  content: string;
  createdAt: string;
};
