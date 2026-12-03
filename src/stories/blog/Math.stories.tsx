import type { Meta, StoryObj } from "@storybook/react-vite"

import MathComponent from "~/components/blog/post/Math"

import "katex/dist/katex.min.css"

const meta = {
  component: MathComponent,
  title: "Blog/General/Math",
  decorators: [
    Story => (
      <div className="max-w-176 leading-7 text-fg-muted">
        <Story />
      </div>
    ),
  ],
  args: { latex: String.raw`\frac{\partial y}{\partial p} = 1` },
} satisfies Meta<typeof MathComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Inline: Story = {}

export const Block: Story = {
  args: {
    block: true,
    latex: String.raw`\frac{\partial y}{\partial x} = \frac{\partial y}{\partial w_1}\frac{\partial w_1}{\partial x} = \frac{\partial y}{\partial w_1}\frac{\partial w_1}{\partial w_2}\frac{\partial w_2}{\partial x} = \dots`,
  },
}
