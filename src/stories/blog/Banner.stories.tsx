import type { Meta, StoryObj } from "@storybook/react-vite"

import BannerComponent from "~/components/blog/post/Banner"
import Link from "~/components/common/Link"

const meta = {
  component: BannerComponent,
  title: "Blog/General/Banner",
  decorators: [
    Story => (
      <div className="max-w-176">
        <Story />
      </div>
    ),
  ],
  args: {
    kind: "info",
    children: (
      <p>
        The entire code is available as the <Link href="https://gist.github.com">network.js</Link>{" "}
        Gist.
      </p>
    ),
  },
} satisfies Meta<typeof BannerComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Info: Story = {}

export const Warning: Story = {
  args: {
    kind: "warning",
    children: <p>All of the showcased metrics refer to the training data.</p>,
  },
}
