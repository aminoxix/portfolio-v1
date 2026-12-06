import { workExperience } from "./data";

export const SITE_URL = "https://dev.iflyrich.space";

const currentRole = workExperience.find((company) => company.tenure === "present");

export const PERSON = {
  legalName: "Anshumaan Kumar Prasad",
  handle: "aminoxix",
  displayName: "aminos",
  jobTitle: currentRole?.role ?? "Frontend Engineer",
  worksFor: currentRole?.officialName ?? "",
  image: `${SITE_URL}/images/aminoxix.png`,
  bio: "Frontend engineer and community builder working across frontend architecture, Web3, security, and automation.",
  sameAs: [
    "https://github.com/aminoxix",
    "https://linkedin.com/in/aminoxix",
    "https://twitter.com/aminoxix",
    "https://polywork.com/aminoxix",
  ],
} as const;

export const SITE_NAME = "aminos — Anshumaan Kumar Prasad";

export const SITE_DESCRIPTION =
  "Portfolio of Anshumaan Kumar Prasad (aminos), a frontend engineer specializing in React, Next.js, TypeScript, Web3 and frontend security — featuring work history, open-source projects, and community involvement.";
