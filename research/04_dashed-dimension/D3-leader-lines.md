# D3 · Leader Lines (라벨 유도선) 규격

> **정의**: 좁은 공간·짧은 변에서 라벨을 **외부로 빼기 위한 짧은 연결선**.
> 치수선이 아닌 순수 라벨 포인터 역할.

---

## 1. 언제 Leader line을 쓰는가

결정 규칙:
```
변 길이 < 1cm 이고 라벨 문자 수 > 3 ?
  ├─ YES → Leader line 필수 (외부 배치)
  └─ NO  → fill=white 인라인 라벨 충분

각 반지름이 너무 작아 호 위 라벨이 안 들어감?
  └─ YES → Leader line으로 외부 배치
```

---

## 2. L-형 (Right-angle) leader

**용도**: 수평/수직 라벨 배치 — 가장 단정하고 흔함.

```latex
% 점 P에서 오른쪽-위로 뺀 L자 leader
\coordinate (L1) at ($(P)+(0.5cm,0)$);
\coordinate (L2) at ($(L1)+(0,0.4cm)$);
\draw[thin] (P) -- (L1) -- (L2) node[right, font=\footnotesize] {$x$};
```

**결정 규칙**:
- 수평 세그먼트 먼저 → 수직 세그먼트 (표준)
- 라벨은 L의 두 번째 끝에 배치

---

## 3. 사선 (Diagonal) leader

**용도**: L자가 다른 요소와 겹칠 때, 또는 각도가 어색할 때.

```latex
% 45도 사선 leader
\draw[thin] (P) -- ++(30:0.7cm) node[above right, font=\footnotesize] {$x$};
```

**각도 관례**:
- 15°–45° 범위 권장 (너무 수평/수직은 주 도형과 혼동)
- 주 도형 변과 **다른 방향** 각도 선택

---

## 4. 곡선 (Curved) leader

**용도**: 특별 강조, 대칭적인 도형에서 방향 통일 필요할 때.

```latex
% 곡선 leader (베지어)
\draw[thin] (P) to[out=30, in=180] ($(P)+(1cm,0.3cm)$)
  node[right, font=\footnotesize] {$x$};
```

**주의**: 일반 교과서에선 드묾. 고급 일러스트 톤.

---

## 5. Leader line 파라미터 표

| 파라미터 | 표준값 | 비고 |
|---------|-------|------|
| 굵기 | `thin` (0.4pt) | extension/dimension과 동일 |
| 패턴 | `solid` | dashed 아님 (leader는 라벨 식별자) |
| 수평 길이 | 0.4–0.7cm | 라벨 문자 수에 비례 |
| 수직 길이 | 0.3–0.5cm | 구부림 높이 |
| 라벨 오프셋 | 2pt | `inner sep=2pt` |
| 폰트 | `\footnotesize` 또는 `\scriptsize` | 좁은 맥락 기본 |

---

## 6. 복수 leader의 정렬

여러 작은 변에 leader를 쓸 때 **끝점 y-좌표 정렬** 권장:

```latex
% 세 leader 모두 y=-1cm 높이에서 라벨
\draw[thin] (P1) -- (P1 |- 0,-1) node[below, font=\scriptsize] {$a$};
\draw[thin] (P2) -- (P2 |- 0,-1) node[below, font=\scriptsize] {$b$};
\draw[thin] (P3) -- (P3 |- 0,-1) node[below, font=\scriptsize] {$c$};
```

`(P1 |- 0,-1)`는 P1의 x좌표, y=-1인 점. TikZ 프로젝션 문법.

---

## 7. Leader vs Extension 차이

| 속성 | Leader | Extension |
|------|--------|-----------|
| 목적 | 라벨을 **좁은 공간 밖**으로 뺌 | 치수선 양끝을 만듦 |
| 패턴 | **solid** | **dashed** |
| 굵기 | thin | thin |
| 개수 | 1개 | 2개 (쌍) |
| 용례 | 점 라벨, 짧은 변 라벨 | 치수선 |

---

## 8. 실전 예시 (짧은 변의 라벨 외부 배치)

```latex
% 짧은 변 PQ (길이 0.6cm), 라벨 "x+3" 외부 배치
\coordinate (M) at ($(P)!0.5!(Q)$);
\draw[thin] (M) -- ++(0:1cm) node[right, font=\footnotesize] {$x+3$};
```

---

## 9. 안티패턴

```latex
% ❌ 너무 긴 leader (주 도형 변 수준)
\draw[thin] (P) -- ++(0:3cm) node[right] {$x$};

% ❌ leader에 dashed (점선은 보조선·extension 용)
\draw[dashed, thin] (P) -- ++(0:0.5cm) node[right] {$x$};

% ❌ 수직 구부림 없이 사선 leader가 주 변과 같은 방향
\draw[thin] (P) -- ++(45:0.5cm) node[above right] {$x$};  % AB도 45°면 혼동
```
