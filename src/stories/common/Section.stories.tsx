import type { Meta, StoryObj } from "@storybook/react-vite"

import SectionComponent from "~/components/common/Section"
import SectionHeader from "~/components/common/SectionHeader"

const meta = {
  component: SectionComponent,
  title: "Common/Section",
  args: {
    id: "featured-projects",
    children: (
      <>
        <SectionHeader
          id="featured-projects"
          title="Featured projects"
          viewAll={{ href: "/projects", label: "View all projects" }}
        />
        <p className="mt-4 text-fg-muted">
          Personal, academic and freelance software I have built.
        </p>
      </>
    ),
  },
} satisfies Meta<typeof SectionComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Section: Story = {}

export const Band: Story = { args: { band: true } }
