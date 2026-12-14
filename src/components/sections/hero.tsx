"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";
import { DEFAULT_PORTFOLIO_CONTENT } from "@/lib/portfolio-defaults";
import type { PortfolioProfile } from "@/lib/portfolio-types";

import SectionWrapper from "../ui/section-wrapper";

const HeroSection = ({
  profile = DEFAULT_PORTFOLIO_CONTENT.profile,
}: {
  profile?: PortfolioProfile;
}) => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full min-h-[100dvh] h-auto md:h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "min-h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-center items-center md:items-start",
            "px-4 pt-24 pb-24 sm:px-8 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          {isLoading ? (
            <div className="sr-only">
              <h1>Khushhal Bansal — {profile.name} Portfolio</h1>
              <p>{profile.heroSubtitle}</p>
            </div>
          ) : (
            <div className="flex flex-col items-center md:items-start w-full">
              <div className="text-center md:text-left">
                <BlurIn delay={0.7}>
                  <p
                    className={cn(
                      "md:self-start mt-4 font-thin text-base text-slate-500 dark:text-zinc-400",
                      "cursor-default font-display sm:text-xl md:text-xl bg-clip-text"
                    )}
                  >
                    {profile.heroGreeting}
                  </p>
                </BlurIn>

                <BlurIn delay={1}>
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <h1
                        className={cn(
                          "md:-ml-[6px] leading-none font-thin text-transparent text-slate-800 text-center md:text-left",
                          "text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl",
                          "cursor-default text-edge-outline font-display break-words"
                        )}
                      >
                        {profile.heroTitleFirst}
                        <br />
                        {profile.heroTitleSecond}
                        <span className="sr-only">
                          {" "}
                          — Khushhal Bansal (Khushhal Kumar Bansal) Portfolio
                        </span>
                      </h1>
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      className="dark:bg-white dark:text-black"
                    >
                      theres something waiting for you in devtools
                    </TooltipContent>
                  </Tooltip>
                </BlurIn>
                <BlurIn delay={1.2}>
                  <p
                    className={cn(
                      "md:self-start mt-3 md:mt-4 font-thin text-base text-slate-500 dark:text-zinc-400",
                      "cursor-default font-display sm:text-xl md:text-xl bg-clip-text"
                    )}
                  >
                    {profile.heroSubtitle}
                  </p>
                </BlurIn>
              </div>
              <div className="mt-8 flex flex-col gap-3 w-fit items-center md:items-start">
                <Link
                  href={profile.resumeUrl}
                  target="_blank"
                  className="flex-1"
                >
                  <BoxReveal delay={2} width="100%">
                    <Button className="flex items-center gap-2 w-full">
                      <File size={24} />
                      <p>Resume</p>
                    </Button>
                  </BoxReveal>
                </Link>
                <div className="md:self-start flex gap-3">
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <Link href={"#contact"}>
                        <Button
                          variant={"outline"}
                          className="block w-full overflow-hidden"
                        >
                          Hire Me
                        </Button>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>pls 🥹 🙏</p>
                    </TooltipContent>
                  </Tooltip>
                  <div className="flex items-center h-full gap-2">
                    <Link href={profile.social.twitter} target="_blank">
                      <Button variant={"outline"}>
                        <SiX size={24} />
                      </Button>
                    </Link>
                    <Link
                      href={profile.social.github}
                      target="_blank"
                      className="cursor-can-hover"
                    >
                      <Button variant={"outline"}>
                        <SiGithub size={24} />
                      </Button>
                    </Link>
                    <Link
                      href={profile.social.linkedin}
                      target="_blank"
                      className="cursor-can-hover"
                    >
                      <Button variant={"outline"}>
                        <SiLinkedin size={24} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
