export type Theme = "dark" | "light"

const STORAGE_KEY = "theme"

export function applyTheme(theme: Theme) {
  const dark = theme === "dark"
  document.documentElement.classList.toggle("dark", dark)
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", dark ? "#0c0f11" : "#ffffff")
  for (const icon of document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]')) {
    icon.href = icon.href.replace(/favicon(-light)?/, dark ? "favicon" : "favicon-light")
  }
}

export function toggleTheme() {
  const next: Theme = document.documentElement.classList.contains("dark") ? "light" : "dark"
  applyTheme(next)
  localStorage.setItem(STORAGE_KEY, next)
}

// inlined in <head> to apply the stored theme before first paint
export const themeScript = `(${applyTheme.toString()})(localStorage.getItem(${JSON.stringify(STORAGE_KEY)}) === "light" ? "light" : "dark")`
