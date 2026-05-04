# TKZ-PATTERNS — 재사용 가능 스니펫 총집합

## 사용 안내

이 문서의 모든 코드 블록은 **복사 → 붙여넣기 → 즉시 컴파일 가능**합니다.
각 스니펫에 필요한 `\usepackage`와 `\usetikzlibrary`가 명시되어 있습니다.
프리셋별 스타일 차이(선 굵기, 폰트 크기)는 `research/03_typography/preambles/` 참조.

---

## Preamble Presets

### preset-exam (수능·평가원)
```latex
\documentclass[border=15pt,10pt]{standalone}
\usepackage{tkz-euclide}
\tkzSetUpLine[line width=0.5pt,color=black]
\tkzSetUpLabel[font=\small]
\tkzSetUpPoint[size=0]
\tikzset{aux/.style={line width=0.4pt,dashed}}
```
흑백, 0.5pt main, `\small`(9pt) 라벨, size=0 점, 색상 사용 안 함.

### preset-textbook (EBS/교과서)
```latex
\documentclass[border=15pt,10pt]{standalone}
\usepackage{tkz-euclide}
\usetikzlibrary{patterns}
\definecolor{accent}{HTML}{FF6B35}
\tkzSetUpLine[line width=0.65pt,color=black]
\tkzSetUpLabel[font=\small]
\tkzSetUpPoint[size=0]
\tikzset{aux/.style={line width=0.4pt,dashed}}
\tikzset{highlight/.style={line width=0.9pt,color=accent}}
```
2-tone(흑+accent), 0.65pt main, `\small` 라벨, accent 강조선 1.0pt.

### preset-workbook (문제집)
```latex
\documentclass[border=15pt,10pt]{standalone}
\usepackage{tkz-euclide}
\tkzSetUpLine[line width=0.55pt,color=black]
\tkzSetUpLabel[font=\footnotesize]
\tkzSetUpPoint[size=0]
\tikzset{aux/.style={line width=0.4pt,dashed}}
```
0.55pt main, `\footnotesize`(8pt) 라벨, 컴팩트 레이아웃.

### preset-academy (학원 프린트)
```latex
\documentclass[border=10pt,10pt]{standalone}
\usepackage{tkz-euclide}
\tkzSetUpLine[line width=0.45pt,color=black]
\tkzSetUpLabel[font=\scriptsize]
\tkzSetUpPoint[size=0]
\tikzset{aux/.style={line width=0.35pt,dashed}}
```
0.45pt main, `\scriptsize`(7pt), border 축소, 밀도 최대.

### preset-modern (현대/IB)
```latex
\documentclass[border=20pt,11pt]{standalone}
\usepackage{tkz-euclide}
\usetikzlibrary{patterns,shadings}
\definecolor{modBlue}{HTML}{2563EB}
\definecolor{modOrange}{HTML}{F97316}
\tkzSetUpLine[line width=0.8pt,color=black]
\tkzSetUpLabel[font=\normalsize]
\tkzSetUpPoint[size=2.0,color=modBlue,fill=modBlue]
\tikzset{aux/.style={line width=0.6pt,dashed,color=gray!60}}
```
0.8pt main, `\normalsize`(10pt), 4색 팔레트, 점 강조 size=2.

---

## Basic Methods (1-3)

skill.md의 canonical Methods. 상세는 `.claude/skills/geometry-figure/skill.md` L788-L917.

### Method 1 — `\tkzLabelSegment` 인라인 (skill.md L790-L795)
```latex
\documentclass[border=15pt]{standalone}
\usepackage{tkz-euclide}
\begin{document}
\begin{tikzpicture}
  \tkzDefPoints{0/0/A, 5/0/B, 2.5/4/C}
  \tkzDrawPolygon(A,B,C)
  \tkzLabelSegment[below](A,B){$5$}
  \tkzLabelSegment[fill=white,inner sep=2pt](A,C){$4$}
  \tkzDrawPoints[size=0](A,B,C)
  \tkzLabelPoint[above](C){$\mathrm{C}$}
  \tkzLabelPoint[below left](A){$\mathrm{A}$}
  \tkzLabelPoint[below right](B){$\mathrm{B}$}
\end{tikzpicture}
\end{document}
```

### Method 2 — 점선 호 치수선 (skill.md L797-L858)
```latex
\documentclass[border=15pt]{standalone}
\usepackage{tkz-euclide}
\begin{document}
\begin{tikzpicture}
  \tkzDefPoints{0/0/B, 5/0/C, 2.5/4/A}
  \tkzDrawPolygon(A,B,C)
  \draw[dashed] (B) to[bend right=20]
    node[midway, fill=white, inner sep=2pt, font=\small] {$5\,\mathrm{cm}$} (C);
  \tkzDrawPoints[size=0](A,B,C)
  \tkzLabelPoint[above](A){$\mathrm{A}$}
  \tkzLabelPoint[below left](B){$\mathrm{B}$}
  \tkzLabelPoint[below right](C){$\mathrm{C}$}
\end{tikzpicture}
\end{document}
```

### Method 3 — 오프셋 보조선 (skill.md L860-L908)
```latex
\documentclass[border=15pt]{standalone}
\usepackage{tkz-euclide}
\begin{document}
\begin{tikzpicture}
  \tkzDefPoints{0/0/A, 6/0/B}
  \tkzDrawSegment(A,B)
  \coordinate (dA) at ($(A)!0.5cm!-90:(B)$);
  \coordinate (dB) at ($(B)!0.5cm!90:(A)$);
  \draw[dashed, thin] (A) -- (dA);
  \draw[dashed, thin] (B) -- (dB);
  \draw[thin] (dA) to[bend right=20] node[midway, below, font=\small] {$6$} (dB);
  \tkzDrawPoints[size=0](A,B)
  \tkzLabelPoint[above left](A){$\mathrm{A}$}
  \tkzLabelPoint[above right](B){$\mathrm{B}$}
\end{tikzpicture}
\end{document}
```

---

## Advanced Patterns (D4-D10)

### Pattern D4 — 짧은 수평 변 tuned (Method 2 변형)
- **사용**: L < 4cm 수평 외곽 변
- **결정 트리 분기**: Priority 7, L<4

```latex
\documentclass[border=15pt]{standalone}
\usepackage{tkz-euclide}
\begin{document}
\begin{tikzpicture}
  \tkzDefPoints{0/0/A, 3/0/B}
  \tkzDrawSegment(A,B)
  \draw[dashed] (A) to[bend right=30]
    node[midway, fill=white, inner sep=2pt, font=\footnotesize] {$3$} (B);
  \tkzDrawPoints[size=0](A,B)
  \tkzLabelPoint[above left](A){$\mathrm{A}$}
  \tkzLabelPoint[above right](B){$\mathrm{B}$}
\end{tikzpicture}
\end{document}
```

### Pattern D5 — 수직 변 외측 오프셋
- **사용**: 수직 외곽 변
- **결정 트리 분기**: Priority 6

```latex
\documentclass[border=15pt]{standalone}
\usepackage{tkz-euclide}
\begin{document}
\begin{tikzpicture}
  \tkzDefPoints{0/0/B, 0/4/A}
  \tkzDrawSegment(A,B)
  \coordinate (dA) at ($(A)!0.5cm!-90:(B)$);
  \coordinate (dB) at ($(B)!0.5cm!90:(A)$);
  \draw[dashed, thin] (A) -- (dA);
  \draw[dashed, thin] (B) -- (dB);
  \draw[thin] (dA) to[bend right=20]
    node[midway, left, font=\small] {$4$} (dB);
  \tkzDrawPoints[size=0](A,B)
  \tkzLabelPoint[right](A){$\mathrm{A}$}
  \tkzLabelPoint[right](B){$\mathrm{B}$}
\end{tikzpicture}
\end{document}
```

### Pattern D6 — 경사 변 외측 오프셋
- **사용**: 경사 외곽 변 (수평/수직 아닌 사선)
- **결정 트리 분기**: Priority 5

```latex
\documentclass[border=15pt]{standalone}
\usepackage{tkz-euclide}
\begin{document}
\begin{tikzpicture}
  \tkzDefPoints{0/0/A, 4/3/B}
  \tkzDrawSegment(A,B)
  \coordinate (dA) at ($(A)!0.4cm!90:(B)$);
  \coordinate (dB) at ($(B)!0.4cm!-90:(A)$);
  \draw[dashed, thin] (A) -- (dA);
  \draw[dashed, thin] (B) -- (dB);
  \draw[thin] (dA) to[bend left=20]
    node[midway, above, font=\small] {$5$} (dB);
  \tkzDrawPoints[size=0](A,B)
  \tkzLabelPoint[below left](A){$\mathrm{A}$}
  \tkzLabelPoint[above right](B){$\mathrm{B}$}
\end{tikzpicture}
\end{document}
```

### Pattern D7 — 2-layer 평행 스택
- **사용**: 같은 변에 2개 치수선
- **결정 트리 분기**: Priority 2, S=2

```latex
\documentclass[border=15pt]{standalone}
\usepackage{tkz-euclide}
\begin{document}
\begin{tikzpicture}
  \tkzDefPoints{0/0/A, 6/0/B}
  \tkzDefPointOnLine[pos=0.4](A,B) \tkzGetPoint{M}
  \tkzDrawSegment(A,B)
  \tkzDrawPoints[size=0](A,B,M)
  % Layer 1: AM (0.5cm offset)
  \coordinate (d1A) at ($(A)!0.5cm!-90:(B)$);
  \coordinate (d1M) at ($(M)!0.5cm!-90:(B)$);
  \draw[dashed, thin] (A) -- (d1A);
  \draw[dashed, thin] (M) -- (d1M);
  \draw[thin] (d1A) to[bend right=20]
    node[midway, below, font=\footnotesize] {$a$} (d1M);
  % Layer 2: AB (0.9cm offset)
  \coordinate (d2A) at ($(A)!0.9cm!-90:(B)$);
  \coordinate (d2B) at ($(B)!0.9cm!90:(A)$);
  \draw[dashed, thin] (A) -- (d2A);
  \draw[dashed, thin] (B) -- (d2B);
  \draw[thin] (d2A) to[bend right=15]
    node[midway, below, font=\footnotesize] {$a+b$} (d2B);
  \tkzLabelPoint[above left](A){$\mathrm{A}$}
  \tkzLabelPoint[above](M){$\mathrm{M}$}
  \tkzLabelPoint[above right](B){$\mathrm{B}$}
\end{tikzpicture}
\end{document}
```

### Pattern D8 — 3+layer 누적 스택
- **사용**: 3개 이상 치수선 (base=0.5, step=0.4)
- **결정 트리 분기**: Priority 2, S>=3
- 구현: D7과 동일 패턴, offset을 0.5/0.9/1.3cm으로 반복.

### Pattern D9 — Leader 외부 배치
- **사용**: 짧은 변(L<2cm) + 긴 라벨(C/L>=2)
- **결정 트리 분기**: Priority 3

```latex
\documentclass[border=15pt]{standalone}
\usepackage{tkz-euclide}
\begin{document}
\begin{tikzpicture}
  \tkzDefPoints{0/0/A, 1.5/0/B}
  \tkzDrawSegment(A,B)
  \coordinate (mid) at ($(A)!0.5!(B)$);
  \coordinate (leader) at ($(mid)+(0,-0.7)$);
  \draw[thin] (mid) -- (leader) node[below, font=\footnotesize] {$1.5\,\mathrm{cm}$};
  \tkzDrawPoints[size=0](A,B)
  \tkzLabelPoint[above left](A){$\mathrm{A}$}
  \tkzLabelPoint[above right](B){$\mathrm{B}$}
\end{tikzpicture}
\end{document}
```

### Pattern D10 — Arc/Radial (호·반경)
- **사용**: 원호 길이·부채꼴 치수
- **결정 트리 분기**: Priority 4

```latex
\documentclass[border=15pt]{standalone}
\usepackage{tkz-euclide}
\begin{document}
\begin{tikzpicture}
  \tkzDefPoint(0,0){O}
  \tkzDefPoint(3,0){A}
  \tkzDefPointBy[rotation=center O angle 60](A) \tkzGetPoint{B}
  \tkzDrawArc(O,A)(B)
  \tkzDrawSegments(O,A O,B)
  % 외측 호 치수 (1.2배 반경)
  \draw[dashed, thin] ($(O)!1.2!(A)$) arc[start angle=0, end angle=60, radius=3.6cm]
    node[midway, above right, font=\small] {$\ell$};
  \tkzDrawPoints[size=0](O,A,B)
  \tkzLabelPoint[below](O){$\mathrm{O}$}
  \tkzLabelPoint[right](A){$\mathrm{A}$}
  \tkzLabelPoint[above](B){$\mathrm{B}$}
\end{tikzpicture}
\end{document}
```

---

## Typography Utilities

### `\ptlab` — 점 라벨 (preamble 유틸리티)
```latex
\newcommand{\ptlab}[3][]{\tkzLabelPoint[#1](#2){$\mathrm{#3}$}}
% 사용: \ptlab[above]{A}{A}  →  \tkzLabelPoint[above](A){$\mathrm{A}$}
```

### `\angdeg` — 각도 표기
```latex
\newcommand{\angdeg}[1]{#1^\circ}
% 사용: $\angdeg{60}$  →  60°
```

### 단위 간격 규칙
```latex
$4\,\mathrm{cm}$          % thin space (\,) + upright 단위
$60^\circ$                 % 각도: ^\circ 직접
$\overline{\mathrm{AB}}$   % 선분 표기
$\triangle\mathrm{ABC} \cong \triangle\mathrm{DEF}$  % 합동 (기하)
```

---

## Placement Templates

### 8방위 정점 라벨 스니펫
```latex
\documentclass[border=15pt]{standalone}
\usepackage{tkz-euclide}
\begin{document}
\begin{tikzpicture}
  \tkzDefPoints{0/0/B, 5/0/C, 2/4/A}
  \tkzDrawPolygon(A,B,C)
  % 외각 이등분선 방향 → 자동 배치
  \tkzDefTriangleCenter[centroid](A,B,C) \tkzGetPoint{G}
  \tkzDrawPoints[size=0](A,B,C)
  \tkzAutoLabelPoints[center=G](A,B,C)
\end{tikzpicture}
\end{document}
```

### 각도 pos-by-theta 스니펫
```latex
\documentclass[border=15pt]{standalone}
\usepackage{tkz-euclide}
\begin{document}
\begin{tikzpicture}
  \tkzDefPoints{0/0/B, 5/0/C, 1/3.5/A}
  \tkzDrawPolygon(A,B,C)
  % 넓은 각(~70°): size=0.8, pos=1.2
  \tkzMarkAngle[size=0.8](A,B,C)
  \tkzLabelAngle[pos=1.2](A,B,C){$70^\circ$}
  % 좁은 각(~25°): size=0.6, pos=1.5
  \tkzMarkAngle[size=0.6](B,A,C)
  \tkzLabelAngle[pos=1.5](B,A,C){$25^\circ$}
  \tkzDrawPoints[size=0](A,B,C)
  \tkzLabelPoint[above](A){$\mathrm{A}$}
  \tkzLabelPoint[below left](B){$\mathrm{B}$}
  \tkzLabelPoint[below right](C){$\mathrm{C}$}
\end{tikzpicture}
\end{document}
```

---

## Graph Handoff — pgfplots 최소 템플릿

```latex
\documentclass{standalone}
\usepackage{pgfplots}
\pgfplotsset{compat=1.18}
\begin{document}
\begin{tikzpicture}
  \begin{axis}[
    axis lines=middle,
    xlabel=$x$, ylabel=$y$,
    xmin=-3, xmax=3, ymin=-1, ymax=5,
    samples=100, domain=-2.5:2.5,
    every axis x label/.style={at={(ticklabel* cs:1)}, anchor=west},
    every axis y label/.style={at={(ticklabel* cs:1)}, anchor=south},
  ]
    \addplot[thick, blue] {x^2};
    \addplot[thick, red, dashed, domain=-1:2] {2*x - 1};
    \node[above right] at (axis cs:2,4) {$y=x^2$};
    \node[below right] at (axis cs:2,3) {$y=2x-1$};
  \end{axis}
\end{tikzpicture}
\end{document}
```

상세 참조: `research/06_graphs-coords/F1-F4`, `examples/graph-01.tex`

---

## 3D Handoff — tikz-3dplot 최소 템플릿

```latex
\documentclass{standalone}
\usepackage{tikz}
\usepackage{tikz-3dplot}
\tdplotsetmaincoords{70}{110}
\begin{document}
\begin{tikzpicture}[tdplot_main_coords, scale=1.5]
  % 정육면체 (visible edges)
  \draw[thick] (0,0,0) -- (1,0,0) -- (1,1,0) -- (0,1,0) -- cycle;
  \draw[thick] (0,0,1) -- (1,0,1) -- (1,1,1) -- (0,1,1) -- cycle;
  \draw[thick] (0,0,0) -- (0,0,1);
  \draw[thick] (1,0,0) -- (1,0,1);
  \draw[thick] (1,1,0) -- (1,1,1);
  % hidden edge
  \draw[dashed, thin] (0,1,0) -- (0,1,1);
  % labels
  \node[below left] at (0,0,0) {$\mathrm{A}$};
  \node[below right] at (1,0,0) {$\mathrm{B}$};
  \node[above right] at (1,1,0) {$\mathrm{C}$};
  \node[above] at (0,0,1) {$\mathrm{E}$};
\end{tikzpicture}
\end{document}
```

상세 참조: `research/07_solid-3d/G1-G3`, `examples/solid-01.tex`
