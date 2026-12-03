import type { Meta, StoryObj } from "@storybook/react-vite"

import HiringBannerComponent from "~/components/blog/template/HiringBanner"
import { email, linkedin, resume } from "~/consts/socials"

const meta = {
  component: HiringBannerComponent,
  title: "Blog/Template/HiringBanner",
  args: { openToWork: false, statement: [] },
  decorators: [
    Story => (
      <div className="max-w-176">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HiringBannerComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Disclaimer: Story = {}

export const OpenToWork: Story = {
  args: {
    openToWork: true,
    statement: [
      {
        t: "I am looking for a new role as a mid-level front-end or full-stack engineer, ideally remote from Poland (UTC+1) or hybrid near Wrocław. If my work looks like a good fit for your team, I would love to hear from you. Feel free to ",
      },
      { t: "check out my resume", a: resume.href },
      { t: ", " },
      {
        t: "send me an email",
        a: `${email.href}?subject=${encodeURIComponent("Quick chat?")}`,
      },
      { t: ", or " },
      { t: "connect with me on LinkedIn", a: linkedin.href },
      { t: "." },
    ],
  },
}
