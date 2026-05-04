# ex2c-notes · 2.md 세 번째 문단(사다리꼴) 개선 노트

> `2.md`는 세 문제로 구성된다. 이 노트는 **세 번째 문단(사다리꼴 AD∥EF∥BC, EF=?)**만 다룬다.

## 원 문제
사다리꼴 ABCD에서 AD ∥ EF ∥ BC이고, AE = EB, DF = FC. AD = 15 cm, BC = 21 cm일 때 EF = ?

## 구조 해석
- E, F는 각각 AB, DC의 중점.
- 사다리꼴 중선(평균선) 정리: EF = (AD + BC)/2 = (15 + 21)/2 = **18 cm**.

## 적용한 AXIS D 규칙

### Pattern D4 (Method 2의 치수 변형) — 두 수평변 치수선
- **AD 위쪽**: `bend left=20` (진리표 #1: 좌→우 draw에서 bend left = 북쪽)
- **BC 아래쪽**: `bend right=15` (진리표 유사: 좌→우 draw에서 bend right = 남쪽)
- 라벨은 `fill=white, inner sep=2pt, font=\small` (skill.md Method 2와 일치)
- 단위 표기: `$15\,\mathrm{cm}$` (P5 `\,\mathrm{cm}` 채택)

### Method 1 (skill.md canonical) — 내부 평행선 EF
- EF는 **사다리꼴 내부**이므로 외측 치수선 불가
- `\tkzLabelSegment[midway, fill=white, inner sep=2pt, font=\small](E,F){$x$}`

### 동치 마크 2계층 (D5)
- `|`: AE = EB (E가 AB 중점)
- `||`: DF = FC (F가 DC 중점)

### D7 (방향)
| 변 | 외측 | draw | bend |
|----|------|------|------|
| AD 윗변 | 위(북) | A→D (좌→우) | `bend left=20` |
| BC 아랫변 | 아래(남) | B→C (좌→우) | `bend right=15` |

> bend 값 L=6/10에 따라 진리표 기준 15–20 선택.

## Decision tree 적용 결과
- AD/BC: 수평 + L≥5 + C=6 (`15\,\mathrm{cm}`) → **Pattern D4** (Method 2 tuned, bend=15–20, font=\small)
- EF: 내부 선분 → **Method 1 (skill.md canonical)** (font=\small)

## 이전 리서치(DECISION-TREE.md Ex.C) 오매핑 정정
- 기존 Ex.C는 이 사다리꼴 문제를 `3.md`에 매핑 → **잘못**.
- 올바른 매핑: `2.md` 세 번째 문단 → 이 파일(ex2c).
- `3.md`는 별도의 20° 이등변 문제(ex3) 대상.
