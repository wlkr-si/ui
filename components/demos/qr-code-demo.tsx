import { QrCode } from "@/registry/wlkr/qr-code"

export function QrCodeDemo() {
  return <div className="flex justify-center">
    <QrCode value="https://ui.wlkr.si" />
  </div>
}
