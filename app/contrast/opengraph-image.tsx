import { SocialPreview, socialImage, socialSize } from "@/lib/social-preview"

export const alt = "Contrast, a wlkr/ui tool for checking colour contrast"
export const dynamic = "force-static"
export const size = socialSize
export const contentType = "image/png"

export default function Image() {
  return socialImage(<SocialPreview kind="contrast" />)
}
