# Dashed Dimension · Decision Tree (Deterministic)

> **목적**: 주어진 입력 튜플 `(P, S, θ, L, C)`에 대해 **정확히 하나의 Method/Pattern + 파라미터**를 출력.
> **본 트리에는 "also可 / 가능" 오버라이드가 없다.** 우선순위가 결정적.

## 0. 네이밍 화해 (Reconciliation Note)

- `.claude/skills/geometry-figure/skill.md`의 **Method 1, 2, 3**은 **canonical baseline**이며 이름/번호가 변경되지 않는다.
  - Method 1 = `\tkzLabelSegment` 인라인 (fill=white)
  - Method 2 = 점선 호 + fill=white
  - Method 3 = 오프셋 실선 호 + dashed extension
- 본 리서치가 추가한 확장 변형은 **"Pattern D4 … Pattern D10"**으로 부른다.
  - D4는 Method 2의 parameter-tuned variant, D5는 Method 3의 수직 버전, 등.
  - 기존 Method 번호를 덮어쓰지 않는다.

---

## 1. 입력 (Inputs)

| 기호 | 의미 | 값 |
|------|------|-----|
| P | 선분 위치 | `internal`(내부 선분·대각선·중선) / `edge`(외곽 변) |
| S | 치수 레이어 수 (같은 변에 쌓인 치수선 개수) | 1 / 2 / 3+ |
| θ | 변 방향 | `horizontal` / `vertical` / `slanted` |
| L | 변 길이 (cm) | 0 – 15+ |
| C | 라벨 문자 수 (단위 포함) | 1 – 20+ |
| 특수 | arc/radial 여부 | `arc` / `radial` / `none` |

## 2. 출력 (Outputs)

| 출력 | 값 |
|------|----|
| 방법 | `Method 1/2/3` (skill.md canonical) 또는 `Pattern D4/D5/D6/D7/D8/D9/D10` |
| `bend` | 10–45 |
| `font` | `\scriptsize` / `\footnotesize` / `\small` / `\normalsize` (**`\Large`는 더 이상 기본값이 아님**) |
| offset | 0.3–1.5 cm |
| inner sep | 2 pt (고정) |

---

## 3. Pattern 카탈로그 (Method 번호와 혼동 없게)

| No. | 이름 | 정체 |
|-----|------|------|
| **Method 1** | `\tkzLabelSegment` 인라인 | skill.md canonical |
| **Method 2** | 점선 호 + fill=white | skill.md canonical |
| **Method 3** | 오프셋 실선 호 + dashed extension | skill.md canonical |
| Pattern D4 | Method 2의 bend/font tuned variant | 수평 짧은 변, L<4 |
| Pattern D5 | Method 3의 수직 변 버전 | 수직 변 외측 오프셋 |
| Pattern D6 | 경사 변 외측 오프셋 호 | 법선 외측 자동 계산 |
| Pattern D7 | 평행 스택 2-layer | 같은 변·겹친 두 치수 |
| Pattern D8 | 평행 스택 3+layer | 누적 구간 |
| Pattern D9 | Leader 외부 배치 | 짧은 변 + 긴 라벨 |
| Pattern D10 | Arc/radial (호·반경) | 원호 길이, 부채꼴 |

---

## 4. 결정적 우선순위 (Deterministic Priority)

**매번 아래 순서대로 내려가며 최초 매치에서 확정한다.** 뒤집기(override) 없음.

```
입력 튜플 (P, S, θ, L, C, special):

1. P == internal
   └── → Method 1 (skill.md)
        font: L<4 → \scriptsize, 4≤L<8 → \footnotesize, L≥8 → \small
        inner sep=2pt, fill=white 고정
        STOP.

2. S ≥ 2  (다중 레이어 스택)
   ├── S == 2 → Pattern D7
   └── S ≥ 3 → Pattern D8
        base_offset=0.5 cm, step=0.4 cm
        font=\footnotesize
        STOP.

3. score = C / L ≥ 2   (짧은 변 + 긴 라벨)
   └── → Pattern D9 (Leader)
        leader 수평 0.7 cm, font=\footnotesize
        STOP.

4. special ∈ {arc, radial}
   └── → Pattern D10
        homothety 1.2배 외측 호 + 방사 라벨
        font=\small
        STOP.

5. θ == slanted
   └── → Pattern D6
        법선 외측 자동 offset 0.4 cm
        bend=20, font=\small
        STOP.

6. θ == vertical
   └── → Pattern D5
        외측 오프셋 0.5 cm (D7 진리표 §3 참조)
        bend=20, font=\small
        STOP.

7. θ == horizontal  (default fallback)
   ├── L < 4  → Pattern D4   (Method 2 tuned)
   │             bend=30, font=\footnotesize, offset 없음
   └── L ≥ 4  → Method 2     (skill.md canonical)
                 bend=20, font=\small
   STOP.
```

> **불변식**: 어떤 입력 튜플도 정확히 하나의 STOP에서 종료한다. "also 가능/대안"은 존재하지 않는다.

---

## 5. 파라미터 매핑 (결정적)

### 5.1 `bend` 값 (변 길이 기준, 고정 함수)

| L (cm) | `bend` |
|--------|--------|
| L ≤ 2 | 35 |
| 2 < L ≤ 4 | 30 |
| 4 < L ≤ 6 | 20 (★ 기본) |
| 6 < L ≤ 10 | 15 |
| L > 10 | 10 |

### 5.2 `font` 크기 (프리셋 × 용도)

| 프리셋 | 기본 치수 font | 짧은 라벨 | 긴 라벨(단위 포함) |
|--------|----------------|-----------|---------------------|
| exam | `\small` | `\small` | `\small` |
| textbook | `\small` | `\small` | `\small` |
| workbook | `\footnotesize` | `\footnotesize` | `\small` |
| academy | `\scriptsize` | `\scriptsize` | `\footnotesize` |
| modern | `\normalsize` | `\small` | `\normalsize` |

> **`\Large`는 더 이상 기본값이 아니다.** skill.md의 Method 2 기본값도 `\small`로 업데이트 제안(NOTES 참조).

### 5.3 offset (extension 길이, cm 단위)

| L (cm) | offset |
|--------|--------|
| L ≤ 2 | 0.3 |
| 2 < L ≤ 4 | 0.4 |
| 4 < L ≤ 7 | 0.5 (★ 기본) |
| 7 < L ≤ 10 | 0.6 |
| L > 10 | 0.8 |

### 5.4 평행 스택 (S ≥ 2)

```
base_offset = 0.5 cm
step = 0.4 cm
k번째 레이어 offset = base_offset + (k-1) × step
  k=1: 0.5 cm
  k=2: 0.9 cm
  k=3: 1.3 cm
  k=4: 1.7 cm  (권고 상한 — 이 이상은 재배치)
```

---

## 6. 단위 표기 (P5 채택)

- 단위 스페이싱은 `\,\mathrm{cm}` (thin space) **단일 표준**.
- `\;\mathrm{cm}` (thick space)는 **금지**.
- 문제 본문에 단위가 명시된 경우 도형에서 단위 생략 (`$4$`)도 허용(수능 관행).

---

## 7. 미니 예시 (실제 1.md/2.md/3.md 매핑)

> **중요 정정**: 과거 문서는 Ex.C를 `3.md`로 매핑했으나 실제 사다리꼴 문제는 `2.md` 세 번째 문단임. 아래는 정정된 매핑.

### Ex.A — `1.md` (이등변 ABC, ∠BAC=40°, CD=BC=CE, ∠DEC=?)
- 길이 치수선 **없음** — 모든 정보가 **각 + 동치 마크**.
- 적용 규칙: B2(각 라벨) + D5(동치 마크 3계층 `|`, `||`, `|||`).
- 참조 tex: `real-examples/ex1-improved.tex`.

### Ex.B-1 — `2.md` 첫 번째 문단 (이등변 AB=AC, BD=CD, ∠B=54°, ∠CAD=?)
- 길이 치수선 없음. 각 + 동치 마크 2계층.
- 참조 tex: `real-examples/ex2b-isosceles.tex`.

### Ex.B-2 — `2.md` 두 번째 문단 (평행사변형 ABCD, BP=4 cm, MN=?)
- 입력: P=edge, S=1, θ=slanted, L≈2.5, C=1 → priority 5 → **Pattern D6**.
- MN은 P=internal → priority 1 → **Method 1**.
- 참조 tex: `real-examples/ex2a-parallelogram.tex`.

### Ex.B-3 — `2.md` 세 번째 문단 (사다리꼴 AD=15, BC=21, EF=?)
- AD/BC: P=edge, S=1, θ=horizontal, L≥5, C=6 (`15\,\mathrm{cm}`) → priority 7 → **Method 2** (L≥4).
- EF: P=internal → priority 1 → **Method 1**.
- 참조 tex: `real-examples/ex2c-trapezoid.tex`.

### Ex.C — `3.md` (이등변 AB=AC, ∠A=20°, BC=BD, CD=CE, ∠DEC=?)
- 길이 치수선 없음. 각 + 동치 마크 3계층 (`|`, `||`, `|||`).
- 참조 tex: `real-examples/ex3-improved.tex`.

### Ex.D — 가상 (좁은 변 L=2, 라벨 `면적 = 3 cm²`, C=9)
- score = 9/2 = 4.5 ≥ 2 → priority 3 → **Pattern D9** (Leader).
- 파라미터: leader 0.7 cm, font=\footnotesize.

---

## 8. Quick Reference Card

```
╔══════════════════════════════════════════════════════╗
║ 결정적 우선순위 (매번 이 순서대로)                    ║
╠══════════════════════════════════════════════════════╣
║ 1. 내부 선분?              → Method 1                ║
║ 2. 레이어 ≥ 2?             → Pattern D7/D8           ║
║ 3. C/L ≥ 2? (짧은변 긴라벨)→ Pattern D9 (Leader)      ║
║ 4. 호/반경?                → Pattern D10             ║
║ 5. 경사 변?                → Pattern D6              ║
║ 6. 수직 변?                → Pattern D5              ║
║ 7. 수평 변 (default)        → Pattern D4 (L<4) /      ║
║                              Method 2 (L≥4)          ║
║                                                      ║
║ 기본값 (변 5 cm 수평 라벨 1자):                       ║
║   bend=20, font=\small, offset=0.5 cm,               ║
║   inner sep=2pt, dashed, thin (0.4pt)                ║
║                                                      ║
║ 단위 표기: \,\mathrm{cm} (thin space, P5)             ║
║ font=\Large 기본값 금지                              ║
╚══════════════════════════════════════════════════════╝
```

---

## 9. Mermaid 버전 (시각)

```mermaid
flowchart TD
    A[Start] --> B{P = internal?}
    B -- Yes --> M1[Method 1]
    B -- No --> C{S ≥ 2?}
    C -- 2 --> P7[Pattern D7]
    C -- 3+ --> P8[Pattern D8]
    C -- 1 --> D{C/L ≥ 2?}
    D -- Yes --> P9[Pattern D9 Leader]
    D -- No --> E{arc/radial?}
    E -- Yes --> P10[Pattern D10]
    E -- No --> F{θ?}
    F -- slanted --> P6[Pattern D6]
    F -- vertical --> P5[Pattern D5]
    F -- horizontal --> G{L < 4?}
    G -- Yes --> P4[Pattern D4]
    G -- No --> M2[Method 2]
```
