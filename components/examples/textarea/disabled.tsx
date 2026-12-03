import { Textarea } from "@/registry/wlkr/textarea"

export default function TextareaDisabled() {
  return <Textarea className="w-full max-w-sm" aria-label="Delivery instructions" defaultValue="Leave at reception." disabled />
}
