export interface PeerReview {
  journal: { name: string; href: string }
  publishers: { name: string; href: string }[]
  date: string
  keywords: string[]
}

const ist = {
  journal: {
    name: "Information and Software Technology",
    href: "https://www.sciencedirect.com/journal/information-and-software-technology",
  },
  publishers: [{ name: "Elsevier", href: "https://www.elsevier.com" }],
}

const eisej = {
  journal: {
    name: "e-Informatica Software Engineering Journal",
    href: "https://www.e-informatyka.pl/einformatica",
  },
  publishers: [
    {
      name: "Polish Academy of Sciences",
      href: "https://pan.pl/en",
    },
    { name: "Wrocław University of Science and Technology", href: "https://pwr.edu.pl/en" },
  ],
}

export const peerReviews: PeerReview[] = [
  {
    ...eisej,
    date: "2026-12",
    keywords: [
      "human-computer interaction",
      "systematic reviews",
      "software quality",
      "artificial intelligence",
      "software testing",
      "analysis and verification",
    ],
  },
  {
    ...eisej,
    date: "2026-05",
    keywords: [
      "software testing",
      "analysis and verification",
      "software reuse",
      "software requirement engineering",
      "software quality",
    ],
  },
  {
    ...ist,
    date: "2026-01",
    keywords: [
      "code smells",
      "static analysis",
      "machine learning",
      "deep learning",
      "software quality",
    ],
  },
]
