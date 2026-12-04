import { siNestjs, siReact, siTypescript } from "simple-icons"

import type { PostEntryData } from "~/components/blog/list/PostEntry"
import type { ProjectCardData } from "~/components/projects/ProjectCard"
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
    { type: "thesis", href: "https://example.com/thesis.pdf", polish: true },
    { type: "repository", href: "https://github.com/tchojnacki", part: "Mobile", polish: false },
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
