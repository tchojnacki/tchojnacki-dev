import sharp from "sharp"

const WIDTH = 16
const HEIGHT = 12

const cache = new Map<string, Promise<string>>()

async function computePlaceholder(path: string): Promise<string> {
  const png = await sharp(path)
    .resize(WIDTH, HEIGHT, { fit: "cover", position: "top" })
    .blur(1)
    .png()
    .toBuffer()
  return `data:image/png;base64,${png.toString("base64")}`
}

export async function getBlurPlaceholder(image: ImageMetadata): Promise<string> {
  const { fsPath } = image as ImageMetadata & { fsPath?: string }
  if (fsPath === undefined) throw new Error(`No source path for image ${image.src}`)
  let placeholder = cache.get(fsPath)
  if (!placeholder) {
    placeholder = computePlaceholder(fsPath)
    cache.set(fsPath, placeholder)
  }
  return placeholder
}
