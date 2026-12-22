import SiteFooterDefault from "@/components/examples/site-footer/default"
import SiteFooterLinks from "@/components/examples/site-footer/links"

export default function SiteFooterBoard() {
  return <>
    <div className="sys-board-row"><code>default</code><div><SiteFooterDefault /></div></div>
    <div className="sys-board-row"><code>links</code><div><SiteFooterLinks /></div></div>
  </>
}
