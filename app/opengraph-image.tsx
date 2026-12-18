import { SocialPreview, socialImage, socialSize } from "@/lib/social-preview"

export const alt = "wlkr/ui: Interfaces, reduced. React components and blocks you install as source."
export const dynamic = "force-static"
export const size = socialSize
export const contentType = "image/png"

export default function Image() {
  return socialImage(<SocialPreview kind="home" />)
}
