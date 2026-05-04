# F1 · 좌표축 (Axes) — pgfplots 기반

## 두 가지 접근

### 접근 A: `pgfplots` 환경 — 함수·데이터 플롯 (권장)
정식 그래프·수능 미적분 문항에 적합.

```latex
\usepackage{pgfplots}
\pgfplotsset{compat=1.18}

\begin{tikzpicture}
\begin{axis}[
  axis lines=middle,             % middle: 원점 교차 / left: 테두리
  xlabel={$x$}, ylabel={$y$},
  xlabel style={right},          % 축 끝 우측
  ylabel style={above},          % 축 끝 위쪽
  xmin=-1, xmax=4, ymin=-1, ymax=4,
  xtick={0,1,2,3}, ytick={0,1,2,3},
  axis line style={line width=0.8pt, -stealth},  % ★
  tick style={line width=0.4pt},
  label style={font=\small},
  tick label style={font=\footnotesize},
  extra x ticks={0}, extra x tick labels={$\mathrm{O}$},  % 원점 라벨
  extra x tick style={tick style={draw=none}, tick label style={anchor=north east}}
]
  \addplot[domain=0:3, samples=200, thick] {x^2};
\end{axis}
\end{tikzpicture}
```

### 접근 B: 순수 TikZ `\draw` — 간단 좌표평면 (초중등)
축+점+선분 수준에서 충분.

```latex
\begin{tikzpicture}[>=stealth]
  \draw[-stealth, line width=0.8pt] (-1,0) -- (5,0) node[below right] {$x$};
  \draw[-stealth, line width=0.8pt] (0,-1) -- (0,5) node[above left] {$y$};
  \node[below left] at (0,0) {$\mathrm{O}$};
\end{tikzpicture}
```

## 화살표 스타일 결정

| 스타일 | 외관 | 용도 | 추천 |
|--------|------|------|------|
| `->` | TikZ 기본 (`to`) | 부드러운 일반 | 비공식 |
| `-stealth` | 날카로운 삼각형 | 축·벡터 강조 | ★ **수능/교과서 표준** |
| `-latex` | 속 채운 삼각형 | 고전 LaTeX 스타일 | 오래된 교재 |
| `->|` | 끝 bar | 구간 표시 | 특수 |

**권장**: `\pgfplotsset{every axis/.append style={axis line style={-stealth}}}`

## 원점 라벨 (O)
pgfplots 기본은 원점 라벨이 없다. 한국 교과서는 대부분 `$\mathrm{O}$`를 명시한다:

```latex
% 방법 1: extra x ticks로 삽입
extra x ticks={0}, extra x tick labels={$\mathrm{O}$}

% 방법 2: 수동 node
\node[below left, font=\small] at (axis cs:0,0) {$\mathrm{O}$};
```

> 원점 라벨 위치: **below left** (축 아래-왼쪽 모서리). anchor=north east도 동등.

## 축 라벨 위치

| 축 | 한국 교과서 관례 | pgfplots 옵션 |
|----|--------------|---------------|
| x | **축 끝 오른쪽**, 축 위쪽 아래 | `xlabel style={right, below=0pt}` |
| y | **축 끝 위쪽**, 축 오른쪽 | `ylabel style={above, right=0pt}` |

> 주의: pgfplots 기본은 x라벨이 "축 아래 중앙"에 붙는다. 한국식 "축 끝"은 `xlabel near ticks`를 끄고 커스텀 위치를 지정해야 한다.

## 축선 스타일 (line width)
- 축: **0.8pt** (`thick`에 가까움)
- 눈금: **0.4pt**
- 격자: **0.3pt**, gray!30 (F2 참조)

## 체크리스트
- [ ] 화살표 `-stealth` 사용?
- [ ] 원점 `O` 라벨?
- [ ] x/y 라벨이 축 끝에?
- [ ] 축 line width 0.8pt?
