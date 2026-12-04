import type { Meta, StoryObj } from "@storybook/react-vite"

import SourcesComponent from "~/components/blog/post/Sources"

const meta = {
  component: SourcesComponent,
  title: "Blog/General/Sources",
  decorators: [
    Story => (
      <div className="max-w-176">
        <Story />
      </div>
    ),
  ],
  args: {
    sources: [
      { title: "Gleam programming language", href: "https://gleam.run" },
      { title: "Advent of Code", href: "https://adventofcode.com" },
    ],
  },
} satisfies Meta<typeof SourcesComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Sources: Story = {}
