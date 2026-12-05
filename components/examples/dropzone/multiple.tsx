import { Dropzone } from "@/registry/wlkr/dropzone"

export default function Example() {
  return <Dropzone multiple accept=".pdf,.csv" label="Drop this month's invoices here or" />
}
