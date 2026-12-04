import { withThemeByClassName } from "@storybook/addon-themes"
import type { Preview } from "@storybook/react-vite"

import "../src/global.css"
import "./storybook.css"

export default {
  decorators: [
    withThemeByClassName({
      themes: {
        light: "bg-canvas text-fg",
        dark: "dark bg-canvas text-fg",
      },
      defaultTheme: "dark",
    }),
  ],
  parameters: {
    backgrounds: { disabled: true },
    controls: { disableSaveFromUI: true },
  },
} satisfies Preview
