import type { Meta, StoryObj } from "@storybook/react-vite"

import HiringDialog from "~/components/home/landing/HiringDialog"

const meta = {
  component: HiringDialog,
  title: "Home/HiringDialog",
  args: { open: true },
} satisfies Meta<typeof HiringDialog>

export default meta

type Story = StoryObj<typeof meta>

export const Open: Story = {}

export const Closed: Story = { args: { open: false } }
