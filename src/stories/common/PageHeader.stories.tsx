import type { Meta, StoryObj } from "@storybook/react-vite"

import PageHeaderComponent from "~/components/common/PageHeader"
import SkillIcon from "~/components/skills/SkillIcon"

import { skills } from "../fixtures"

const meta = {
  component: PageHeaderComponent,
  title: "Common/PageHeader",
  args: { title: "Projects", lead: "Personal, academic and freelance software I have built." },
} satisfies Meta<typeof PageHeaderComponent>

export default meta

type Story = StoryObj<typeof meta>

export const WithLead: Story = {}

export const WithIconTitle: Story = {
  args: {
    title: "React",
    lead: skills.react.name,
    titleContent: (
      <span className="flex items-center gap-4">
        <SkillIcon skill={skills.react} className="size-10 shrink-0" decoration />
        React
      </span>
    ),
  },
}
