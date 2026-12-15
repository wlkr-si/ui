import { QrCode } from "@/registry/wlkr/qr-code"

export default function QrCodeQuiet() {
  return <QrCode value="https://ui.wlkr.si/installation" quiet={4} label="Open the installation guide on your phone" />
}
