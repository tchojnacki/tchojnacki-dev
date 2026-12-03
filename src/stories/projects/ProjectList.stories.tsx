import type { Meta, StoryObj } from "@storybook/react-vite"

import ProjectListInner from "~/components/projects/ProjectListInner"

import { tallProject, wideProject } from "../fixtures"

const meta = {
  component: ProjectListInner,
  title: "Projects/ProjectList",
  decorators: [
    Story => (
      <div className="max-w-6xl">
        <Story />
      </div>
    ),
  ],
  args: { heading: 3, projects: [tallProject, wideProject] },
} satisfies Meta<typeof ProjectListInner>

export default meta

type Story = StoryObj<typeof meta>

export const ProjectList: Story = {}
