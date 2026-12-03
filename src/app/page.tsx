import React from "react";
import Link from "next/link";

import { env } from "~/env";
import { query } from "./_components/lib/utils";
import type { APIResponse } from "./_components/lib/type";

import Title from "./_components/atoms/title";
import Hero from "./_components/organisms/hero";
import Quote from "./_components/organisms/quote";
import SharedBar from "./_components/atoms/shared-bar";
import Experience from "./_components/organisms/experience";
import Testimonial from "./_components/organisms/testimonial";
import ProjectCard from "./_components/molecules/project-card";
import Marquee from "./_components/molecules/marquee";

import { BiLogoTypescript } from "react-icons/bi";
import { SiTrpc, SiNextdotjs, SiPrisma } from "react-icons/si";
import { RiReactjsLine, RiJavascriptFill } from "react-icons/ri";
import { IoIosAddCircle } from "react-icons/io";

const techStack = [
  { Icon: RiReactjsLine, href: "https://react.dev", className: "h-7 w-7 md:h-10 md:w-10" },
  { Icon: BiLogoTypescript, href: "https://www.typescriptlang.org", className: "h-8 w-8 md:h-11 md:w-11" },
  { Icon: SiTrpc, href: "https://trpc.io", className: "h-6 w-6 md:h-9 md:w-9" },
  { Icon: SiNextdotjs, href: "https://nextts.org", className: "h-6 w-6 md:h-9 md:w-9" },
  { Icon: RiJavascriptFill, href: "https://www.javascript.com", className: "h-8 w-8 md:h-11 md:w-11" },
  { Icon: SiPrisma, href: "https://www.prisma.io", className: "h-6 w-6 md:h-9 md:w-9" },
];

async function getPinnedRepos(): Promise<APIResponse> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.NEXT_PUBLIC_GITHUB_TOKEN}`,
    },
    body: JSON.stringify({ query }),
  });

  const projects: APIResponse = (await res.json()) as APIResponse;
  return projects;
}

export default async function Home() {
  const projects: APIResponse = await getPinnedRepos();

  return (
    <main className="flex flex-col items-center justify-center gap-14 bg-gradient-to-b text-white">
      <Hero />
      <SharedBar
        containerClassName="w-full md:w-[700px] lg:w-[800px]"
        innerContainerClassName="bg-primary"
      >
        <Marquee
          items={techStack}
          durationClassName="animate-marquee"
          gapClassName="gap-12 md:gap-16"
          verticalBleed={24}
          className="h-full w-full"
          renderItem={({ Icon, href, className }, index, isDuplicate) => (
            <Link
              key={`${href}-${index}`}
              target="_blank"
              rel="noopener noreferrer"
              href={href}
              aria-hidden={isDuplicate}
              tabIndex={isDuplicate ? -1 : undefined}
              className="shrink-0 transition-transform duration-300 ease-out hover:-translate-y-1 hover:scale-125 hover:text-white hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.85)]"
            >
              <Icon className={`text-black ${className}`} />
            </Link>
          )}
        />
      </SharedBar>
      <div className="flex w-full flex-col gap-8 md:w-[700px] lg:w-[800px]">
        <Title text="things I've built" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects?.data?.user?.pinnedItems?.nodes?.map((repo, index) => (
            <ProjectCard key={index} repo={repo} />
          ))}
        </div>
      </div>
      <Quote />
      <Experience />
      <div className="flex w-full flex-col gap-8 md:w-[700px] lg:w-[800px]">
        <div className="flex w-full items-center justify-between">
          <Title text="echoes from collabs" />
          <Link
            href="/testimony/new"
            aria-label="Add a testimonial"
            className="group flex h-10 w-10 items-center justify-center rounded-full border-2 border-secondary bg-primary bg-opacity-10 text-primary transition-all duration-300 hover:scale-110 hover:bg-opacity-20 hover:text-white md:h-12 md:w-12"
          >
            <IoIosAddCircle className="h-6 w-6 transition-transform duration-300 group-hover:rotate-90 md:h-8 md:w-8" />
          </Link>
        </div>
        <Testimonial />
      </div>
    </main>
  );
}
