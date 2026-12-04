import type { Meta, StoryObj } from "@storybook/react-vite"

import PostFooterInner from "~/components/blog/template/PostFooterInner"

import { post } from "../fixtures"

const meta = {
  component: PostFooterInner,
  title: "Blog/Template/PostFooter",
  args: { id: post.id, url: `https://tchojnacki.dev/blog/${post.id}` },
} satisfies Meta<typeof PostFooterInner>

export default meta

type Story = StoryObj<typeof meta>

export const PostFooter: Story = {}
