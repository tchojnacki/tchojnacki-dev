import type { Meta, StoryObj } from "@storybook/react-vite"

import HiringDialogInner from "~/components/home/landing/HiringDialogInner"

const meta = {
  component: HiringDialogInner,
  title: "Home/HiringDialog",
  args: { open: true },
} satisfies Meta<typeof HiringDialogInner>

export default meta

type Story = StoryObj<typeof meta>

export const Open: Story = {}

export const Closed: Story = { args: { open: false } }
