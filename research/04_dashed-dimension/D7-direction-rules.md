# D7 · Direction Rules (치수선 방향 규칙)

> **정의**: 주어진 변에 대해 **치수선을 어느 쪽(위/아래/좌/우)에 둘지**의 우선순위.
> 또한 **여러 치수선이 있을 때의 평행 스택** 규칙.

---

## 1. 기본 방향 원칙

> **"도형 바깥쪽"** — 치수선은 항상 도형의 **외곽** 방향으로 배치.
> **"보기 자연스러움"** — 독자가 좌→우, 위→아래로 읽으므로 **아래·왼쪽 선호**.

---

## 2. 수평 변 (Horizontal edge) — 위 vs 아래

```
      (위에 다른 도형 요소 없음?)
         ├── YES → 위 OR 아래 선택 가능
         │         ├── 도형이 위쪽에 중심? → 아래
         │         └── 도형이 아래쪽에 중심? → 위
         └── NO  → 도형 요소가 없는 반대편 선택
```

### 표준 결정 규칙

| 상황 | 권장 방향 |
|------|-----------|
| 삼각형의 밑변 (꼭짓점 A가 위) | **아래** (`bend right` in B→C 순서) |
| 사다리꼴의 아래변 BC | **아래** |
| 사다리꼴의 윗변 AD | **위** |
| 사각형의 바닥 변 | **아래** |
| 두 수평 치수가 같은 변인 척 | 아래 우선, 같이 있을 때만 위 활용 |

### tkz-euclide 매핑

```latex
% 아래에 치수선 (B 좌, C 우, B→C는 동쪽 방향, bend right = 아래)
\draw[dashed] (B) to[bend right=30]
  node[midway, fill=white, inner sep=2pt, font=\small] {$8$} (C);

% 위에 치수선 (같은 방향 B→C, bend left)
\draw[dashed] (B) to[bend left=30]
  node[midway, fill=white, inner sep=2pt, font=\small] {$8$} (C);
```

---

## 3. 수직 변 (Vertical edge) — 왼쪽 vs 오른쪽

### 3.1 Bend 방향 진리표 (4-row truth table)

> **핵심 원칙**: TikZ `to[bend right=N]`은 **경로 진행 방향 기준 오른쪽**으로 호가 부풀어 오름.
> 4가지 (edge direction × exterior side) 조합 모두를 아래 표가 결정.

| # | Edge draw direction (start → end) | Exterior side (치수선이 놓일 쪽) | `bend` 결과 | TikZ 구문 |
|---|------------------------------------|-----------------------------------|-------------|------------|
| 1 | ↑ (아래→위, 예: B → A) | **오른쪽** (east) | `bend left=N` | `(B) to[bend left=N] (A)` |
| 2 | ↑ (아래→위, 예: B → A) | **왼쪽** (west) | `bend right=N` | `(B) to[bend right=N] (A)` |
| 3 | ↓ (위→아래, 예: A → B) | **오른쪽** (east) | `bend right=N` | `(A) to[bend right=N] (B)` |
| 4 | ↓ (위→아래, 예: A → B) | **왼쪽** (west) | `bend left=N` | `(A) to[bend left=N] (B)` |

### 3.2 사각형 일반 규칙 (위 표 유도)

사각형 `A(좌상), B(좌하), C(우하), D(우상)` 기준:

| 변 | 권장 외측 | 권장 draw 방향 | `bend` |
|----|-----------|---------------|--------|
| 왼쪽 변 AB | 왼쪽(서쪽) | B → A (↑) | **`bend right`** (#2) |
| 오른쪽 변 CD | 오른쪽(동쪽) | C → D (↑) | **`bend left`** (#1) |

> 이는 §11 compact tree의 "아래→위 왼쪽 변 = bend right"와 일치. 외측 선택이 항상 1순위.

### 3.3 tkz-euclide 매핑 (정합)

```latex
% 왼쪽 변 AB, 외측 = 왼쪽, draw = B→A (↑), bend right
\draw[dashed] (B) to[bend right=30]
  node[midway, fill=white, inner sep=2pt, font=\small] {$6$} (A);

% 오른쪽 변 CD, 외측 = 오른쪽, draw = C→D (↑), bend left
\draw[dashed] (C) to[bend left=30]
  node[midway, fill=white, inner sep=2pt, font=\small] {$6$} (D);
```

> **진리표 #1/#2 암기법**: 아래→위로 그릴 때, `bend right`는 **서쪽**(왼쪽 외측), `bend left`는 **동쪽**(오른쪽 외측). 반대 방향(↓)이면 부호가 반전된다.

---

## 4. 경사 변 (Diagonal edge) — 우선순위

**대각 변의 법선 방향 중 외측 선택**.

### 결정 규칙

```
경사 변 e = (A,B), 도형 중심 C라 하자.
  법선 두 방향 중 C와 반대 방향을 외측으로 선택.
  외측 방향에 다른 치수선/도형 요소가 있다면 반대편.
```

### tkz-euclide 매핑

```latex
% 경사 변 OC (대각선), 외측으로
\draw[dashed] (O) to[bend right=20]
  node[midway, fill=white, inner sep=2pt, font=\small] {$5$} (C);
% → O→C 진행 방향의 오른쪽으로 호

% 방향 미묘할 때 순서 뒤집기로 테스트
\draw[dashed] (C) to[bend right=20]
  node[midway, fill=white, inner sep=2pt, font=\small] {$5$} (O);
```

---

## 5. 평행 스택 (여러 치수선 쌓기)

여러 치수선을 한 쪽에 겹쳐 놓을 때의 **간격 규칙**:

```
첫째 레이어 (근접):  0.4–0.5cm 오프셋
둘째 레이어 (중간):  0.9–1.0cm 오프셋 (+0.4cm)
셋째 레이어 (멀리):  1.4–1.5cm 오프셋 (+0.4cm)
```

### 실전 구현

```latex
% 1차: 변 BC의 길이
\coordinate (d1B) at ($(B)!0.4cm!-90:(C)$);
\coordinate (d1C) at ($(C)!0.4cm!90:(B)$);
\draw[dashed, thin] (B) -- (d1B);
\draw[dashed, thin] (C) -- (d1C);
\draw[thin] (d1B) to[bend right=15]
  node[midway, below=2pt, font=\footnotesize] {$5$} (d1C);

% 2차: BC를 포함한 더 긴 구간 (B→P, P가 C 오른쪽 밖)
\coordinate (d2B) at ($(B)!0.9cm!-90:(P)$);
\coordinate (d2P) at ($(P)!0.9cm!90:(B)$);
\draw[dashed, thin] (B) -- (d2B);
\draw[dashed, thin] (P) -- (d2P);
\draw[thin] (d2B) to[bend right=15]
  node[midway, below=2pt, font=\footnotesize] {$12$} (d2P);
```

**결정 규칙**:
- **작은 치수 → 안쪽** (도형 가까이)
- **큰 치수 → 바깥쪽**
- 이유: 큰 구간이 작은 구간을 포함하므로 가독성↑

---

## 6. 방향 충돌 회피

**문제**: 같은 쪽에 여러 요소가 경합.

### 우선순위 (한국 교과서 관례)
1. 꼭짓점 라벨 (A, B, C, …)
2. 각 라벨 (∠A=30°)
3. 변 이름 라벨 (a, b, c)
4. 치수선 (길이)
5. 보조선 (높이, 중선)

> 각 레이어는 **독립된 방향** 사용. 한쪽에 몰리면 회전/재배치.

### 충돌 해결 매트릭스

| 충돌 상황 | 해법 |
|----------|------|
| 각 라벨과 치수선이 같은 꼭짓점 주변 | 각 라벨 내부/치수선 외부로 분리 |
| 두 치수선이 같은 변 | 한쪽 위, 한쪽 아래 |
| 점 마커와 extension line | point size=0, extension 시작을 가까이 |
| 치수선과 보조선(높이)이 수직 만남 | 보조선 먼저 그리고 치수선 외측 |

---

## 7. 삼각형 유형별 방향 프리셋

### 정삼각형·이등변삼각형 (밑변 수평)
```
       A
      / \
     /   \
    B-----C
    ↓
  [치수선 아래]
```

### 직각삼각형 (직각이 좌하)
```
    A
    |\
    | \
    |  \
    B---C
    밑변 BC: 아래
    세로변 AB: 왼쪽
    빗변 AC: 오른쪽-위 (법선 외측)
```

### 둔각삼각형 (B가 둔각)
- 주 치수선은 밑변 아래
- 높이가 도형 외부로 떨어지는 경우 dashed 보조선 필수

---

## 8. 다각형 치수 일관성

**사각형 이상 다각형**: 각 변의 치수선을 **변마다 외측**에 배치.

```latex
% 사각형 ABCD (반시계 B좌하 → C우하 → D우상 → A좌상)
% BC (아래): 치수선 아래
% CD (오른쪽): 오른쪽
% DA (위): 위
% AB (왼쪽): 왼쪽

% 모든 치수선 동일 오프셋 (0.5cm) → 시각 일관성
```

---

## 9. "동시 표시 가능한 치수선 수" 상한

| 도형 | 권장 최대 치수선 수 |
|------|------------------|
| 삼각형 | 3 (각 변) |
| 사각형 | 4 (각 변) 또는 5 (대각선 1) |
| 사다리꼴 | 4 (4변) + 1 (높이) = 5 |
| 일반 | **N ≤ 변 수 + 2** |

> N이 상한을 넘으면 **일부를 fill=white 인라인 라벨로 변경** (D4 모드 A).

---

## 10. 안티패턴

```latex
% ❌ 모든 치수선이 같은 방향 (아래)
\draw[dashed] (A) to[bend right=30] ... (B);   % AB 아래
\draw[dashed] (B) to[bend right=30] ... (C);   % BC 아래  <- 괜찮음
\draw[dashed] (C) to[bend right=30] ... (A);   % CA 아래  <- CA는 AC 위여야

% ❌ 방향 부호(bend right/left) 섞이지 않고 일관성 없음
\draw[dashed] (A) to[bend right=30] ... (B);
\draw[dashed] (B) to[bend left=30] ... (C);     % 같은 논리 다른 부호

% ❌ 평행 스택 간격 불일치
% 1차 0.4cm, 2차 1.5cm, 3차 0.9cm   <- 순서 뒤집힘
```

---

## 11. 요약 결정 트리 (compact) — §3 진리표와 정합

```
변 방향?
├── 수평 (좌→우, 예: B→C)
│   ├── 외측 = 아래 → bend right     (진리표 유사: 서→동 draw에서 오른쪽 부풀기)
│   └── 외측 = 위   → bend left
├── 수평 (우→좌, 예: C→B): 부호 반전
│   ├── 외측 = 아래 → bend left
│   └── 외측 = 위   → bend right
├── 수직 (아래→위, 예: B→A)  — §3.1 진리표 #1·#2
│   ├── 외측 = 왼쪽(서쪽)  → bend right    ← 왼쪽 변 AB의 표준
│   └── 외측 = 오른쪽(동쪽) → bend left    ← 오른쪽 변 CD의 표준
├── 수직 (위→아래, 예: A→B)  — 진리표 #3·#4
│   ├── 외측 = 왼쪽  → bend left
│   └── 외측 = 오른쪽 → bend right
└── 경사
    ├── 법선 외측 방향
    └── 충돌 시 대안 외측
```

> §2 "수평 변" 표, §3.1 4-row 진리표, 이 §11 트리는 항상 같은 답을 낸다. 한 곳이 바뀌면 세 곳을 동기화할 것.
