import type { Meta, StoryObj } from "@storybook/react-vite"

import { cardTypography } from "~/components/research/cardTypography"
import EducationCardComponent from "~/components/research/EducationCard"

import { degree } from "../fixtures"

const meta = {
  component: EducationCardComponent,
  title: "Research/EducationCard",
  decorators: [
    Story => (
      <ul className="max-w-6xl">
        <Story />
      </ul>
    ),
  ],
  args: {
    heading: 3,
    education: degree,
    children: (
      <cardTypography.ul>
        <li>Applied machine learning to optimize code review and testing processes.</li>
        <li>
          Wrote a thesis on test case prioritization, contemplating its theoretical and practical
          use.
        </li>
      </cardTypography.ul>
    ),
  },
} satisfies Meta<typeof EducationCardComponent>

export default meta

type Story = StoryObj<typeof meta>

export const EducationCard: Story = {}
