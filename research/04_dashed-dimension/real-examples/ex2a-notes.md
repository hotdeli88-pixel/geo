# ex2a-notes · 2.md 두 번째 문단(평행사변형) 개선 노트

> `2.md`는 세 문제로 구성된다. 이 노트는 **두 번째 문단(평행사변형 ABCD, BP=4, MN=?)**만 다룬다.
> 첫 문단(이등변 ∠B=54°)은 `ex2b-*`, 세 번째 문단(사다리꼴 AD∥EF∥BC)은 `ex2c-*` 참조.

## 원 문제
평행사변형 ABCD, 점 M과 N은 각각 선분 BC, CD의 중점. P=AM과 BD의 교점. BP=4 cm, MN=?

## 적용한 AXIS D 규칙

### Pattern D6 (경사 변 오프셋 호) — BP=4 치수선
- 선분 BP는 **경사**(B 좌하 → P 내부 대각선 상)
- **법선 외측**(외쪽) 선택 → `!0.4cm!90:(P)`와 `!-90:(B)`로 offset 계산
- `bend left=20` (진행 방향 왼쪽 = 외측)
- 라벨 `left=2pt`로 호에서 2pt 떨어진 왼쪽 배치

### Method 1 (skill.md 기본, 내부 선분) — MN=x
- MN은 **사각형 내부 선분**이라 외측 치수선 불가
- → `\tkzLabelSegment[midway, fill=white, inner sep=2pt]`로 선분 위에 라벨
- 기존 test_figures/fig2.tex의 `below right` 방위는 충돌 위험 → `midway + fill=white`가 더 안전

### D5 (동치 마크 2계층)
- `|`: BM=MC (M 중점)
- `||`: CN=ND (N 중점)
- `size=3pt` 고정

### D7 (방향)
- M: `below` (BC의 아래, 사각형 바깥)
- N: `right` (CD의 오른쪽 외측)
- P: `above left` (내부 교점이므로 왼쪽 위로 살짝)

## 기존 test_figures/fig2.tex 대비 개선
1. **BP 치수선의 offset 방향**: 원본은 `!0.4cm!90:(P)`와 `!-90:(B)` + `bend left` — 본 개선판은 동일하나 **font=\small 명시** (원본에도 있음, 확인)
2. **MN 라벨**: 원본 `below right` → fill=white 방식으로 변경 (선분 위/아래 공간 부족 시 안정)
3. **점선 보조선 thin 명시**: 원본 `dashed`만 → `dashed, thin`으로 굵기 계층 명확화

## Decision tree 적용 결과
- BP: 경사 + L≈2.5 cm + C=1 → **Pattern D6** (offset=0.4 cm, bend=20, font=\small)
- MN: 내부 선분 → **Method 1 (skill.md canonical)** (font=\small)
