import type { Meta, StoryObj } from "@storybook/react-vite"

import AboutSectionInner from "~/components/home/AboutSectionInner"

const meta = {
  component: AboutSectionInner,
  title: "Home/AboutSection",
  args: {
    metrics: [
      { value: 10, label: "years coding" },
      { value: 24, label: "personal projects" },
      { value: 5, label: "blog posts" },
      { value: 63, label: "skills used" },
    ],
  },
} satisfies Meta<typeof AboutSectionInner>

export default meta

type Story = StoryObj<typeof meta>

export const AboutSection: Story = {}
