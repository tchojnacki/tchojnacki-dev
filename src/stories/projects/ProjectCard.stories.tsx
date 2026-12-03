import type { Meta, StoryObj } from "@storybook/react-vite"

import ProjectCardComponent from "~/components/projects/ProjectCard"

import { tallProject, wideProject } from "../fixtures"

const meta = {
  component: ProjectCardComponent,
  title: "Projects/ProjectCard",
  decorators: [
    Story => (
      <ul className="max-w-6xl">
        <Story />
      </ul>
    ),
  ],
  args: { heading: 3, project: tallProject },
} satisfies Meta<typeof ProjectCardComponent>

export default meta

type Story = StoryObj<typeof meta>

export const TallCapture: Story = {}

export const FourByThreeCapture: Story = { args: { project: wideProject } }

export const Deprecated: Story = {
  args: { project: { ...tallProject, tags: ["personal", "deprecated"] } },
}
