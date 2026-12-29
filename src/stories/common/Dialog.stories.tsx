import type { Meta, StoryObj } from "@storybook/react-vite"

import DialogComponent from "~/components/common/Dialog"
import { buttonClass } from "~/lib/button"

const meta = {
  component: DialogComponent,
  title: "Common/Dialog",
  args: {
    titleId: "dialog-title",
    title: "Dialog title",
    open: true,
    children: <p className="px-6 py-5 leading-7 text-fg-muted">Dialog content.</p>,
    footer: (
      <button type="button" className={buttonClass({ variant: "primary" })}>
        Confirm
      </button>
    ),
  },
} satisfies Meta<typeof DialogComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Dialog: Story = {}

export const WithoutFooter: Story = { args: { footer: undefined } }
