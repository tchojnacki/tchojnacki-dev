import { siNestjs, siReact, siTypescript } from "simple-icons"

import type { PostEntryData } from "~/components/blog/list/PostEntry"
import type { ProjectCardData } from "~/components/projects/ProjectCard"
import type { EducationCardData } from "~/components/research/EducationCard"
import type { WorkCardData } from "~/components/research/WorkCard"
import type { SkillCardData } from "~/components/skills/SkillCard"

export const skills = {
  react: { id: "react", name: "React", icon: siReact, description: "" },
  typescript: { id: "typescript", name: "TypeScript", icon: siTypescript, description: "" },
  nestjs: { id: "nestjs", name: "NestJS", icon: siNestjs, description: "" },
  csharp: { id: "csharp", name: "C#", icon: "C", description: "" },
} satisfies Record<string, SkillCardData & { description: string }>

export const post: PostEntryData = {
  id: "evaluating-gleam-with-aoc",
  title: "Evaluating Gleam with Advent of Code",
  date: new Date("2023-12-29"),
  abstract:
    "I used this year's Christmas break to finally finish solving all the yearly Advent of Code puzzles in the Gleam programming language. This post describes my adventure with the language.",
  readingTime: 10,
  tags: ["advent-of-code", "gleam"],
}

export const secondPost: PostEntryData = {
  id: "image-optimization-tips-for-web-pages",
  title: "Image optimization tips for web pages",
  date: new Date("2025-08-09"),
  abstract:
    "I recently reduced the total image transfer size for the entire Projects subpage by 93% and the initial-load image transfer size by over 99%. While this site is built with Astro, the used techniques are applicable for most website-building technologies and can provide sizeable performance improvements.",
  readingTime: 7,
  tags: [],
}

export const tallProject: ProjectCardData = {
  id: "tchojnacki-dev",
  name: "tchojnacki.dev",
  description:
    "A modern personal portfolio and blog that highlights my projects, skills, and social links.",
  tags: ["personal"],
  links: [
    { type: "livedemo", href: "https://tchojnacki.dev", polish: false },
    { type: "repository", href: "https://github.com/tchojnacki/tchojnacki-dev", polish: false },
    {
      type: "blogpost",
      href: "/blog/image-optimization-tips-for-web-pages",
      part: "Images",
      polish: false,
    },
  ],
  parts: [
    { name: "Website", skills: [skills.react, skills.typescript], tags: [], small: false },
    { name: "Tools", skills: [skills.nestjs], tags: [], small: false },
  ],
  img: {
    src: new URL("../assets/projects/tchojnacki-dev.jpg", import.meta.url).href,
    width: 1024,
    height: 3578,
  },
  shotDuration: 6240,
}

export const wideProject: ProjectCardData = {
  ...tallProject,
  id: "senso",
  name: "Senso",
  tags: ["academic", "group"],
  links: [
    { type: "repository", href: "https://github.com/tchojnacki", part: "Mobile", polish: false },
    { type: "thesis", href: "/research#senso-thesis", polish: false },
    { type: "documentation", href: "https://example.com/docs.pdf", polish: true },
  ],
  parts: [
    { name: "Mobile", skills: [skills.react, skills.typescript], tags: [], small: false },
    { name: "Server", skills: [skills.csharp], tags: [], small: false },
  ],
  img: {
    src: new URL("../assets/projects/senso.jpg", import.meta.url).href,
    width: 1024,
    height: 768,
  },
  shotDuration: 0,
}

export const article: WorkCardData = {
  id: "tcp-article",
  type: "article",
  title:
    "Test case prioritization: A systematic review using snowballing and TCPFramework with approach combinators",
  authors: [
    { name: "Tomasz Chojnacki", href: "/" },
    { name: "Lech Madeyski", href: "https://madeyski.e-informatyka.pl" },
  ],
  keywords: ["test case prioritization", "ensemble methods"],
  date: "2026-06",
  venue: {
    name: "Information and Software Technology",
    href: "https://www.sciencedirect.com/journal/information-and-software-technology",
    details: "vol. 194, 108062",
  },
  skills: [skills.typescript],
  links: [
    {
      type: "article",
      href: "https://doi.org/10.1016/j.infsof.2026.108062",
      part: "ScienceDirect",
      polish: false,
    },
    {
      type: "preprint",
      href: "https://doi.org/10.48550/arXiv.2603.00183",
      part: "arXiv",
      polish: false,
    },
  ],
}

export const groupThesis: WorkCardData = {
  id: "senso-thesis",
  type: "thesis",
  title: "Development of a mobile application supporting elderly people and their caretakers",
  level: "bachelor",
  authors: [
    { name: "Jakub Zehner", href: "https://jzehner.dev" },
    { name: "Tomasz Chojnacki", href: "/" },
  ],
  keywords: ["mobile application", "React Native"],
  date: "2023-12",
  venue: {
    name: "Wrocław University of Science and Technology",
    href: "https://pwr.edu.pl/en",
  },
  skills: [skills.react, skills.typescript, skills.csharp],
  links: [
    { type: "thesis", href: "https://example.com/thesis.pdf", polish: true },
    { type: "project", href: "/projects#senso", polish: false },
  ],
}

export const degree: EducationCardData = {
  id: "msc",
  degree: "Master of Science",
  abbreviation: "MSc",
  field: "Applied Computer Science",
  href: "https://wit.pwr.edu.pl/en/candidates/2nd-cycle-studies/applied-computer-science",
  speciality: "Software Engineering",
  institution: {
    name: "Wrocław University of Science and Technology",
    href: "https://pwr.edu.pl/en",
  },
  faculty: {
    name: "Faculty of Information and Communication Technology",
    href: "https://wit.pwr.edu.pl/en",
  },
  start: "2024-02",
  end: "2025-07",
  grade: "5.5 (excellent)",
  awards: [
    { name: "Among top 10 best faculty graduates", years: "2025" },
    { name: "Rector's scholarship", years: "2024–2025" },
  ],
  skills: [skills.react, skills.typescript],
}
