"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, duration, ease, focus, media, press, radius, space, text } from "./tokens.stylex"

export type SiteFooterLink = { label: string; href: string }

export type SiteFooterProps = Omit<React.ComponentProps<"footer">, "children" | "style"> & {
  links?: readonly SiteFooterLink[]
  href?: string
  year?: number
  xstyle?: LayoutStyles
}

const wordmark = {
  viewBox: "0 0 4475 985",
  width: 4475,
  height: 985,
  letters: "M3220 314Q3249 268 3249 214Q3249 117 3180 70Q3103 18 2954 18H2564V28H2576Q2593 28 2608 36Q2639 54 2640 91V646Q2639 672 2620 690Q2602 708 2576 708H2563V718H2922V708H2910Q2884 708 2865 690Q2846 671 2846 645V70H2890Q2946 70 2990 104Q3034 139 3034 214Q3034 223 3030 254Q3026 286 3002 315Q2960 366 2895 366H2879V376Q2902 383 2931 443Q2936 454 2958 503Q2981 552 3006 602Q3031 653 3065 708Q3099 764 3156 822Q3212 881 3285 917Q3358 952 3454 968Q3551 985 3656 980Q3761 975 3880 955Q4101 916 4262 858V848Q3728 889 3465 781Q3363 723 3273 629Q3257 610 3220 559Q3183 508 3157 475Q3105 408 3042 395Q3053 396 3065 396Q3106 396 3148 378Q3190 359 3220 314ZM1050 28H1058V18H840V28H849Q863 28 873 35Q883 42 886 52Q889 62 889 70Q889 79 887 90L807 371L608 123L599 122L426 378L317 90Q313 78 313 70Q313 62 314 56Q324 28 354 28H363V18H4V28H12Q37 28 60 42Q84 56 98 85L345 740H354Q355 685 381 629L539 338L770 740H780Q779 731 779 717Q779 703 782 681L789 650Q792 637 794 629L964 85Q971 66 987 52Q1015 28 1050 28ZM3643 714Q3706 732 3789 732Q3932 732 4018 672Q4104 613 4104 492Q4104 371 3988 318L3801 231Q3783 224 3772 218Q3708 185 3712 138Q3715 100 3752 77Q3788 54 3854 54Q3921 54 3964 88Q4007 122 4007 177H4017L4039 14H3961Q3858 4 3792 4Q3691 4 3630 50Q3557 106 3557 214Q3557 267 3582 311Q3613 367 3682 398L3845 474Q3901 500 3926 526Q3951 552 3951 588Q3951 625 3914 654Q3878 682 3810 682Q3709 682 3650 624Q3592 565 3592 491Q3592 484 3593 478H3584Q3558 511 3547 570Q3543 594 3543 620Q3543 645 3552 667Q3580 695 3643 714ZM1146 690Q1127 708 1101 708H1088V718H1673L1711 486H1701Q1678 571 1622 619Q1566 667 1493 667H1370V91Q1370 65 1389 46Q1408 28 1434 28H1447V18H1088V28H1101Q1118 28 1133 36Q1164 54 1165 91V645Q1164 671 1146 690ZM1770 690Q1752 708 1726 708H1713V718H2072V708H2059Q2033 708 2014 690Q1995 671 1995 645V90Q1996 64 2014 46Q2033 28 2059 28H2072V18H1713V28H1726Q1752 28 1770 46Q1789 64 1790 90V645Q1789 671 1770 690ZM4170 690Q4151 708 4125 708H4112V718H4471V708H4458Q4432 708 4413 690Q4394 671 4394 645V90Q4395 64 4414 46Q4432 28 4458 28H4471V18H4112V28H4125Q4151 28 4170 46Q4188 64 4189 90V645Q4188 671 4170 690ZM2423 718H2531V708Q2473 706 2424 632L2190 280L2359 76Q2402 27 2469 27H2473V18H2232V27H2242Q2263 27 2270 42Q2273 48 2273 56Q2273 64 2266 74L2027 400Q2027 401 2082 490Q2136 578 2166 618Q2239 718 2423 718Z",
  dot: "M3328 632C3369 660 3392 683 3420 724C3448 683 3471 660 3512 632C3471 604 3448 581 3420 540C3392 581 3369 604 3328 632Z",
}

const local = {
  mark: "96px",
  above: "clamp(80px, 10vw, 128px)",
  below: "clamp(16px, 2.2vw, 24px)",
  ring: "6px",
  reach: "-12px -12px -4px",
  reveal: "1100ms",
  shown: "inset(-10% -2% -10% -2%)",
  hidden: "inset(-10% 102% -10% -2%)",
  turn: "rotate(90deg)",
}

const styles = stylex.create({
  root: {
    display: "grid",
    justifyItems: "center",
    gap: space[2],
    boxSizing: "border-box",
    paddingBlockStart: local.above,
    paddingBlockEnd: local.below,
    paddingInline: space[6],
    color: color.contentSecondary,
    textAlign: "center",
  },
  home: {
    position: "relative",
    display: "block",
    "::before": { content: "''", position: "absolute", inset: local.reach },
    color: color.contentPrimary,
    borderRadius: radius.md,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": local.ring },
    transform: { default: null, ":active": { default: `scale(${press.scale})`, [media.reducedMotion]: "none" } },
    transitionProperty: "transform",
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  mark: {
    display: "block",
    width: local.mark,
    height: "auto",
    overflow: "visible",
    // eslint-disable-next-line @stylexjs/valid-styles
    clipPath: local.shown,
    transitionProperty: { default: "clip-path", [media.reducedMotion]: "none" },
    transitionDuration: local.reveal,
    transitionTimingFunction: ease.inOut,
  },
  waiting: {
    // eslint-disable-next-line @stylexjs/valid-styles
    clipPath: local.hidden,
    transitionProperty: "none",
  },
  dot: {
    transformBox: "fill-box",
    transformOrigin: "center",
    fill: { default: "currentColor", [media.hover]: { default: "currentColor", [stylex.when.ancestor(":hover")]: color.brand } },
    transform: { default: "none", [media.hover]: { default: "none", [stylex.when.ancestor(":hover")]: { default: local.turn, [media.reducedMotion]: "none" } } },
    transitionProperty: "transform, fill",
    transitionDuration: duration.slower,
    transitionTimingFunction: ease.out,
  },
  line: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    columnGap: space[4],
    rowGap: space[1],
    margin: 0,
    fontSize: text.xs,
    lineHeight: 1.5,
  },
  link: {
    color: { default: "inherit", [media.hover]: { default: "inherit", ":hover": color.contentPrimary } },
    textDecoration: "none",
    borderRadius: radius.xs,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
    transitionProperty: "color",
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
})

const studio: readonly SiteFooterLink[] = [{ label: "GitHub", href: "https://github.com/wlkr-si" }]

export function SiteFooter({ links = studio, href = "https://wlkr.si", year = new Date().getFullYear(), className, xstyle, ...props }: SiteFooterProps) {
  const mark = React.useRef<SVGSVGElement>(null)
  const [waiting, setWaiting] = React.useState(false)

  React.useEffect(() => {
    const element = mark.current
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let first = true
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setWaiting(false)
        observer.disconnect()
      } else if (first) setWaiting(true)
      first = false
    }, { threshold: 0.6 })
    observer.observe(element.parentElement ?? element)
    return () => observer.disconnect()
  }, [])

  const sx = stylex.props(styles.root, xstyle)
  return <footer {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
    <a href={href} aria-label="WLKR.SI" {...stylex.props(styles.home, stylex.defaultMarker())}>
      <svg ref={mark} viewBox={wordmark.viewBox} width={wordmark.width} height={wordmark.height} fill="currentColor" aria-hidden="true" focusable="false" {...stylex.props(styles.mark, waiting && styles.waiting)}>
        <path d={wordmark.letters} />
        <path d={wordmark.dot} {...stylex.props(styles.dot)} />
      </svg>
    </a>
    <p {...stylex.props(styles.line)}>
      <span suppressHydrationWarning>© {year} WLKR.SI</span>
      {links.map(link => <a key={link.href} href={link.href} {...stylex.props(styles.link)}>{link.label}</a>)}
    </p>
  </footer>
}
