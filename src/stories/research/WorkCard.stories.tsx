import type { Meta, StoryObj } from "@storybook/react-vite"

import { cardTypography } from "~/components/research/cardTypography"
import WorkCardComponent from "~/components/research/WorkCard"

import { article, groupThesis } from "../fixtures"

const meta = {
  component: WorkCardComponent,
  title: "Research/WorkCard",
  decorators: [
    Story => (
      <ul className="max-w-6xl">
        <Story />
      </ul>
    ),
  ],
  args: {
    heading: 3,
    work: article,
    children: (
      <cardTypography.p>
        <strong className="font-semibold text-fg">Context:</strong> Test case prioritization (TCP)
        is a technique widely used by software development organizations to accelerate regression
        testing.
      </cardTypography.p>
    ),
  },
} satisfies Meta<typeof WorkCardComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Article: Story = {}

export const GroupThesis: Story = { args: { work: groupThesis } }
