import { Dropzone } from "@/registry/wlkr/dropzone"

export default function Example() {
  return <Dropzone multiple accept=".png,.jpg,.jpeg,.pdf" maxSize={5 * 1024 * 1024} hint="PNG, JPG or PDF up to 5 MB each" />
}
