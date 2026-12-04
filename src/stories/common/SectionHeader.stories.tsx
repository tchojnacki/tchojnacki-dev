import type { Meta, StoryObj } from "@storybook/react-vite"

import SectionHeaderComponent from "~/components/common/SectionHeader"

const meta = {
  component: SectionHeaderComponent,
  title: "Common/SectionHeader",
  args: { id: "featured-posts", title: "Featured posts" },
} satisfies Meta<typeof SectionHeaderComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Plain: Story = {}

export const WithViewAll: Story = {
  args: { viewAll: { href: "/blog", label: "View all posts" } },
}
