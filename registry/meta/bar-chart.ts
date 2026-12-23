import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Bar Chart",
  category: "data",
  description: "Compare amounts across categories or periods with bars, upright or sideways.",
  summary: "A responsive bar chart, upright or sideways, with single or grouped series, a hover and keyboard readout and a table for screen readers.",
  keywords: ["chart", "bar", "column", "horizontal", "grouped", "svg", "data", "comparison"],
  since: "0.30.0",
  system: true,
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json", "https://ui.wlkr.si/r/chart-legend.json"],
  usage: `import { BarChart } from "@/components/wlkr/bar-chart"

<BarChart
  label="Deploys this week"
  data={[
    { label: "Mon", value: 12 },
    { label: "Tue", value: 18 },
    { label: "Wed", value: 9 },
  ]}
/>`,
  examples: [
    { id: "single", title: "Single series", description: "Use one series when each bar answers the same question for a different category." },
    { id: "grouped", title: "Grouped series", description: "Group bars to compare two or three series inside each period." },
    { id: "formatted", title: "Formatted values", description: "Format the readout and the ticks when the numbers are money, time or percentages." },
    { id: "dense", title: "Many bars", description: "Use a long run of bars for daily counts; the labels thin out to stay readable." },
    { id: "sideways", title: "Sideways", description: "Turn the chart on its side when the names are long or there are many of them. Set orientation to auto to slant the names, and then turn, only when they stop fitting." },
    { id: "identity", title: "Who made each bar", description: "Give each bar the series it belongs to, share that series with a Chart Legend, and link the bar to its own page." },
    { id: "readout", title: "Your own readout", description: "Pick a bar to pin a readout you draw yourself, with a link inside it." },
  ],
  api: [{ props: [
    { name: "label", type: "string", description: "Names the chart for assistive technology and captions the hidden table." },
    { name: "data", type: "{ id?: string; label: string; value: number | null; series?: ChartLegendSeries; href?: string }[]", description: "One bar per item. Use this or series with labels. A value that is null or not a finite number is missing: the bar shows a dash, never 0." },
    { name: "data[].series", type: "ChartLegendSeries", description: "Who the bar belongs to: an id, a name and, optionally, a colour and a mark, the same object a Chart Legend takes. The bar takes the colour, the mark sits under an upright bar or beside a sideways name, the name is read out, and a legend in the same Chart Card brings its bars forward." },
    { name: "data[].href", type: "string", description: "Makes the bar a link. Open in new tab works as it does on any link." },
    { name: "data[].id", type: "string", description: "Identifies the bar for selected. The label does when there is none." },
    { name: "selected", type: "string | null", description: "Pins one bar, by id or label: it stays forward with its readout open, and pointing at other bars changes nothing. You hold it. Pass null when nothing is pinned, so that a tap picks at once." },
    { name: "onDismiss", type: "() => void", description: "Called while a bar is pinned on Escape, or on a click outside every bar chart and legend. Clear selected here." },
    { name: "onActiveChange", type: "(datum: BarChartDatum | null) => void", description: "Called when the bar the chart is showing changes, by pointer, keyboard, touch or selected." },
    { name: "readout", type: "(datum: BarChartDatum) => React.ReactNode", description: "Draws the readout's content in place of the built-in one. Return null for none. It can be clicked and tabbed into only while its bar is pinned." },
    { name: "onPick", type: "(datum: BarChartDatum, event: React.MouseEvent) => void", description: "Called when a bar is clicked, tapped or chosen with Enter. With an href it runs first, and calling event.preventDefault() stops the browser following the link, so a router can take over. Leave clicks with a modifier key alone so open in new tab still works." },
    { name: "showValues", type: "boolean", default: "false", description: "Writes each value over its upright bar. Under slanted names they drop from 12px to 11px, and dodge by one line, to fit. A vertical chart writes none if any two would collide; the readout and table still carry them. Auto turns sideways, where values always show, before that happens." },
    { name: "series", type: "{ name: string; values: (number | null)[] }[]", description: "Grouped bars: one series per colour, one value per label." },
    { name: "labels", type: "string[]", description: "The group labels along the axis when series is used." },
    { name: "orientation", type: "\"vertical\" | \"horizontal\" | \"auto\"", default: "\"vertical\"", description: "Vertical stands the bars upright and skips names that would collide. Horizontal gives each label its own row. Auto picks the first that fits the chart's width: upright with level names; upright with names slanted at 50 degrees; sideways. It never skips a name." },
    { name: "max", type: "number", description: "Fixes the top of the scale, such as 100 for a score. A larger value fills the bar to that limit and still reads out in full. Ignored unless it is a finite number above zero." },
    { name: "height", type: "number", default: "220", description: "Height in pixels of an upright chart. With level names it includes the names. When names slant it is the height of the plot, down to the baseline, and the marks and names take extra height below it. A sideways chart ignores it and is as tall as its rows need. The width follows the container." },
    { name: "formatValue", type: "(value: number) => string", description: "Formats values in the readout, the hidden table and the sideways rows." },
    { name: "formatTick", type: "(value: number) => string", description: "Formats the axis ticks of an upright chart. Compact numbers by default. A sideways chart has no ticks." },
    { name: "hideLegend", type: "boolean", description: "Hides the series legend of a grouped chart. It sits under an upright chart and above a sideways one." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the chart sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "...props", type: "React.ComponentProps<\"div\">", description: "Native div props pass through to the root, except `style` and `children`. `className` is added after the chart's own classes, which win any conflict." },
  ] }],
  notes: [
    "Focus the chart and use the left and right arrow keys to step through the bars; Home and End jump to the ends and Escape clears the readout. Sideways, the up and down arrows move between rows.",
    "Sideways, every name is written in full and every bar shows its value, in the order you give them. From 480px of chart width the name sits beside its bars. Below that it still does while the longest name leaves the bars 96px; otherwise every name sits above its bars. A tap picks a row and a swipe still scrolls the page.",
    "Names slant only while each bar has at least 14.5px of width, its whole name fits with the first one inside the chart's left edge, its value clears its neighbours, and the longest name is no taller than height. Past any of those, auto turns sideways. Below 15.5px a bar, slanted names are 11px. Where two values would touch, they drop to 11px and the taller one is raised by one line.",
    "Auto measures the chart, not the screen, and moves back to level or slanted names only with 24px to spare, so it never flips back and forth. Before a server-rendered page hydrates it guesses from the length of the labels, assuming a 480px chart, so it can turn once as the page loads.",
    "Every value is also in a visually hidden table, and the current readout is announced politely.",
    "To pin a readout with a link in it, hold selected, set it from onPick and call event.preventDefault() there on plain clicks. Enter pins the current bar and Tab then reaches the readout.",
    "With links or onPick, the chart is still one tab stop: arrows move and Enter picks, with Command or Control to open in a new tab. The hidden table holds the same links for screen readers.",
    "Sideways, the whole row is the link. Upright, a bar narrower than 44px shows its readout on the first tap and follows on the second.",
    "Give every series a colour or a mark, the same ones the legend gets. A series with no colour is grey, and one with no mark takes the shape of its colour number, or a dash. Under forced colours marks and bars use the text colour, so the mark is what tells them apart. Under an upright bar a mark shrinks with the bar and is left out below 6px.",
    "Bars grow from the baseline once on mount and appear at full height under reduced motion.",
    "Values below zero are drawn as zero. Series colours repeat after the eighth.",
  ],
  related: ["chart-legend", "line-chart", "ranked-bars", "donut-chart", "chart-card"],
}
