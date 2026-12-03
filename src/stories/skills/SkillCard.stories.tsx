import type { Meta, StoryObj } from "@storybook/react-vite"

import SkillCardComponent from "~/components/skills/SkillCard"

import { skills } from "../fixtures"

const meta = {
  component: SkillCardComponent,
  title: "Skills/SkillCard",
  decorators: [
    Story => (
      <ul className="flex">
        <Story />
      </ul>
    ),
  ],
  args: { skill: skills.typescript },
} satisfies Meta<typeof SkillCardComponent>

export default meta

type Story = StoryObj<typeof meta>

export const SkillCard: Story = {}
