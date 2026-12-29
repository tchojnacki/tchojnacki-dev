# [tchojnacki.dev](https://tchojnacki.dev) – a personal website 🧑‍💻

<p align="justify">
<strong>tchojnacki.dev</strong> is a modern personal portfolio and blog that highlights my projects, skills, and social links. It features interactive blog posts, a responsive design with multiple themes, and fast-loading pages. It receives around 50-100 unique monthly visitors (mainly from Google) through SEO-optimized and engaging content and has been maintained and actively updated since 2021. Furthermore, it achieves top-tier performance, with 100s across Google PageSpeed Insights and a 100 RES in Vercel Speed Insights. The main technologies used in the website comprise Astro, Preact, TypeScript, and Tailwind CSS. Additionally, a custom blog framework built on top of MDX enables the creation of interactive posts on various technical topics.
</p>

<div align="center">

[![vercel](https://img.shields.io/github/deployments/tchojnacki/tchojnacki-dev/Production?label=vercel&logo=vercel)](https://tchojnacki.dev)
[![checks](https://img.shields.io/github/checks-status/tchojnacki/tchojnacki-dev/main)](https://github.com/tchojnacki/tchojnacki-dev/actions)
[![codecov](https://codecov.io/gh/tchojnacki/tchojnacki-dev/branch/main/graph/badge.svg?token=XUHWAY4YYO)](https://codecov.io/gh/tchojnacki/tchojnacki-dev)
[![issues](https://img.shields.io/github/issues/tchojnacki/tchojnacki-dev)](https://github.com/tchojnacki/tchojnacki-dev/issues)

![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=fff)
![Preact](https://img.shields.io/badge/Preact-673AB8?logo=preact&logoColor=fff)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-%2338B2AC.svg?logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff)
![MDX](https://img.shields.io/badge/MDX-1B1F24?logo=mdx&logoColor=fff)

</div>

![The landing page of the website.](./public/static/open-graph.png)

## Technology 🔧

- **Core:** Astro, Preact, TypeScript
- **Design:** Tailwind CSS, Tabler Icons, Simple Icons, Figma
- **Blog:** MDX, Expressive Code, KaTeX, Nano Stores
- **Utilities:** es-toolkit, clsx, tailwind-merge
- **Tooling:** Node.js, pnpm, Vite, Git
- **Code quality:** ESLint, typescript-eslint, Oxfmt, Vitest, Storybook
- **Git hooks:** Lefthook, commitlint
- **CI/CD:** GitHub Actions, Codecov
- **Platforms:** Vercel, Porkbun

## Repository 🗃️

- [/.github](./.github) - GitHub Actions workflows and Codecov configuration
- [/src](./src) - project source code
  - [/assets](./src/assets) - emojis, images, and other bundled assets
  - [/components](./src/components) - reusable UI components
  - [/consts](./src/consts) - various configuration flags used across the project
  - [/content](./src/content) - Astro content definitions
    - [/education](./src/content/education) - degrees with grades, awards, and highlights
    - [/posts](./src/content/posts) - blog posts written in MDX
    - [/projects](./src/content/projects) - projects from my portfolio
    - [/skills](./src/content/skills) - short technology definitions
    - [/works](./src/content/works) - publications and theses, with abstracts written in MDX
  - [/hooks](./src/hooks) - custom, reusable Preact hooks
  - [/layouts](./src/layouts) - page layouts
  - [/lib](./src/lib) - domain logic and utilities
  - [/pages](./src/pages) - routes used by Astro for static site generation
- [/CONTRIBUTING.md](./CONTRIBUTING.md) - guidelines for external contributors
- [/SECURITY.md](./SECURITY.md) - security vulnerability reporting policy

## Validation 🧪

### Checks 🔍

Check formatting, linting, and types (including Astro components) without modifying any files:

```bash
pnpm check
```

Apply lint autofixes and formatting:

```bash
pnpm check:fix
```

### Testing 🧫

Enter the following command:

```bash
pnpm test
```

Test results will be printed alongside a coverage report. Note that only the logic is tested - there are no visual tests.

### Hooks 🪝

Git hooks are installed automatically by Lefthook on `pnpm install`. The pre-commit hook checks staged files with oxfmt and ESLint (without modifying them), and the commit-msg hook validates the message with commitlint (see [CONTRIBUTING.md](./CONTRIBUTING.md)).

Checks, build, and tests are also run as part of the CI/CD process on every pull request.

## Deployment 🚀

### Production 🌐

The website is available online at [tchojnacki.dev](https://tchojnacki.dev), deployed through [Vercel](https://vercel.com/home).

### Development 🏗

Run the development server:

```bash
pnpm dev
```

Open [http://localhost:4321](http://localhost:4321) with your browser to see the result.

You can build the project and preview an optimized version using:

```bash
pnpm build
pnpm preview
```

## Storybook 📚

Storybook documents the components written in Preact (due to [technical limitations](https://github.com/storybookjs/storybook/issues/18356), Astro components cannot be documented). To run Storybook locally, use:

```bash
pnpm storybook
```

![Storybook showing the mobile navigation menu.](./.github/storybook.png)
