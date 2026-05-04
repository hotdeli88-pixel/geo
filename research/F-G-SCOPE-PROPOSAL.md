---
name: F/G Skill Scope Proposal
description: AXIS F(pgfplots) / AXIS G(tikz-3dplot) scope decision — handoff recipes
type: project
---

# F/G 스킬 범위 결정안

## 결정 (Decision)

**F/G는 `geometry-figure` 스킬의 `예외사항` 섹션 아래 "핸드오프 레시피(handoff
recipe)"로 유지한다. 핵심 스킬 범위는 변경하지 않는다.**

- 기존 `.claude/skills/geometry-figure/skill.md:1000-1006`의 예외사항(3D/함수
  그래프/비유클리드/애니메이션) 정책은 유지.
- 다만 "안내만 하고 끝"이 아니라, **최소 bridge snippet**과 참고 경로를 제공하여
  사용자가 다른 스킬·패키지로 이어갈 수 있게 한다.
- 이유: tkz-euclide는 2D 유클리드 작도 전용이며, pgfplots/tikz-3dplot은 별도
  문법·좌표계·컴파일 특성을 가진다. 한 스킬에 모두 담으면 결정 트리가 폭증하고
  품질을 보장하기 어렵다. Codex 리뷰도 "범위 확장 전에 F5-F8, G4/G5 부재"를
  지적함(§1 AXIS F/G, §5 Missing Pieces).

## F · pgfplots 그래프 핸드오프

### 언제 이 레시피를 호출하는가
- 사용자가 "함수 그래프를 그려달라", "$y=x^2$ 곡선과 접선", "좌표평면 위의 영역"
  등 **함수·좌표평면 시각화**를 요청할 때.
- `\addplot`, `axis`, `domain=`, `samples=`가 필요한 작업.

### 필요한 패키지
```latex
\usepackage{pgfplots}
\pgfplotsset{compat=1.18}
```

### 사용자가 제공해야 할 입력
1. 함수식 (예: `f(x) = x^2 - 2x + 1`)
2. 정의역/치역 (예: `x ∈ [-2, 4]`)
3. 표시할 추가 요소 (접선·점근선·영역 색칠 여부)
4. 축 스타일 (수능 스타일 간이 축 vs 격자 포함 상세 축)

### 참고 경로
- `research/06_graphs-coords/F1-axes.md` — 축 스타일 3종 (간이/표준/격자)
- `research/06_graphs-coords/F2-ticks-grid.md` — 눈금·격자 규칙
- `research/06_graphs-coords/F3-curves.md` — 곡선 기본 + `samples` 권장값
- `research/06_graphs-coords/F4-regions-asymptotes.md` — 영역 채움·점근선
- `research/06_graphs-coords/examples/graph-01.tex` — 실제 예시 파일

### 최소 bridge snippet
```latex
\documentclass{standalone}
\usepackage{pgfplots}
\pgfplotsset{compat=1.18}
\begin{document}
\begin{tikzpicture}
  \begin{axis}[
    axis lines=middle, xlabel=$x$, ylabel=$y$,
    xmin=-3, xmax=3, ymin=-1, ymax=4,
    samples=100, domain=-2:2,
  ]
    \addplot[thick, blue] {x^2};
  \end{axis}
\end{tikzpicture}
\end{document}
```

## G · tikz-3dplot 입체도형 핸드오프

### 언제 이 레시피를 호출하는가
- 사용자가 "정육면체", "원뿔의 절단면", "삼각뿔 전개도" 등 **3D 입체**를
  요청할 때.
- 깊이 투영(숨은선)이 필요한 작업.

### 필요한 패키지
```latex
\usepackage{tikz}
\usepackage{tikz-3dplot}
```

### 사용자가 제공해야 할 입력
1. 입체 종류 (정육면체/직육면체/원기둥/원뿔/구/사면체 등)
2. 치수 (예: 한 변 4, 높이 5)
3. 절단면·단면·전개도 여부
4. 숨은선 처리 (점선 vs 생략)
5. 관측 각도 (기본 `\tdplotsetmaincoords{70}{110}`)

### 참고 경로
- `research/07_solid-3d/G1-projection.md` — 투영 각도 (tikz-3dplot 근사 한계
  명시)
- `research/07_solid-3d/G2-hidden-edges.md` — 숨은선 dashed 규칙
- `research/07_solid-3d/G3-preset-solids.md` — 5가지 프리셋 입체
- `research/07_solid-3d/examples/` — 실제 예시 파일 2개

### 최소 bridge snippet
```latex
\documentclass{standalone}
\usepackage{tikz}
\usepackage{tikz-3dplot}
\tdplotsetmaincoords{70}{110}
\begin{document}
\begin{tikzpicture}[tdplot_main_coords, scale=1.5]
  \draw[thick] (0,0,0) -- (1,0,0) -- (1,1,0) -- (0,1,0) -- cycle;
  \draw[thick] (0,0,1) -- (1,0,1) -- (1,1,1) -- (0,1,1) -- cycle;
  \draw[thick] (0,0,0) -- (0,0,1);
  \draw[thick] (1,0,0) -- (1,0,1);
  \draw[thick] (1,1,0) -- (1,1,1);
  \draw[dashed, thin] (0,1,0) -- (0,1,1);
\end{tikzpicture}
\end{document}
```

## skill.md 권장 패치 (DO NOT 직접 수정)

`예외사항` 섹션 **뒤에** 아래 subsection을 추가한다. 기존 1000-1008 라인은
유지하고, 1008 라인 다음에 삽입한다.

```markdown
### 고급 확장 (예외사항 보강)

#### F · 함수 그래프 (pgfplots 핸드오프)
함수식·좌표평면 도식은 `tkz-euclide` 범위를 벗어나므로 `pgfplots`를 사용합니다.
사용자가 `y=f(x)` 그래프, 접선, 영역 색칠 등을 요청하면, 함수식·정의역·축
스타일(수능 간이 vs 상세)을 확인하고 `research/06_graphs-coords/` 경로의
F1-F4 노트와 `research/F-G-SCOPE-PROPOSAL.md`의 bridge snippet을 참조해 최소
예제를 제시합니다. 이때 `\usepackage{pgfplots}`와 `\pgfplotsset{compat=1.18}`을
preamble에 추가합니다.

#### G · 3D 입체도형 (tikz-3dplot 핸드오프)
3차원 입체 도식은 `tkz-euclide` 범위를 벗어나므로 `tikz-3dplot`를 사용합니다.
사용자가 정육면체·원뿔·절단면·전개도 등을 요청하면, 입체 종류·치수·숨은선
처리·관측 각도를 확인하고 `research/07_solid-3d/` 경로의 G1-G3 노트와
`research/F-G-SCOPE-PROPOSAL.md`의 bridge snippet을 참조해 최소 예제를
제시합니다. 관측 각도는 `\tdplotsetmaincoords{70}{110}`이 기본값이며, 숨은선은
`dashed, thin`으로 처리합니다.
```

## 근거 / 제약

- Codex §7 "예외사항" 섹션 "REPLACE or EXTEND" 권고와 일치.
- 핵심 스킬 문서 1000라인 초과를 피하기 위해 **2 단락씩**만 추가.
- F/G 상세는 `research/` 경로로 위임 → skill 로딩 비용 최소화.
- 사용자가 "더 자세한 F/G 지원이 필요"라고 요청하면 별도 스킬(`pgfplots-graph`,
  `tikz-3dplot-solid`)로 분리하는 것이 합리적이다.
