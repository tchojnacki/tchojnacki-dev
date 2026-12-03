import type { Meta, StoryObj } from "@storybook/react-vite"

import { typography } from "~/components/blog/template/typography"

const {
  h1: H1,
  h2: H2,
  p: P,
  a: A,
  strong: Strong,
  code: Code,
  blockquote: Blockquote,
  ul: Ul,
  ol: Ol,
} = typography

const meta = {
  title: "Blog/Template/Typography",
  decorators: [
    Story => (
      <div className="max-w-176">
        <Story />
      </div>
    ),
  ],
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const Typography: Story = {
  render: () => (
    <>
      <H1 id="image-formats">Image formats</H1>
      <P>
        Use <Strong>modern formats</Strong> such as <Code>webp</Code> or <Code>avif</Code>, which
        are <A href="https://caniuse.com/avif">widely supported</A> and produce smaller files.
      </P>
      <H2 id="explicit-dimensions">Explicit dimensions</H2>
      <Blockquote>
        <P>Explicit dimensions do not speed up the loading of the image itself.</P>
      </Blockquote>
      <Ul>
        <li>Set the width and height attributes.</li>
        <li>Lazy-load images below the fold.</li>
      </Ul>
      <Ol>
        <li>Resize the image.</li>
        <li>Convert it to a modern format.</li>
      </Ol>
    </>
  ),
}
