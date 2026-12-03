import type { Meta, StoryObj } from "@storybook/react-vite"

import CiteComponent from "~/components/blog/post/Cite"

const meta = {
  component: CiteComponent,
  title: "Blog/General/Cite",
  decorators: [
    Story => (
      <p className="max-w-176 leading-7 text-fg-muted">
        This can be beneficial even if the image is scaled using CSS
        <Story />.
      </p>
    ),
  ],
  args: { ordinal: 3 },
} satisfies Meta<typeof CiteComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Single: Story = {}

export const Multiple: Story = { args: { ordinal: [1, 2] } }
