import { Textarea } from "@/registry/wlkr/textarea"

export default function TextareaReadOnly() {
  return <Textarea className="w-full max-w-sm" aria-label="Delivery instructions" defaultValue="Leave at reception." readOnly />
}
