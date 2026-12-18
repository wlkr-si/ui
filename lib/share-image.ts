import pkg from "@/package.json"

export function shareImage(path: string, alt: string) {
  return { url: `${path}?v=${pkg.version}`, width: 1200, height: 630, type: "image/png", alt }
}

export const homeShareImage = shareImage("/opengraph-image", "wlkr/ui: Interfaces, reduced. React components and blocks you install as source.")
