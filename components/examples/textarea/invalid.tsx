import { Textarea } from "@/registry/wlkr/textarea"

export default function TextareaInvalid() {
  return <Textarea className="w-full max-w-sm" aria-label="Delivery instructions" aria-invalid required />
}
