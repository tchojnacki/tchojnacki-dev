import type { Meta, StoryObj } from "@storybook/react-vite"

import PostHeaderComponent from "~/components/blog/template/PostHeader"

import { post } from "../fixtures"

const meta = {
  component: PostHeaderComponent,
  title: "Blog/Template/PostHeader",
  args: {
    title: post.title,
    author: "Tomasz Chojnacki",
    date: post.date,
    readingTime: post.readingTime,
    tags: post.tags.map(tag => ({ tag, href: `/tags/${tag}` })),
  },
} satisfies Meta<typeof PostHeaderComponent>

export default meta

type Story = StoryObj<typeof meta>

export const PostHeader: Story = {}
