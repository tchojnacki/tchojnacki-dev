import type { Meta, StoryObj } from "@storybook/react-vite"

import PostEntryComponent from "~/components/blog/list/PostEntry"

import { post } from "../fixtures"

const meta = {
  component: PostEntryComponent,
  title: "Blog/List/PostEntry",
  decorators: [
    Story => (
      <div className="max-w-6xl px-4">
        <Story />
      </div>
    ),
  ],
  args: { heading: 3, post },
} satisfies Meta<typeof PostEntryComponent>

export default meta

type Story = StoryObj<typeof meta>

export const PostEntry: Story = {}
