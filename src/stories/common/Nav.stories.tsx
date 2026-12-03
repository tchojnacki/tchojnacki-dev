import type { Meta, StoryObj } from "@storybook/react-vite"

import NavInner from "~/components/common/nav/NavInner"
import { routes } from "~/consts/routes"

const meta = {
  component: NavInner,
  title: "Common/Nav",
  args: {
    links: [routes.about, routes.projects, routes.blog].map(link => ({
      ...link,
      current: link.href === "/blog",
    })),
  },
} satisfies Meta<typeof NavInner>

export default meta

type Story = StoryObj<typeof meta>

export const Nav: Story = {}

export const MobileMenuOpen: Story = {
  globals: { viewport: { value: "mobile1" } },
  play: ({ canvasElement }) => {
    canvasElement.querySelector("[data-menu-toggle]")?.setAttribute("aria-expanded", "true")
    canvasElement.querySelector("#mobile-menu")?.removeAttribute("hidden")
  },
}
