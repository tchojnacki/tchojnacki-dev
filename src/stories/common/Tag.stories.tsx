import type { Meta, StoryObj } from "@storybook/react-vite"

import TagComponent from "~/components/common/Tag"

const meta = {
  component: TagComponent,
  title: "Common/Tag",
  args: { children: "Academic" },
} satisfies Meta<typeof TagComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Tag: Story = {}

export const Muted: Story = { args: { muted: true, children: "Deprecated" } }
