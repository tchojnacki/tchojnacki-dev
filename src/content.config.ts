import { glob } from "astro/loaders"
import { z } from "astro/zod"
import { defineCollection, reference } from "astro:content"

const yearMonth = z.string().regex(/^\d{4}-\d{2}$/)

const projectTag = z.enum(["personal", "academic", "freelance", "bootcamp", "group", "deprecated"])

const projects = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      description: z.string(),
      image: image(),
      tags: z.array(projectTag),
      links: z.array(
        z.object({
          type: z.enum([
            "repository",
            "livedemo",
            "documentation",
            "download",
            "thesis",
            "blogpost",
          ]),
          href: z.string(),
          part: z.string().optional(),
          polish: z.boolean().default(false),
        }),
      ),
      parts: z.array(
        z.object({
          name: z.string(),
          skillIds: z.array(reference("skills")),
          tags: z.array(projectTag).optional(),
          small: z.boolean().default(false),
        }),
      ),
    }),
})

const skills = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/skills" }),
  schema: z.intersection(
    z.union([
      z.object({
        icon: z.string(),
        name: z.string().optional(),
      }),
      z.object({
        name: z.string(),
      }),
    ]),
    z.object({
      description: z.string(),
    }),
  ),
})

const posts = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    date: z.date(),
    abstract: z.string(),
    skills: z.array(reference("skills")),
    tags: z.array(z.string().regex(/^[a-z-]+$/)),
  }),
})

const works = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/works" }),
  schema: z.object({
    type: z.enum(["article", "preprint", "thesis"]),
    level: z.enum(["master", "bachelor"]).optional(),
    title: z.string(),
    authors: z.array(z.string()),
    keywords: z.array(z.string()),
    date: yearMonth,
    bibtex: z.string().optional(),
    venue: z.object({
      name: z.string(),
      href: z.string().optional(),
      details: z.string().optional(),
    }),
    skills: z.array(reference("skills")),
    links: z.array(
      z.object({
        type: z.enum(["article", "preprint", "thesis", "project", "repository", "blogpost"]),
        href: z.string(),
        part: z.string().optional(),
        polish: z.boolean().default(false),
      }),
    ),
  }),
})

const education = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/education" }),
  schema: z.object({
    degree: z.string(),
    abbreviation: z.string(),
    field: z.string(),
    href: z.string(),
    speciality: z.string().optional(),
    institution: z.object({ name: z.string(), href: z.string() }),
    faculty: z.object({ name: z.string(), href: z.string() }),
    start: yearMonth,
    end: yearMonth.optional(),
    grade: z.string().optional(),
    awards: z.array(
      z.object({ name: z.string(), years: z.string().optional(), href: z.string().optional() }),
    ),
    skills: z.array(reference("skills")),
  }),
})

export const collections = { projects, skills, posts, works, education }
