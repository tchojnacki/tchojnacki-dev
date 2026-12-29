export interface Coworker {
  name: string
  href: string
}

export const coworkers: Partial<Record<string, Coworker>> = {
  "tomasz-chojnacki": { name: "Tomasz Chojnacki", href: "/" },
  "lech-madeyski": { name: "Lech Madeyski", href: "https://madeyski.e-informatyka.pl" },
  "jakub-zehner": { name: "Jakub Zehner", href: "https://jzehner.dev" },
  "jakub-czerwinski": { name: "Jakub Czerwiński", href: "https://github.com/kubaczerwinski77" },
  "kamil-ciaglo": { name: "Kamil Ciągło", href: "https://github.com/Daxin18" },
}
