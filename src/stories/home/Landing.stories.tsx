import type { Meta, StoryObj } from "@storybook/react-vite"

import HiringDialogInner from "~/components/home/landing/HiringDialogInner"
import LandingInner from "~/components/home/landing/LandingInner"
import TechSphere from "~/components/home/landing/TechSphere"

const meta = {
  component: LandingInner,
  title: "Home/Landing",
  args: {
    sphere: (
      <TechSphere skillNames={["React", "TypeScript", "Python", "Rust", "NestJS", "Astro"]} />
    ),
  },
} satisfies Meta<typeof LandingInner>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const OpenToWork: Story = { args: { openToWork: true, hiring: <HiringDialogInner /> } }
