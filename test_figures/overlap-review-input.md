# 3D 도형 라벨 겹침 해결 이력 (검토 요청)

## 컨텍스트
- 문제: 좌표공간 구 + 두 평면이 만든 두 원의 교점 (수능형 3D 기하)
- 패키지: `tikz-3dplot` (`\tdplotsetmaincoords{72}{115}`)
- 스킬: `.claude/skills/gf2/skill.md` (현재 § G 섹션 = 3D 핸드오프, 매우 간략)
- 자동 검증 도구 `verify-overlap.py` 는 **2D dim 라벨 vs 도형선**만 감지 — 3D 케이스는 커버하지 않음.
- 현재 figure: `test_figures/sphere-two-circles.tex`

## 관측된 겹침 패턴 (3D 특유)
1. **축 라벨 ↔ 점 라벨 충돌**: 3D x축은 화면 좌하 방향으로 투영되는데 점 A=(a,0,0) 도 같은 방향. 화살표 팁에 둔 `$x$` 가 점 라벨 `A` 와 시각적으로 합쳐짐.
2. **사라지는 라벨**: 보조 라벨 `S` (구 이름)을 좌표 (-7,-7,7) 부근에 두었더니 다른 요소 뒤에 묻혀 안 보임.
3. **anchor 방향이 직관 어긋남**: `[above right]` 등의 방향 키워드는 **2D 화면 좌표** 기준으로 해석되지, 3D 좌표 기준이 아님 → 3D에서의 "오른쪽"이 화면에서는 다른 방향.

## 이터레이션 1 (초안 — 실패)
```latex
\draw[->, thin, gray!80] (-2,0,0) -- ({\axx + 4}, 0, 0) node[below, black] {$x$};
\node[below=2pt] at (A) {$\mathrm{A}\,(a,\,0,\,0)$};
\node[above right=2pt] at (B) {$\mathrm{B}\,(0,\,10\sqrt{2},\,0)$};
\node[gray] at (-7, -7, 7) {$S$};
```
**결과**: x 라벨이 "A(a, 0, x 0)" 처럼 A 좌표 표기 안에 박힘. S 가 안 보임.

## 이터레이션 2 (라벨 단순화)
```latex
\node[below=4pt] at (A) {$\mathrm{A}$};
\node[right=4pt] at (B) {$\mathrm{B}$};
% 축 라벨은 [above right]로 변경
```
**결과**: A 라벨과 x 라벨이 여전히 인접 (둘 다 좌하 영역).

## 이터레이션 3 (해결)
```latex
\draw[->, thin, gray!80] (-3,0,0) -- ({\axx + 7}, 0, 0) node[below, black] {$x$};
\draw[->, thin, gray!80] (0,-3,0) -- (0, {\bxy + 6}, 0) node[right, black] {$y$};
\node[below left=2pt]  at (A) {$\mathrm{A}$};
\node[below right=2pt] at (B) {$\mathrm{B}$};
\node[gray!70!black] at (-6, -6, 7) {$S$};
```
**결과**: 모두 분리됨. 핵심 변경 = 축을 라벨 점보다 **충분히 길게** 빼서 화살표 팁이 점에서 시각적으로 격리됨.

## 검토 요청
1. 위 3D 라벨 겹침 해결 과정의 진단·처치가 일반화 가능한지 평가.
2. `gf2/skill.md` § G (3D 핸드오프)에 추가할 **체크리스트/규칙**을 5–8개로 정리.
3. `verify-overlap.py` 를 3D에 어떻게 확장할지 (또는 별도 도구가 필요한지) 짧게 의견.
4. 본 풀이 figure 자체에서 **남아 있는** 시각 이슈가 있다면 지적.
