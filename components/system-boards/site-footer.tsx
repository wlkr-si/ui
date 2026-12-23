import SiteFooterDefault from "@/components/examples/site-footer/default"
import SiteFooterProject from "@/components/examples/site-footer/project"

export default function SiteFooterBoard() {
  return <>
    <div className="sys-board-row"><code>default</code><div><SiteFooterDefault /></div></div>
    <div className="sys-board-row"><code>project</code><div><SiteFooterProject /></div></div>
  </>
}
