# E1 · 선 굵기 계층 (Line Weight Hierarchy)

## 목적
도형 내 모든 선에는 **의미 기반 굵기 계층**이 필요하다. 한 도형에서 굵기 3–5종이 공존하되, 각 종은 역할이 명확해야 한다.

## 프리셋별 선 굵기 Lookup Table (★P11 확정 · canonical)

| 프리셋 | 주도형(main) | 강조 엣지(highest emphasis) | 보조선(aux) | 축(axis) | 격자(grid) |
|--------|--------------|----------------------------|-------------|----------|-----------|
| **exam (수능)** | **0.5pt** | 0.5pt (강조 사용 안 함) | 0.4pt dashed | 0.5pt | 사용 안 함 |
| textbook (EBS/교과서) | 0.65pt | **1.0pt (accent)** | 0.4pt dashed | 0.8pt | 0.3pt densely dotted |
| workbook (쎈 등) | 0.55pt | 0.8pt | 0.4pt dashed | 0.6pt | 사용 안 함 |
| academy (학원) | 0.45pt | 0.6pt | 0.35pt dashed | 0.5pt | 사용 안 함 |
| modern (현대) | 0.8pt | **1.2pt (accent)** | 0.6pt dashed | 0.8pt | 0.3pt |

> **E1 이전 버전의 "1.0pt 주도형"은 exam 프리셋이 아니라 textbook/modern의 accent/highest-emphasis 선에만 해당한다.**
> A1(수능) 및 SUMMARY-comparison-table의 `main_line_pt = 0.50`은 정확한 canonical 값이다. exam 프리셋 main line은 **0.5pt**로 확정.

## 역할별 계층 일반 가이드 (프리셋 무관 원칙)

| 역할 | 굵기 (pt) | TikZ 키워드 | 용도 |
|------|----------|------------|------|
| 주도형 (main) | 0.45–0.8 | `line width=Xpt` (프리셋 표) | 다각형 외곽, 문제의 핵심 도형 |
| 강조 엣지 (emphasis) | 0.8–1.2 | `line width=1pt–1.2pt` | textbook/modern의 accent, 구하는 경로 강조 |
| 보조선 (aux) | 0.35–0.45 | `thin`, `dashed` | 수선, 중선, 각 이등분선, 작도선 |
| 축 (axis) | 0.5–0.8 | `semithick` | x/y축 본선 |
| 격자 (grid) | 0.3 | `very thin, densely dotted` | 좌표평면 격자 |
| 눈금 (tick) | 0.4 | `thin` | 축 눈금 짧은 표시선 |
| 뒷면 엣지 (3D hidden) | 0.3 | `very thin, dashed` | 3D 도형의 보이지 않는 모서리 |

## TikZ 키워드 ↔ pt 매핑 (기본값)
```
ultra thin    = 0.1pt
very thin     = 0.2pt
thin          = 0.4pt  ← default
semithick     = 0.6pt
thick         = 0.8pt
very thick    = 1.2pt
ultra thick   = 1.6pt
```

## 코드 예시 (exam 프리셋 기준 · main 0.5pt)
```latex
\begin{tikzpicture}[
  main/.style={line width=0.5pt},           % exam canonical (textbook=0.65pt, modern=0.8pt)
  aux/.style={thin, dashed},                % 보조선 0.4pt
  axis/.style={line width=0.5pt, ->, >=stealth},
  grid/.style={very thin, gray!30, densely dotted},
  tick/.style={thin}
]
  \draw[grid] (-2,-2) grid (5,5);
  \draw[axis] (-2,0) -- (5,0) node[right] {$x$};
  \draw[axis] (0,-2) -- (0,5) node[above] {$y$};
  \draw[main] (0,0) -- (3,0) -- (3,4) -- cycle;  % 삼각형
  \draw[aux] (3,0) -- (0,4);                      % 보조 대각선
\end{tikzpicture}
```

## 계층 위반 시나리오 (피할 것)
- **모든 선 1pt**: 시각 평탄화 → 핵심이 안 보임
- **보조선이 주선보다 굵음**: 정보 위계 역전
- **격자가 0.5pt 이상**: 도형을 시각적으로 압도

## 수능 스타일 확정치 (A1·SUMMARY 교차검증)
- 주도형 **0.5pt** 균일, 보조선 0.4pt dashed — 2계층
- 격자는 **사용하지 않거나** 매우 옅게 (gray!20)
- EBS/교과서는 3–4계층 (주 0.65pt + accent 1.0pt + 보조 0.4pt + 축 0.8pt)
- ("수능 주도형 1.0pt"라는 이전 기술은 오류. 정정 완료.)
