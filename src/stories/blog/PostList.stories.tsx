import type { Meta, StoryObj } from "@storybook/react-vite"

import PostListInner from "~/components/blog/list/PostListInner"

import { post, secondPost } from "../fixtures"

const meta = {
  component: PostListInner,
  title: "Blog/List/PostList",
  decorators: [
    Story => (
      <div className="max-w-6xl px-4">
        <Story />
      </div>
    ),
  ],
  args: { heading: 3, posts: [secondPost, post] },
} satisfies Meta<typeof PostListInner>

export default meta

type Story = StoryObj<typeof meta>

export const PostList: Story = {}
