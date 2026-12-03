"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Card } from "@/registry/wlkr/card"
import { ScaledFrame, useAvailableWidth, usePreviewTheme } from "./scaled-frame"
import styles from "./template-card.module.css"

/** One template on the index: the live page in miniature over its name. The whole card is the link. */
export function TemplateCard({ slug, name }: { slug: string; name: string }) {
  const [viewport, available] = useAvailableWidth()
  const theme = usePreviewTheme()

  return <Card className={styles.card}>
    <div ref={viewport} className={styles.picture}>
      <ScaledFrame decorative title={`${name} thumbnail`} src={theme && `/templates/${slug}/preview?theme=${theme}`} width={1440} height={900} available={available} />
    </div>
    <h2 className={styles.name}>
      <Link href={`/templates/${slug}`} className={styles.link} prefetch={false}>{name}</Link>
      <ArrowUpRight aria-hidden="true" />
    </h2>
  </Card>
}
