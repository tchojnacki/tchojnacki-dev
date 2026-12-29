import type { Meta, StoryObj } from "@storybook/react-vite"

import PeerReviewListComponent from "~/components/research/PeerReviewList"
import { peerReviews } from "~/consts/peerReviews"

const meta = {
  component: PeerReviewListComponent,
  title: "Research/PeerReviewList",
  args: { heading: 3, reviews: peerReviews },
} satisfies Meta<typeof PeerReviewListComponent>

export default meta

type Story = StoryObj<typeof meta>

export const WithoutKeywords: Story = {
  args: { reviews: peerReviews.map(review => ({ ...review, keywords: [] })) },
}

export const WithKeywords: Story = {}
