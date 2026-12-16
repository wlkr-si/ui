"use client"

import * as React from "react"
import { MoveHorizontal } from "lucide-react"
import { FontFaces } from "@/components/workbench/font-faces"
import { useWorkbenchState } from "@/components/workbench/use-workbench-state"
import { Workbench, WorkbenchDivider, WorkbenchPicker } from "@/components/workbench/workbench"
import { fontGroups, getFont } from "@/lib/fonts"
import { TypesetArticle } from "./article"
import { GetCode } from "./get-code"
import { flows, leadings, measures, schema, shuffle, sizes, typesetVariables } from "./settings"
import s from "./typeset.module.css"

/** "Aa" in a font, for the end of a font field. The default text font is the page's own, so it needs no family. */
function Sample({ id }: { id: string }) {
  const font = getFont(id)
  return <span className={s.sample} style={{ fontFamily: font && id !== schema.body.default ? font.family : undefined }}>Aa</span>
}

export function Typeset() {
  const state = useWorkbenchState(schema)
  const { values, shown, set, preview } = state
  const body = getFont(values.body)!
  const headingId = shown.heading === "inherit" ? shown.body : shown.heading
  const onShuffle = React.useCallback(() => state.setMany(shuffle(state.values)), [state])

  return <>
    <FontFaces />
    <Workbench
      label="Typeset settings"
      canvasLabel="Sample article"
      ready={state.ready}
      onShuffle={onShuffle}
      history={state}
      controls={<>
        <WorkbenchPicker label="Measure" value={values.measure} options={measures} onValueChange={value => set("measure", value)} onPreview={value => preview("measure", value)} adornment={<MoveHorizontal />} />
        <WorkbenchDivider />
        <WorkbenchPicker
          label="Heading"
          value={values.heading}
          display={values.heading === "inherit" ? "Same as body" : undefined}
          options={[{ value: "inherit", label: "Same as body", hint: body.name }, ...fontGroups()]}
          onValueChange={value => set("heading", value)}
          onPreview={value => preview("heading", value)}
          adornment={<Sample id={headingId} />}
        />
        <WorkbenchPicker label="Body" value={values.body} options={fontGroups()} onValueChange={value => set("body", value)} onPreview={value => preview("body", value)} adornment={<Sample id={shown.body} />} />
        <WorkbenchPicker label="Mono" value={values.mono} options={fontGroups(["mono"])} onValueChange={value => set("mono", value)} onPreview={value => preview("mono", value)} adornment={<Sample id={shown.mono} />} />
        <WorkbenchDivider />
        <WorkbenchPicker label="Size" value={values.size} options={sizes} onValueChange={value => set("size", value)} onPreview={value => preview("size", value)} />
        <WorkbenchPicker label="Leading" value={values.leading} display={`${leadings.find(option => option.value === values.leading)!.label}, ${values.leading}`} options={leadings} onValueChange={value => set("leading", value)} onPreview={value => preview("leading", value)} />
        <WorkbenchPicker label="Flow" value={values.flow} options={flows} onValueChange={value => set("flow", value)} onPreview={value => preview("flow", value)} />
      </>}
      canvas={<div className={s.stage}><TypesetArticle style={typesetVariables(shown) as React.CSSProperties} /></div>}
      code={{
        title: "Get Code",
        description: "CSS that sets your text the same way in a project with the typography item.",
        content: <GetCode values={values} />,
      }}
    />
  </>
}
