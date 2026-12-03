import type { Meta, StoryObj } from "@storybook/react-vite"

import FooterComponent from "~/components/common/Footer"

const meta = {
  component: FooterComponent,
  title: "Common/Footer",
  args: { year: 2026 },
} satisfies Meta<typeof FooterComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Footer: Story = {}
