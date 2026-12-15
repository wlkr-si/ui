import { QrCode } from "@/registry/wlkr/qr-code"

/** QR code at each size and with a quiet zone, for the System page. */
export default function QrCodeBoard() {
  return <>
    <div className="sys-board-row"><code>size</code><div>
      {[64, 96, 160].map(size => <QrCode key={size} value="https://ui.wlkr.si" size={size} />)}
    </div></div>
    <div className="sys-board-row"><code>quiet</code><div><QrCode value="https://ui.wlkr.si" size={96} quiet={4} /></div></div>
    <div className="sys-board-row"><code>long value</code><div><QrCode value="https://ui.wlkr.si/components/qr-code?theme=dark&size=160&quiet=4&from=system-board" size={160} /></div></div>
  </>
}
