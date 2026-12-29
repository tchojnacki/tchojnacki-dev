import type { Meta, StoryObj } from "@storybook/react-vite"

import PaperLinksComponent from "~/components/blog/post/PaperLinks"

const meta = {
  component: PaperLinksComponent,
  title: "Blog/Specific/PaperLinks",
  args: {
    links: [
      {
        href: "https://doi.org/10.1016/j.infsof.2026.108062",
        label: "Article",
        qualifier: "ScienceDirect",
      },
      { href: "https://doi.org/10.48550/arXiv.2603.00183", label: "Preprint", qualifier: "arXiv" },
    ],
  },
} satisfies Meta<typeof PaperLinksComponent>

export default meta

type Story = StoryObj<typeof meta>

export const PaperLinks: Story = {}
