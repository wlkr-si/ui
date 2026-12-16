import { readdir, readFile } from "node:fs/promises"
import { join } from "node:path"
import ts from "typescript"
import { colour, flat } from "../lib/tokens.ts"
import { blockKinds } from "../lib/component-meta.ts"

const tokens = new Set([...flat, ...colour.flatMap(group => group.tokens)].map(token => `--wlkr-${token.name}`))
const structural = /^(?:block|inline|inline-block|hidden|contents|grid|inline-grid|flex|inline-flex|flex-(?:row|col|wrap|nowrap|auto|none|1)|(?:grow|shrink)(?:-0)?|items-(?:start|center|end|baseline|stretch)|justify-(?:start|center|end|between|around|evenly)|grid-(?:cols|rows)-(?:[1-9]\d*|none|subgrid)|(?:col|row)-span-(?:[1-9]\d*|full)|(?:w|h|min-w|min-h|max-w|max-h)-(?:0|full|screen|dvh|fit|min|max|auto|none)|(?:relative|absolute|sticky|fixed|static)|overflow(?:-[xy])?-(?:auto|hidden|visible|clip|scroll)|truncate|whitespace-(?:normal|nowrap|pre-wrap)|sr-only|tabular-nums)$/
const variableUtility = /^[\w-]+-\((?:[\w-]+:)?(--wlkr-[\w-]+)\)$/
const stylesheet = /\.(?:css|scss|sass|less|styl)(?:[?#].*)?$/i
const presentationAttributes = new Set(["color", "bgcolor", "fill", "stroke", "strokeWidth", "fontSize", "width", "height"])
const problems = []

for (const file of await readdir("registry/templates", { recursive: true, withFileTypes: true })) {
  if (!file.isFile()) continue
  const path = join(file.parentPath, file.name)
  if (!/\.tsx?$/.test(file.name)) {
    problems.push(`${path}:1  Templates contain TypeScript composition and data files only.`)
    continue
  }
  const source = ts.createSourceFile(path, await readFile(path, "utf8"), ts.ScriptTarget.Latest, true)
  function report(node, message) {
    const { line } = source.getLineAndCharacterOfPosition(node.getStart(source))
    problems.push(`${path}:${line + 1}  ${message}`)
  }

  function checkClasses(node) {
    if (!node) return
    if (ts.isJsxExpression(node) || ts.isParenthesizedExpression(node)) return checkClasses(node.expression)
    if (ts.isConditionalExpression(node)) {
      checkClasses(node.whenTrue)
      checkClasses(node.whenFalse)
      return
    }
    if (!ts.isStringLiteralLike(node)) {
      report(node, "Use static layout classes so template styles can be checked.")
      return
    }
    for (const utility of node.text.trim().split(/\s+/).filter(Boolean)) {
      const variable = variableUtility.exec(utility)?.[1]
      if (!structural.test(utility) && !tokens.has(variable)) {
        report(node, `"${utility}" needs a WLKR token or a structural layout utility.`)
      }
    }
  }

  function visit(node) {
    if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && node.tagName.getText(source) === "style") {
      report(node, "Move style elements into a library component.")
    }
    if (ts.isJsxAttribute(node) || ts.isPropertyAssignment(node)) {
      const name = node.name.getText(source).replace(/^["']|["']$/g, "")
      if (["style", "css", "dangerouslySetInnerHTML"].includes(name)) report(node, "Move inline styling and raw markup into a library component.")
      if (ts.isJsxAttribute(node) && /^[a-z]/.test(node.parent.parent.tagName.getText(source)) && presentationAttributes.has(name)) {
        report(node, `"${name}" sets a literal presentation attribute. Use a WLKR component or token class.`)
      }
      if (name === "className") checkClasses(node.initializer)
    }
    if (ts.isStringLiteralLike(node) && stylesheet.test(node.text) &&
      (ts.isImportDeclaration(node.parent) || ts.isExportDeclaration(node.parent) || ts.isCallExpression(node.parent))) {
      report(node, "Templates do not load stylesheets. Use WLKR components and tokens.")
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
}

// Each block's meta: the fields the /blocks page needs. Folders stay under registry/templates.
const kinds = blockKinds.map(kind => kind.id)
for (const folder of await readdir("registry/templates", { withFileTypes: true })) {
  if (!folder.isDirectory()) continue
  const path = join("registry/templates", folder.name, "meta.ts")
  let meta
  try { ({ meta } = await import(`../${path}`)) } catch (error) { problems.push(`${path}:1  Every block needs a meta.ts exporting \`meta\` (${error.message.split("\n")[0]}).`); continue }
  if (!kinds.includes(meta?.kind)) problems.push(`${path}:1  "kind" must be one of ${kinds.join(", ")}. Add a new kind to blockKinds in lib/component-meta.ts.`)
  if (typeof meta?.description !== "string" || !meta.description.trim()) problems.push(`${path}:1  "description" is the one line the block viewer shows.`)
  else if (meta.description.trim().endsWith(".")) problems.push(`${path}:1  "description" takes no trailing full stop.`)
  if (meta?.height !== undefined && !(Number.isInteger(meta.height) && meta.height >= 320 && meta.height <= 2000)) problems.push(`${path}:1  "height" is the preview height in px, a whole number from 320 to 2000.`)
  if (meta?.featured !== undefined && meta.featured !== true) problems.push(`${path}:1  "featured" is true or left out.`)
  if (!meta?.files?.some(file => file.path === "page.tsx" && file.type === "registry:page")) problems.push(`${path}:1  List page.tsx as the registry:page file.`)
}

if (problems.length) {
  console.error(`Template lint: ${problems.length} problem(s).\n\n${problems.join("\n")}`)
  process.exitCode = 1
} else {
  console.log("Template lint: all template composition uses WLKR tokens and layout utilities.")
}
