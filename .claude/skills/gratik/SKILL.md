---
name: gratik
description: Generate accurate TikZ/PGFplots coordinate planes and function graphs for Korean middle-school, high-school, textbook, EBS, and Suneung-style math materials. Use for coordinate axes, grids, ticks, plotted functions, points, guide lines, shaded regions, asymptotes, open/closed endpoints, and graph labels; prefer gf2/tkz-euclide instead for pure Euclidean geometry without coordinate axes.
---

# Gratik

## Core Rule

Use `pgfplots` for nearly all coordinate-plane and function-graph work. Use pure TikZ only for very simple middle-school axes with points/segments and no plotted function.

Always preserve mathematical accuracy before aesthetics:

1. Specify `xmin`, `xmax`, `ymin`, `ymax`, `xtick`, and `ytick`.
2. Use `(axis cs:x,y)` for every `\node`, `\draw`, and manual point inside `axis`.
3. Use `axis equal image` when one x-unit must equal one y-unit visually.
4. Use `mark=none`, explicit `domain`, and `samples=201` for function plots unless the graph is a straight line or data plot.
5. By default, draw each function over the maximum visible part of the coordinate plane. Use `domain=xmin:xmax` when the graph stays inside `ymin:ymax`; otherwise restrict only to the largest interval that remains inside the visible coordinate rectangle.
6. Keep label clearance around the plot edges. If `\mathrm{O}`, `x`, `y`, or point labels sit near an axis boundary, increase the relevant `xmin/xmax/ymin/ymax` margin and set `clip=false`.
7. Text must never obscure the graph. Labels may explain points, curves, axes, regions, and guide lines, but they must not cover or mask any visible graph stroke, marker, tick, arrowhead, or guide segment.
8. Treat non-overlap as a global contract: points, curves, guide lines, axes, tick labels, and text labels must not visually collide. Solve this by placement first; leader arrows are a last resort.
9. Draw in this order: shaded regions, grid/axes, guide lines, main curves, points, labels.

Read `references/ingested-pgfplots-kias.md` when you need the PDF-derived source notes. Read `references/templates.md` when you need complete reusable TeX templates.

## Workflow

### 1. Classify The Figure

- **Suneung/high-school function graph**: pgfplots, centered axes, minimal or no grid, sparse ticks, black or one accent color.
- **Middle-school coordinate plane**: pgfplots with `axis equal image`, integer ticks, optional light dotted grid.
- **Textbook/EBS graph**: pgfplots with light dotted grid and at most one accent color.
- **Simple axes only**: pure TikZ is acceptable if there is no function, data table, shaded region, or axis scaling issue.

### 2. Choose The Style

| Style | Use | Axis | Grid | Curve | Labels |
|---|---|---:|---|---:|---|
| `exam` | 수능/평가원 | `0.55pt`, black, `-stealth` | none unless needed | `0.65pt`, black | `\small`, sparse |
| `textbook` | 중고등 교과서/EBS | `0.8pt`, black | `very thin, gray!30, densely dotted` | `thick`, black or `accent` | `\small` |
| `worksheet` | 문제집/학습지 | `0.6pt`, black | optional light grid | `0.7pt` | `\footnotesize` |

Use `\mathrm{O}` for the origin, italic `$x$`, `$y$` for axes, and upright roman letters for named points: `$\mathrm{P}$`.

### 3. Build The Axis

Canonical pgfplots preamble:

```latex
\documentclass[border=10pt]{standalone}
\usepackage{pgfplots}
\pgfplotsset{compat=1.18}
\usepgfplotslibrary{fillbetween} % only when shading between paths
```

Canonical axis options:

```latex
\begin{axis}[
  axis lines=middle,
  axis line style={-stealth, line width=0.6pt},
  xlabel={$x$}, ylabel={$y$},
  xlabel style={below right},
  ylabel style={above left},
  xmin=-4.5, xmax=4.5,
  ymin=-4.5, ymax=4.5,
  xtick={-4,-3,...,4},
  ytick={-4,-3,...,4},
  tick style={line width=0.4pt, black},
  tick label style={font=\scriptsize},
  width=7cm,
  height=7cm,
  axis equal image,
  clip=false
]
```

Rules:

- Hide the numeric 0 when showing `\mathrm{O}` as the origin label.
- When `\mathrm{O}` is `below left` at `(0,0)`, keep at least 8-12% of the visible y-range below the x-axis. Example: if `ymax=13`, use `ymin<=-1.2`, not `ymin=-0.5`.
- `standalone` border does not fix labels clipped by the `axis` rectangle. Add both enough data-space margin and `clip=false` for boundary labels.
- Put `x` and `y` at axis ends with `xlabel style={below right}` and `ylabel style={above left}` first; use `x label style={at={(axis cs:...)}}` only when labels collide.
- Keep tick density at 4-8 labeled ticks per axis. Avoid minor ticks unless the task explicitly needs them.
- Use `grid style={very thin, gray!30, densely dotted}` for textbook-style grids.

### 3.5. Enforce The No-Overlap Contract

Non-obscuration principle:

- A label with `fill=white` must never be used to hide a curve, point, axis, tick, arrowhead, dashed guide, or shaded-boundary line.
- If text visually covers a graph element, the figure is invalid even when the text is readable.
- If there is no safe empty area inside the current axis rectangle, first enlarge the axis limits or move the label outside the data rectangle with `clip=false`.
- Prefer short labels (`$l$`, `$m$`, `$y=f(x)$`) inside the graph and put long equations in empty margins or outside crowded graph regions.
- The only acceptable contact between text and graph is a deliberate thin leader arrow that does not cover the target.

Before writing labels, build a collision inventory:

- **Hard objects**: axes, curves, guide lines, plotted points, arrowheads, tick labels.
- **Text objects**: origin, axis labels, point labels, graph labels, region labels.
- **Reserved zones**: point radius + 3pt, line/curve corridor + 4pt, text box + 2pt, page boundary + 6pt.

Placement priority:

1. Place important point labels first. Do not put text directly on a plotted point.
2. Expand `xmin/xmax/ymin/ymax` by 8-15% when boundary labels or graph labels need breathing room.
3. Move labels into empty regions using outward anchors and explicit shifts. Prefer 4-8pt clearance for point labels and 6-12pt clearance for graph labels.
4. Put graph labels in low-curvature/low-slope empty regions, never directly on top of the curve.
5. Keep labels off dashed guide lines; labels should sit on the outside of the guide rectangle or beyond the marked point.
6. If a full equation label is too large, first move it farther out or use a shorter label such as `$l$`, `$m$`, `$y=f(x)$`, or place the full equation in a separate legend-like row outside the crowded area.
7. Check rendered output mentally or visually: no text box may sit on a curve corridor, point, axis, tick, arrowhead, dashed guide, or shaded boundary.
8. Use a leader arrow only when the label is collision-free but the referenced point/curve/line would otherwise be ambiguous.
9. Use semantic label styles without an opaque background by default:

```latex
\begin{tikzpicture}[
  pointLabel/.style={font=\small, inner sep=1pt},
  graphLabel/.style={font=\small, inner sep=1pt},
  axisLabel/.style={font=\small, inner sep=1pt},
  leaderArrow/.style={->, >=stealth, line width=0.35pt, shorten >=1pt}
]
```

Do not rely on `fill=white` to make a label readable. Move labels first; add a white background only when the label already sits in empty space and the background will not cover any black graph stroke, point marker, axis, tick, arrowhead, guide line, or shaded boundary. A label that hides a graph element is invalid even if the hidden part is small.

Default point-label anchors:

| Point position | First candidate | Fallbacks |
|---|---|---|
| Right branch / right side | `anchor=south east, xshift=-3pt, yshift=3pt` | `anchor=east, xshift=-4pt`; move to a clearer empty region |
| Left branch / left side | `anchor=east, xshift=-4pt` | `anchor=south east, xshift=-3pt, yshift=3pt`; move to a clearer empty region |
| Top boundary | `anchor=south, yshift=4pt` only if top margin exists | move inside with `anchor=north` |
| Near origin | move away from both axes | suppress if redundant |

Leader-arrow rules, only after placement fails:

- Use at most one or two leader arrows in a typical exam figure. If more are needed, redesign label placement, enlarge the axis margin, or simplify labels.
- Keep the arrow short and thin: `leaderArrow/.style={->, >=stealth, line width=0.35pt, shorten >=1pt}`.
- The arrow must point to the referenced object but should stop just before it. Do not cover the point marker or sit along the curve.
- Prefer a gentle curved arrow, especially around labels and crowded intersections: `to[out=..., in=...]` is usually clearer than a straight `--` segment.
- Avoid crossing axes, curves, dashed guide lines, tick labels, or other text. If an arrow crosses another object, bend it away or move the label instead.
- Do not start arrows from text-node anchors such as `label.south west` or `label.north east`; that commonly causes the arrow stroke to touch or overlap glyphs.
- Draw the arrow before the label node, from an explicit nearby empty coordinate that is outside the text box.
- Do not use leader arrows to excuse poor placement. If the text overlaps any graph element, the figure is still invalid.

Preferred leader-arrow pattern:

```latex
\draw[leaderArrow]
  (axis cs:3.15,3.0) to[out=230,in=45] (axis cs:3.05,2.05);
\node[graphLabel, anchor=south west]
  at (axis cs:3.3,3.1) {$y=x-1$};
```

### 4. Plot Functions And Points

Domain coverage rule:

- If the axis uses `xmin=a, xmax=b`, the default plot domain is `domain=a:b`.
- If `domain=a:b` would draw outside `ymin:ymax` while `clip=false`, adjust the domain only to the boundary intersections so the visible graph is still maximal inside the coordinate plane.
- Do not trim the graph merely to keep it near a marked point or label. Move labels or enlarge the axis instead.
- Restrict a domain only for a stated interval, an endpoint/open-circle graph, a piecewise definition, a discontinuity/asymptote, or a true function domain such as square roots/logarithms.
- When a restricted domain is intentional, add a nearby comment: `% gratik-domain-restricted: reason`.
- For discontinuous functions, split the graph into multiple `\addplot` commands, each covering the largest valid visible interval.

Function graph:

```latex
\addplot[mark=none, domain=-4.5:4.5, samples=201, smooth, line width=0.7pt]
  {x^2};
```

Straight line:

```latex
\addplot[mark=none, domain=-4.5:4.5, samples=2, line width=0.65pt]
  {-2*x+5};
```

Point and label:

```latex
\addplot[only marks, mark=*, mark size=1.5pt] coordinates {(2,4)};
\node[pointLabel, anchor=south west, xshift=3pt, yshift=3pt]
  at (axis cs:2,4) {$\mathrm{P}(2,4)$};
```

Open and closed endpoints:

```latex
\node[circle,draw=black,fill=white,inner sep=1pt] at (axis cs:1,3) {};
\node[circle,fill=black,inner sep=1.2pt] at (axis cs:2,1) {};
```

Guide line:

```latex
\draw[densely dashed, gray, line width=0.4pt]
  (axis cs:2,0) -- (axis cs:2,4);
```

### 5. Shade Regions

Use `fillbetween` for regions bounded by curves:

```latex
\addplot[mark=none, domain=0:2, samples=201, name path=f] {x^2};
\addplot[mark=none, domain=0:2, samples=2, draw=none, name path=xaxis] {0};
\addplot[fill=gray!25, draw=none]
  fill between[of=f and xaxis, soft clip={domain=0:1}];
```

Keep exam shading light: `gray!20` to `gray!30`, or color fills near `blue!15` to `blue!20`. Avoid opacity above `0.3` unless the figure has no labels inside the region.

### 6. Validate

Run the static checker on generated `.tex` files:

```bash
python3 .claude/skills/gratik/scripts/verify-gratik.py path/to/figure.tex
```

Then compile representative examples:

```bash
latexmk -pdf -interaction=nonstopmode path/to/figure.tex
```

For Korean labels, compile with XeLaTeX or LuaLaTeX and include `kotex`.

## Checklist

- [ ] `pgfplots` and `\pgfplotsset{compat=1.18}` are present.
- [ ] Axis ranges and ticks are explicit.
- [ ] Manual nodes/draws inside `axis` use `axis cs:`.
- [ ] Boundary labels have clearance: enough data-space margin plus `clip=false` when labels are near edges.
- [ ] Point labels use explicit `xshift`/`yshift` and a semantic label style.
- [ ] Text does not sit directly on a point, curve, guide line, axis, tick label, or arrowhead.
- [ ] `fill=white` does not mask a graph stroke; it only protects against grid dots or light shading.
- [ ] Labels that cannot fit safely are moved, shortened, or placed outside the data rectangle before considering arrows.
- [ ] Leader arrows, if any, are rare, short, thin, and do not cross or cover graph elements.
- [ ] Equal-unit coordinate planes use `axis equal image`.
- [ ] Function plots use `mark=none`, explicit `domain`, and enough `samples`.
- [ ] Origin is `\mathrm{O}` and does not duplicate tick label `0`.
- [ ] Grid, if present, is light dotted gray.
- [ ] Labels are outside curves/points and do not cover the graph.
