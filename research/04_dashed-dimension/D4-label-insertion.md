# D4 · Label Insertion (라벨 삽입 방식) 규격

> **정의**: 치수선 위에 **숫자 라벨**(`$4$`, `$5\,\mathrm{cm}$` 등)을 얹는 방식.
> 핵심 선택: (1) 호를 끊는 fill=white, (2) 치수선 본체를 끊고 라벨 삽입, (3) 호 옆 오프셋 배치.
> 단위 스페이싱: `\,\mathrm{cm}` (thin space, P5 채택).

---

## 1. 세 가지 기본 모드

| 모드 | 방법 | 예시 |
|------|------|------|
| **Mode A — fill=white break** | `fill=white`로 호 자체를 끊음 | ★ skill.md 방법 2의 핵심 |
| **Mode B — above/below offset** | 호 옆(수직)에 라벨 | skill.md 방법 3의 핵심 |
| **Mode C — path break** | 치수선을 실제로 두 조각으로 끊음 | 기술 도면 스타일, 드묾 |

---

## 2. Mode A · fill=white break (점선 호 한국 표준)

**구문**:
```latex
\draw[dashed] (A) to[bend right=30]
  node[midway, fill=white, inner sep=2pt, font=\small] {$4$} (B);
```

**파라미터 해부**:
- `midway` — 호 경로의 정확한 중앙 (50% 지점)
- `fill=white` — 라벨 뒤 흰 상자 → 호 선을 끊는 효과
- `inner sep=2pt` — 라벨 주변 여백 (2pt 균등)
- `font=\small` — 폰트 크기 (프리셋별 §5 표 참조, **`\Large`는 기본 아님**)

**offset 파라미터 (`pos` 변경)**:
```latex
% pos=0.3 (한쪽으로 치우침)
\draw[dashed] (A) to[bend right=30]
  node[pos=0.3, fill=white, inner sep=2pt] {$4$} (B);

% midway (=pos=0.5) 기본
\draw[dashed] (A) to[bend right=30]
  node[midway, fill=white, inner sep=2pt] {$4$} (B);
```

**inner sep 파라미터 가이드**:
| inner sep | 시각 효과 | 용도 |
|-----------|---------|------|
| 1pt | 타이트한 여백 | 짧은 라벨 (1글자) |
| **2pt** | ★ 표준 | 2–4글자 (`4`, `15`, `BP=4`) |
| 3pt | 넉넉한 여백 | 긴 라벨 (`$4\,\mathrm{cm}$`) |
| 4pt+ | 과한 여백 (권고 X) | — |

---

## 3. Mode B · above/below offset (외부 오프셋 호)

**구문**:
```latex
\draw[thin] (dA) to[bend right=20]
  node[midway, below, font=\small] {$4$} (dB);
```

**파라미터 해부**:
- `below` — 호의 아래쪽에 라벨 배치 (호와 라벨 분리)
- `below=2pt` — 2pt 거리로 명시 가능
- 호를 끊지 않음, extension line 쌍 필요

**방위 키와 선분 방향의 관계**:

| 선분 방향 | 호 방향 | 라벨 방위 | 완성 구문 |
|-----------|---------|----------|-----------|
| 수평 좌→우 | 아래 (bend right) | `below` | `node[midway, below]` |
| 수평 좌→우 | 위 (bend left) | `above` | `node[midway, above]` |
| 수직 아래→위 | 오른쪽 (bend right) | `right` | `node[midway, right]` |
| 수직 아래→위 | 왼쪽 (bend left) | `left` | `node[midway, left]` |

**오프셋 거리 명시**:
```latex
% 기본 거리 (방위 키만)
\draw[thin] (dA) to[bend right=20] node[midway, below, font=\small] {$4$} (dB);

% 명시적 거리
\draw[thin] (dA) to[bend right=20] node[midway, below=2pt, font=\small] {$4$} (dB);
```

---

## 4. Mode C · Path break (치수선 끊기)

**구문**:
```latex
% 수평 치수선을 두 조각으로 끊고 중앙에 라벨
\draw[thin] (dA) -- ($(dA)!0.4!(dB)$);
\draw[thin] ($(dA)!0.6!(dB)$) -- (dB);
\node at ($(dA)!0.5!(dB)$) [font=\small] {$4$};
```

**용도**: 기술 도면 스타일. 한국 수학에선 예외적.

---

## 5. 폰트 크기 결정 규칙

### 5.1 프리셋별 치수 라벨 기본 폰트 (★P5/Task 10 확정)

| 프리셋 | 치수 라벨 기본 font | 짧은 라벨 | 긴 라벨(단위 포함) |
|--------|---------------------|-----------|---------------------|
| exam | `\small` | `\small` | `\small` |
| textbook | `\small` | `\small` | `\small` |
| workbook | `\footnotesize` | `\footnotesize` | `\small` |
| academy | `\scriptsize` | `\scriptsize` | `\footnotesize` |
| modern | `\normalsize` | `\small` | `\normalsize` |

> **`\Large` 기본값은 폐기**. skill.md Method 2 기본값도 `\small`로 조정 제안 (SKILL.MD NOTES 참조).

### 5.2 도형 규모 기반 보조 규칙

| 도형 규모 | 라벨 폰트 | `font=...` |
|----------|----------|-----------|
| 매우 작음 (≤2cm) | 6pt | `\tiny` (예외) |
| 작음 (2–4cm) | 8pt | `\scriptsize` |
| **중간 (4–7cm)** | **9pt** | **`\footnotesize` / `\small` ★** |
| 큰 (7–10cm) | 9–10pt | `\small` |
| 매우 큼 (≥10cm) | 10–11pt | `\small` / `\normalsize` |

**실전 매칭 (사용자 예시 기반, exam 프리셋)**:
- `$4$`, `$5$` — 한 자리 숫자 → `\small`
- `$15$`, `$21$` — 두 자리 숫자 → `\small`
- `$4\,\mathrm{cm}$` — 단위 포함 → `\small`
- `$BP = 4$` — 식 포함 → `\small`
- `$\sqrt{2}$`, `$\frac{1}{2}$` — 복잡 → `\small` 최소

---

## 6. 오프셋 거리 (pt) 표

**node 방위 키 뒤 오프셋 명시**:
```latex
node[midway, below=Npt]    % 호 아래로 Npt
node[midway, above=Npt]
node[midway, left=Npt]
node[midway, right=Npt]
```

| 폰트 | 권장 오프셋 |
|------|------------|
| `\tiny` (5pt) | 1pt |
| `\scriptsize` (7pt) | 1.5pt |
| **`\footnotesize` (8pt)** | **2pt** ★ |
| `\small` (9pt) | 2pt |
| `\normalsize` (10pt) | 2.5pt |
| `\Large` (14pt) | 3pt |

---

## 7. 라벨 회전 (tilted labels)

**기울어진 변**: 한국 관례는 **수평 유지** (회전 X). 유럽·미국 관례는 변 방향 회전.

```latex
% ✓ 한국 관례: 수평 라벨
\draw[dashed] (A) to[bend right=30] node[midway, fill=white, inner sep=2pt] {$5$} (B);

% (참고) 유럽 관례: 변 방향 회전
\draw[dashed] (A) to[bend right=30]
  node[midway, fill=white, inner sep=2pt, sloped] {$5$} (B);
```

**`sloped` 키워드**: 경로 접선 방향으로 라벨 회전. 한국 교과서에선 **쓰지 않음**.

---

## 8. 단위 표기 (cm, m 등) 라벨링

| 표기 | 용도 |
|------|------|
| `$4$` | 단위 생략 (단위가 문제 본문에 명시된 경우) — 한국 시험 표준 |
| `$4\,\mathrm{cm}$` | **단위 포함 단일 표준 (P5 확정)** |
| `$4\,\text{cm}$` | 한글 혼용 시 대안 |

**한국 교과서 관례**: **단위 생략 우세** (문제 상단에 "단위는 cm"라는 가정 명시).
**단위 스페이싱**: thin space `\,`만 사용. `\;` (thick space)는 금지 (skill.md와도 동기화 필요).

---

## 9. 안티패턴

```latex
% ❌ fill 지정 없이 midway
node[midway] {$4$}   % 호가 라벨 위로 지나감

% ❌ 너무 큰 inner sep
node[midway, fill=white, inner sep=5pt] {$4$}   % 끊긴 호 구간 너무 김

% ❌ pos=0 또는 pos=1 (끝점에 라벨 뭉침)
node[pos=0, fill=white] {$4$}

% ❌ font 지정 없음
node[midway, fill=white, inner sep=2pt] {$4$}   % 전역 폰트 크기 쓰임 — 너무 큼
```

---

## 10. 완성 스니펫 예시

**예시 1 — 점선 호 + fill (Pattern D4)**:
```latex
\draw[dashed] (B) to[bend right=30]
  node[midway, fill=white, inner sep=2pt, font=\small] {$8$} (C);
```

**예시 2 — 실선 호 + 오프셋 (Pattern D5)**:
```latex
\coordinate (dA) at ($(A)!0.5cm!90:(B)$);
\coordinate (dB) at ($(B)!0.5cm!-90:(A)$);
\draw[dashed, thin] (A) -- (dA);
\draw[dashed, thin] (B) -- (dB);
\draw[thin] (dA) to[bend left=20]
  node[midway, above=2pt, font=\footnotesize] {$15$} (dB);
```

**예시 3 — 단위 포함 강조**:
```latex
\draw[dashed] (P) to[bend right=30]
  node[midway, fill=white, inner sep=2pt, font=\small] {$4\,\mathrm{cm}$} (Q);
```
