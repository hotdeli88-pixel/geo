# Gratik Templates

## Label Placement Contract

Every template assumes that text must not obscure the graph. Labels have no opaque background by default; use `fill=white` only after the label has already been placed in a clear area and the fill will not cover a visible graph element. If a label would cover a curve, point, axis, tick, arrowhead, dashed guide, or shaded boundary, move it, enlarge the axis limits, shorten it, or place it outside the data rectangle with `clip=false`. Use `leaderArrow` only when a clear label would otherwise have an ambiguous target.

Function plots should fill the visible coordinate plane by default. Match `domain` to the axis `xmin:xmax` when the graph stays inside `ymin:ymax`; otherwise use the largest interval that remains inside the coordinate rectangle. Do not crop a graph just to keep it near points or labels. Add `% gratik-domain-restricted: reason` next to intentional problem/domain restrictions.

## Middle-School Unit Coordinate Plane

```latex
\documentclass[border=12pt]{standalone}
\usepackage{pgfplots}
\pgfplotsset{compat=1.18}

\begin{document}
\begin{tikzpicture}[
  pointLabel/.style={font=\small, inner sep=1pt},
  graphLabel/.style={font=\small, inner sep=1pt},
  axisLabel/.style={font=\small, inner sep=1pt},
  leaderArrow/.style={->, >=stealth, line width=0.35pt, shorten >=1pt}
]
\begin{axis}[
  axis lines=middle,
  axis line style={-stealth, line width=0.7pt},
  xlabel={$x$}, ylabel={$y$},
  xlabel style={below right},
  ylabel style={above left},
  xmin=-4.5, xmax=4.5,
  ymin=-4.5, ymax=4.5,
  xtick={-4,-3,-2,-1,1,2,3,4},
  ytick={-4,-3,-2,-1,1,2,3,4},
  tick style={line width=0.4pt, black},
  tick label style={font=\scriptsize},
  xmajorgrids=true,
  ymajorgrids=true,
  grid style={very thin, gray!30, densely dotted},
  width=7cm,
  height=7cm,
  axis equal image,
  clip=false
]
  \node[axisLabel, anchor=north east, xshift=-2pt, yshift=-2pt]
    at (axis cs:0,0) {$\mathrm{O}$};
  \addplot[only marks, mark=*, mark size=1.5pt] coordinates {(2,3) (-3,1)};
  \node[pointLabel, anchor=south west, xshift=3pt, yshift=3pt]
    at (axis cs:2,3) {$\mathrm{A}(2,3)$};
  \node[pointLabel, anchor=south east, xshift=-3pt, yshift=3pt]
    at (axis cs:-3,1) {$\mathrm{B}(-3,1)$};
\end{axis}
\end{tikzpicture}
\end{document}
```

## Suneung-Style Function Graph

```latex
\documentclass[border=12pt]{standalone}
\usepackage{pgfplots}
\pgfplotsset{compat=1.18}

\begin{document}
\begin{tikzpicture}[
  pointLabel/.style={font=\small, inner sep=1pt},
  graphLabel/.style={font=\small, inner sep=1pt},
  axisLabel/.style={font=\small, inner sep=1pt},
  leaderArrow/.style={->, >=stealth, line width=0.35pt, shorten >=1pt}
]
\begin{axis}[
  axis lines=middle,
  axis line style={-stealth, line width=0.55pt},
  xlabel={$x$}, ylabel={$y$},
  xlabel style={below right},
  ylabel style={above left},
  xmin=-1, xmax=5,
  ymin=-1.4, ymax=6,
  xtick={1,2,3,4},
  ytick={1,2,3,4,5},
  tick style={line width=0.35pt, black},
  tick label style={font=\scriptsize},
  width=7.5cm,
  height=6cm,
  clip=false
]
  \node[axisLabel, anchor=north east, xshift=-2pt, yshift=-2pt]
    at (axis cs:0,0) {$\mathrm{O}$};
  \addplot[mark=none, domain=-1:5, samples=201, smooth, line width=0.7pt]
    {0.5*(x-2)^2+1};
  \node[graphLabel, anchor=west, xshift=4pt] at (axis cs:3.35,2.3) {$y=f(x)$};
  \draw[densely dashed, gray, line width=0.4pt]
    (axis cs:2,0) -- (axis cs:2,1);
  \addplot[only marks, mark=*, mark size=1.4pt] coordinates {(2,1)};
\end{axis}
\end{tikzpicture}
\end{document}
```

## Shaded Region Between Curves

```latex
\documentclass[border=12pt]{standalone}
\usepackage{pgfplots}
\pgfplotsset{compat=1.18}
\usepgfplotslibrary{fillbetween}

\begin{document}
\begin{tikzpicture}[
  pointLabel/.style={font=\small, inner sep=1pt},
  graphLabel/.style={font=\small, inner sep=1pt},
  axisLabel/.style={font=\small, inner sep=1pt},
  leaderArrow/.style={->, >=stealth, line width=0.35pt, shorten >=1pt}
]
\begin{axis}[
  axis lines=middle,
  axis line style={-stealth, line width=0.6pt},
  xlabel={$x$}, ylabel={$y$},
  xlabel style={below right},
  ylabel style={above left},
  xmin=-0.5, xmax=3.5,
  ymin=-0.9, ymax=5,
  xtick={1,2,3},
  ytick={1,2,3,4},
  tick label style={font=\scriptsize},
  width=7cm,
  height=6cm,
  clip=false
]
  \node[axisLabel, anchor=north east, xshift=-2pt, yshift=-2pt]
    at (axis cs:0,0) {$\mathrm{O}$};
  \addplot[mark=none, domain=-0.5:3.5, samples=201, smooth, line width=0.7pt, name path=f]
    {x^2};
  \addplot[mark=none, domain=-0.5:3.5, samples=2, line width=0.7pt, name path=g]
    {2*x};
  \addplot[fill=gray!25, draw=none]
    fill between[of=f and g, soft clip={domain=0:2}];
  \node[graphLabel, anchor=south east, xshift=-4pt, yshift=3pt] at (axis cs:2.05,4.95) {$y=x^2$};
  \node[graphLabel, anchor=north west, xshift=4pt, yshift=-3pt] at (axis cs:2.55,4.55) {$y=2x$};
\end{axis}
\end{tikzpicture}
\end{document}
```

## Last-Resort Leader Arrow Pattern

Use this only when moving the label to a clear empty area makes the target ambiguous. Prefer moving the label, increasing axis margins, or shortening the label first. Draw the arrow before the label and start it from an explicit empty coordinate, not from a text-node anchor. Prefer a gentle curved route with `to[out=..., in=...]`; use a straight segment only when it is visibly clear.

```latex
\draw[leaderArrow]
  (axis cs:3.15,3.0) to[out=230,in=45] (axis cs:3.05,2.05);
\node[graphLabel, anchor=south west]
  at (axis cs:3.3,3.1) {$y=x-1$};
```
