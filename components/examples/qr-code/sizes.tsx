import { QrCode } from "@/registry/wlkr/qr-code"

export default function QrCodeSizes() {
  return <div className="flex items-end gap-[var(--wlkr-space-6)]">
    <QrCode value="https://ui.wlkr.si" size={64} />
    <QrCode value="https://ui.wlkr.si" size={96} />
    <QrCode value="https://ui.wlkr.si" size={160} />
  </div>
}
