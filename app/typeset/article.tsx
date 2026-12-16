/* The sample Typeset sets: one article written for this site, with every element long-form text tends to need. */

const css = `.wlkr-typography {
  --wlkr-typeset-measure: 70ch;
  --wlkr-typeset-size: 14px;
  --wlkr-typeset-leading: 1.75;
  --wlkr-typeset-flow: 1.25em;
}`

export function TypesetArticle({ style }: { style?: React.CSSProperties }) {
  return <article className="wlkr-typography wlkr-reading wlkr-prose" style={style}>
    <h1>Set the words before you style the page</h1>
    <p>Most of what people do on a screen is read. They read labels, settings, release notes and the long page that explains why a setting exists. The interface around the text can be quiet only when the text itself is well set: a comfortable line length, enough space between lines, and a rhythm the eye can predict.</p>
    <p>This page is a place to try that. Change a setting on the left and the article answers at once. When it reads the way you want, <a href="#get-code">take the settings home</a> as a few lines of CSS for the <code>typography</code> item.</p>

    <h2>Line length comes first</h2>
    <p>A line that runs too long makes the eye lose its place on the way back; a line that is too short breaks every thought in two. Somewhere between sixty and eighty characters is the usual answer, and the <code>ch</code> unit lets you say it directly: one <code>ch</code> is the width of a zero in the current font.</p>
    <blockquote>
      <p>Measure is the one setting readers feel without being able to name. Get it right and nobody mentions it.</p>
    </blockquote>
    <p>Because the measure is written in characters, it follows the size. Set the text larger and the column widens with it, so the line still holds the same number of words.</p>

    <h2>Then the space between lines</h2>
    <p>Leading is the gap a line needs to stay separate from its neighbours. Longer lines want more of it, and so do fonts with tall lowercase letters. Three steps are enough to cover most cases:</p>
    <ul>
      <li><strong>Tight</strong> suits short paragraphs, captions and dense reference pages.</li>
      <li><strong>Regular</strong> is the default and works for most body text.</li>
      <li><strong>Loose</strong> helps long lines, large sizes and anything read slowly.</li>
    </ul>

    <h3>How the settings reach your page</h3>
    <ol>
      <li>Install the <code>typography</code> item from the registry.</li>
      <li>Add the fonts you chose, if they are not already in your app.</li>
      <li>Paste the settings block into your global stylesheet.</li>
      <li>Wrap long-form content in an element with the three classes.</li>
    </ol>
    <p>The settings are plain custom properties. Leave one out and the item falls back to its own value, so a block that sets only <code>--wlkr-typeset-leading</code> changes the leading and nothing else.</p>
    <pre><code>{css}</code></pre>

    <h2>A reference table</h2>
    <p>Tables in running text should scroll inside the column rather than push the page sideways. This one is wider than a phone on purpose.</p>
    <table>
      <thead>
        <tr><th>Setting</th><th>Variable</th><th>Default</th><th>Choices</th><th>What it changes</th></tr>
      </thead>
      <tbody>
        <tr><td>Measure</td><td><code>--wlkr-typeset-measure</code></td><td>70ch</td><td>60ch to 90ch</td><td>The longest a line may run</td></tr>
        <tr><td>Size</td><td><code>--wlkr-typeset-size</code></td><td>14px</td><td>14px to 18px</td><td>Body text; headings scale from it</td></tr>
        <tr><td>Leading</td><td><code>--wlkr-typeset-leading</code></td><td>1.75</td><td>1.6, 1.75, 1.9</td><td>Space between lines</td></tr>
        <tr><td>Flow</td><td><code>--wlkr-typeset-flow</code></td><td>1.25em</td><td>1em, 1.25em, 2em</td><td>Space between paragraphs and blocks</td></tr>
      </tbody>
    </table>

    <h2>Fonts that load when chosen</h2>
    <p>Every family here is open-licence and hosted on this site. None of them is downloaded until you pick it, which keeps the first visit as light as the defaults. Code uses the system monospace unless you choose otherwise, so <code>const reading = &quot;comfortable&quot;</code> looks the way your editor shows it.</p>
    <p>Long words still have to fit: a component name like <code>WorkbenchPickerWithLivePreviewAndKeyboardSupport</code> or an address such as https://ui.wlkr.si/r/typography.json breaks inside the column instead of widening it.</p>
  </article>
}
