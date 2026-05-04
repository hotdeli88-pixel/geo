# D5 · Equality Marks (동치 마킹) 규격

> **정의**: 두 선분의 **길이가 같음**을 나타내는 작은 수직 스트로크 (`|`, `||`, `|||`).
> 두 각이 같음을 나타내는 호 위 스트로크도 포함.

---

## 1. 마크 종류별 용도

| 마크 | tkz-euclide `mark=...` | 의미 |
|------|----------------------|------|
| `\|` | `\|` | 첫 번째 동치 집합 (예: AB=AC) |
| `\|\|` | `\|\|` | 두 번째 동치 집합 |
| `\|\|\|` | `\|\|\|` | 세 번째 동치 집합 |
| `/` | `s` (slash) | 대안 표기 (일부 출판사) |
| `//` | `ss` | 대안 |
| `>` `>>` | `>` `>>` | 평행 마크 (변이 서로 평행) |
| `x` | `x` | 동치의 4번째 집합 (드묾) |

**한국 교과서 관례**: `|` 계열이 압도적 다수. `/`는 일부 문제집에서 사용.

---

## 2. 스트로크 길이·간격 규격

tkz-euclide는 내부적으로 **size 파라미터**로 조절.

```latex
\tkzMarkSegments[mark=|, size=3pt](A,B A,C)         % 짧은 변 (기본)
\tkzMarkSegments[mark=||, size=4pt](B,D D,C)        % 중간
\tkzMarkSegments[mark=|||, size=5pt](C,D C,E)       % 긴 변
```

| 변 길이 | size 권장값 |
|--------|-----------|
| ≤ 2cm | `size=2pt` |
| 2–5cm | `size=3pt` (기본) |
| 5–8cm | `size=4pt` |
| ≥ 8cm | `size=5pt` |

**스트로크 간 간격** (`||`, `|||`용):
- tkz-euclide 자동 계산 (size에 비례)
- 수동 조정은 `pos` 키로 위치 미세 이동 가능

---

## 3. 회전 (rotation)

기본적으로 tkz-euclide는 **선분에 수직**으로 마크. 평행 마크(`>`, `>>`)는 선분 방향 따라 회전.

```latex
% 기본 수직 (모든 | 계열)
\tkzMarkSegments[mark=|](A,B A,C)

% 각도 수동 조정 (거의 필요 없음)
\tkzMarkSegment[mark=|, pos=0.5, mark options={rotate=30}](A,B)
```

> **주의**: 회전은 tkz-euclide `mark options` 문법. 일반적으로 기본값으로 충분.

---

## 4. 동치 마킹 위치 (pos)

기본값은 `pos=0.5` (변 중앙). 수정 가능:

```latex
% 기본 (중앙)
\tkzMarkSegment[mark=|](A,B)

% 1/3 지점
\tkzMarkSegment[mark=|, pos=0.33](A,B)

% 겹침 회피 (다른 마크와 가까울 때)
\tkzMarkSegment[mark=|, pos=0.4](A,B)
\tkzMarkSegment[mark=||, pos=0.6](A,C)
```

---

## 5. 각 동치 마킹 (Arc Equality)

호(arc)에 **동치 마크** 삽입 — 두 각이 같음 표현.

```latex
% 각 ∠ABC와 ∠DEF가 같음
\tkzMarkAngle[size=0.8, mark=|](C,B,A)
\tkzMarkAngle[size=0.8, mark=|](F,E,D)

% 2단계 (두 쌍의 같은 각)
\tkzMarkAngle[size=0.8, mark=||](C,B,A)
\tkzMarkAngle[size=0.8, mark=||](F,E,D)
```

**파라미터**:
- `size=0.8` (호 반지름 cm) — 기본
- `mark=|` — 호 중앙에 수직 스트로크

---

## 6. 색상과 마킹 결합 (닮음 삼각형 표시)

닮음/합동 삼각형에서 **대응 변**을 같은 색+같은 마크로 묶음.

```latex
% 삼각형 1
\tkzMarkSegments[mark=|, color=red](A,B D,E)        % 같은 색 같은 마크 = 대응변
\tkzMarkSegments[mark=||, color=blue](B,C E,F)
\tkzMarkSegments[mark=|||, color=green!60!black](A,C D,F)
```

**색상 계층** (닮음 대응 변 3쌍):
1. 빨강 (`red` 또는 `red!80!black`) — 첫째 쌍
2. 파랑 (`blue!80!black`) — 둘째 쌍
3. 녹색 (`green!60!black`) — 셋째 쌍

---

## 7. 마크와 라벨 공존

라벨과 마크가 동시 필요 시 **서로 피하는 위치**:

```latex
% 변 AB에 라벨 $c$ (중앙), 마크는 1/3 지점
\tkzMarkSegment[mark=|, pos=0.33](A,B)
\tkzLabelSegment[midway, below](A,B){$c$}
```

기본 `pos=0.5` 유지 시 라벨은 **fill=white**로 마크와 겹침 방지:
```latex
\tkzMarkSegment[mark=|](A,B)
\tkzLabelSegment[midway, fill=white, inner sep=1pt](A,B){$c$}
```

---

## 8. 한국 관례 결정 규칙

```
같은 길이 변 N쌍 존재?
  ├─ N=1 쌍: mark=|
  ├─ N=2 쌍: mark=|, mark=||
  ├─ N=3 쌍: mark=|, mark=||, mark=|||
  ├─ N=4 쌍: 색상으로 추가 구분 (|+red, |+blue, …)
  └─ 각도 동치도 함께 필요: 변은 |, 각은 동일 스키마로 || 등 변과 다르게
```

**모든 동치 마크는 동일 사이즈** 유지 (시각적 일관성).

---

## 9. 안티패턴

```latex
% ❌ 변마다 size 다름 (시각적 불일치)
\tkzMarkSegments[mark=|, size=3pt](A,B)
\tkzMarkSegments[mark=|, size=5pt](A,C)    % 같은 동치인데 size 다름

% ❌ `|` 과 `||` 순서 역전 (규모 작은 동치가 더 짧은 마크여야 함)

% ❌ 모든 변에 마크 (관계 파악 어려움)
\tkzMarkSegments[mark=|](A,B A,C A,D B,C ...)
% → 정말 같은 변 집합만 표시
```

---

## 10. 실전 예시 — 문제 예시 3.md (3중 이등변)

```latex
% 삼각형 ABC (AB=AC)
\tkzMarkSegments[mark=|](A,B A,C)

% BC = BD
\tkzMarkSegments[mark=||](B,C B,D)

% CD = CE
\tkzMarkSegments[mark=|||](C,D C,E)
```

3계층 동치 → 3가지 마크, 전부 `size=3pt` 기본.

---

## 11. 각도 + 변 혼합 (사용자 예시 1.md, 3.md 적용)

```latex
% 변 동치
\tkzMarkSegments[mark=|](A,B A,C)
\tkzMarkSegments[mark=||](B,C C,D C,E)

% 각 동치 (동일한 각 ∠B와 ∠C)
\tkzMarkAngle[size=0.6, mark=s](A,B,C)
\tkzMarkAngle[size=0.6, mark=s](B,C,A)
```

**⚠️ 주의**: 변과 각에 **각기 다른 mark 계열** 사용 (충돌 방지).
- 변: `|`, `||`, `|||`
- 각: `s`, `ss`, `sss` (slash 계열) 또는 `x`, `xx`
