import type { Meta, StoryObj } from "@storybook/react-vite"

import TagLinkComponent from "~/components/blog/list/TagLink"

const meta = {
  component: TagLinkComponent,
  title: "Blog/List/TagLink",
  args: { tag: "advent-of-code", count: 3 },
} satisfies Meta<typeof TagLinkComponent>

export default meta

type Story = StoryObj<typeof meta>

export const TagLink: Story = {}
