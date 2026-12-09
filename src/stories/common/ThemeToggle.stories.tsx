import type { Meta, StoryObj } from "@storybook/react-vite"

import ThemeToggleComponent from "~/components/common/nav/ThemeToggle"

const meta = {
  component: ThemeToggleComponent,
  title: "Common/ThemeToggle",
} satisfies Meta<typeof ThemeToggleComponent>

export default meta

type Story = StoryObj<typeof meta>

export const ThemeToggle: Story = {}
