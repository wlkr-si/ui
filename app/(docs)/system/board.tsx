"use client"

import { boards } from "@/lib/system-boards"

/** A component's board, rendered inside the client bundle. Elements a board hands to a component (a Menu trigger, say)
 *  are then made where they are used, never streamed from the server as references that may not have arrived yet. */
export function Board({ slug }: { slug: string }) {
  const Content = boards[slug]
  return <Content />
}
