import { SocialPreview, socialImage, socialSize } from "@/lib/social-preview"

export const alt = "Pixels, a wlkr/ui tool for drawing pixel masks"
export const dynamic = "force-static"
export const size = socialSize
export const contentType = "image/png"

export default function Image() {
  return socialImage(<SocialPreview kind="pixels" />)
}
