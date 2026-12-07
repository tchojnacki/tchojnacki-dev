import { fileURLToPath } from "node:url"
import { describe, expect, it } from "vitest"

import { getBlurPlaceholder } from "./placeholder"

const image = {
  src: "/senso.jpg",
  width: 1024,
  height: 768,
  format: "jpg",
  fsPath: fileURLToPath(new URL("../assets/projects/senso.jpg", import.meta.url)),
} as ImageMetadata

describe(getBlurPlaceholder, () => {
  it("returns a PNG data URL", async () => {
    await expect(getBlurPlaceholder(image)).resolves.toMatch(/^data:image\/png;base64,/)
  })

  it("returns the same placeholder for repeated calls", async () => {
    expect(await getBlurPlaceholder(image)).toBe(await getBlurPlaceholder(image))
  })

  it("rejects when the source path is missing", async () => {
    await expect(
      getBlurPlaceholder({ ...image, fsPath: undefined } as ImageMetadata),
    ).rejects.toThrow()
  })
})
