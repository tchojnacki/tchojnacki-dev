import type { Meta, StoryObj } from "@storybook/react-vite"

import ThemeToggleInner from "~/components/common/nav/ThemeToggleInner"

const meta = {
  component: ThemeToggleInner,
  title: "Common/ThemeToggle",
} satisfies Meta<typeof ThemeToggleInner>

export default meta

type Story = StoryObj<typeof meta>

export const ThemeToggle: Story = {}
