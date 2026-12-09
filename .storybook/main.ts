import type { StorybookConfig } from "@storybook/react-vite"

export default {
  stories: ["../src/stories/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  framework: {
    name: "@storybook/preact-vite",
    options: {},
  },
  addons: ["@storybook/addon-themes"],
  async viteFinal(config) {
    const { mergeConfig } = await import("vite")
    const { default: tailwindcss } = await import("@tailwindcss/vite")
    return mergeConfig(config, {
      plugins: [tailwindcss()],
      resolve: {
        tsconfigPaths: true,
        alias: { react: "preact/compat", "react-dom": "preact/compat" },
      },
    })
  },
} satisfies StorybookConfig
