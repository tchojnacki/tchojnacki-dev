import type { Meta, StoryObj } from "@storybook/react-vite"

import SkillCardWrapperInner from "~/components/skills/SkillCardWrapperInner"

import { skills } from "../fixtures"

const meta = {
  component: SkillCardWrapperInner,
  title: "Skills/SkillCardWrapper",
  args: { skills: Object.values(skills) },
} satisfies Meta<typeof SkillCardWrapperInner>

export default meta

type Story = StoryObj<typeof meta>

export const Tiles: Story = {}
