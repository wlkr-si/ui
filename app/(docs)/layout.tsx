import { getDocsGroups } from "@/lib/docs-nav"
import { DocsSidebar } from "@/components/docs/sidebar"
import { SiteFooter, SiteHeader } from "@/components/site-chrome"

export default async function DocsLayout({ children }: { children: React.ReactNode }) {
  const groups = await getDocsGroups()
  return <>
    <a href="#content" className="sr-only focus:not-sr-only">Skip to content</a>
    <SiteHeader searchHotkey={false} />
    <div className="site shell">
      <div className="docs">
        <DocsSidebar groups={groups} />
        <main id="content" className="docs-main" tabIndex={-1}>{children}</main>
      </div>
    </div>
    <SiteFooter />
  </>
}
