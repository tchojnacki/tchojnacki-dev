import type { Meta, StoryObj } from "@storybook/react-vite"

import SkillChipComponent from "~/components/skills/SkillChip"

import { skills } from "../fixtures"

const meta = {
  component: SkillChipComponent,
  title: "Skills/SkillChip",
  args: { skill: skills.react },
} satisfies Meta<typeof SkillChipComponent>

export default meta

type Story = StoryObj<typeof meta>

export const SkillChip: Story = {}
