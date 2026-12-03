import { AppHeader, AppHeaderAccount } from "@/registry/wlkr/app-header"

export default function AppHeaderMinimal() {
  return <AppHeader home={{ label: "Northline", href: "#" }} account={<AppHeaderAccount name="Avery Quinn" />} />
}
