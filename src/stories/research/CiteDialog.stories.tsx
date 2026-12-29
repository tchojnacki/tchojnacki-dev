import type { Meta, StoryObj } from "@storybook/react-vite"

import CiteDialog from "~/components/research/CiteDialog"

const meta = {
  component: CiteDialog,
  title: "Research/CiteDialog",
  args: {
    id: "tcp-thesis",
    children: (
      <pre className="overflow-x-auto text-sm">{`@mastersthesis{chojnacki2025tcp,
  title  = {Test case prioritization},
  author = {Chojnacki, Tomasz},
  year   = {2025}
}`}</pre>
    ),
    open: true,
  },
} satisfies Meta<typeof CiteDialog>

export default meta

type Story = StoryObj<typeof meta>

export const Open: Story = {}

export const Closed: Story = { args: { open: false } }
