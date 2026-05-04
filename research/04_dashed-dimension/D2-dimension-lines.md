# D2 · Dimension Line Body (치수선 본체) 규격

> **정의**: 두 extension line을 잇는 **치수선 본체**. 라벨이 얹히는 선.
> 한국 관례는 **실선 호(arc)** 가 주류 (`to[bend right=N]`).

---

## 1. 직선 vs 호(arc)

| 형태 | 예시 | 한국 관례 |
|------|------|----------|
| **호(arc)** | `\draw[thin] (dA) to[bend right=20] ... (dB);` | ★★★ 표준 (교과서·EBS·수능) |
| 직선 | `\draw[thin, \|-\|] (dA) -- (dB);` | 드묾 (기술도면 스타일) |
| 직선+화살표 양단 | `\draw[<->] (dA) -- (dB);` | 일부 학원교재, 드묾 |

**왜 호인가**:
1. 한국 교과서 스타일 분석 결과 호 형태가 압도적
2. 호는 **곡률로 치수의 소속을 시각화** (변 AB 바깥으로 볼록)
3. fill=white 라벨과 결합해 공간 절약

---

## 2. 호 곡률 (bend right/left 값)

| bend 값 | 시각적 효과 | 사용 |
|---------|------------|------|
| 10 | 거의 직선 | 변이 매우 길 때 |
| **20** | 완만한 호 | ★ 표준 (중간 길이 변) |
| 30 | 뚜렷한 호 | 짧은 변, 라벨 공간 확보 |
| 40–45 | 강한 곡률 | 라벨이 큰 경우 |
| 60+ | 과장된 호 | 피해야 함 |

**결정 규칙**:
```
bend = 20 (기본)
  ├─ 변 길이 > 6cm  → 15 (더 완만)
  ├─ 변 길이 3–6cm  → 20 (표준)
  └─ 변 길이 < 3cm  → 30 (곡률 증가로 라벨 공간 확보)
```

**tkz-euclide 패턴 (skill.md 방법 2 기준)**:
```latex
% 표준: bend=20
\draw[thin] (dA) to[bend right=20]
  node[midway, fill=white, inner sep=2pt, font=\small] {$5$} (dB);

% 짧은 변: bend=30
\draw[thin] (dA) to[bend right=30]
  node[midway, fill=white, inner sep=2pt, font=\footnotesize] {$2$} (dB);
```

---

## 3. 화살표 스타일

한국 교과서에서는 **화살표 없음**이 다수. 화살표는 영역 강조 시에만.

| 화살표 | TikZ 구문 | 용도 |
|--------|----------|------|
| **없음** | (기본) | ★ 표준 (교과서 90%) |
| short serif `\|-\|` | `[|-|]` | 기술도면, 명확성 강조 |
| arrow both | `[<->]` | 거리/변위 강조 |
| arrow one | `[->]` | 방향 벡터 (기하에선 드묾) |
| bar on one end | `[|->]` | 시작점 고정, 끝 방향 강조 |

**화살표 모양 선택**:
```latex
% tikz arrow styles
\usetikzlibrary{arrows.meta}

% latex (얇고 긴 꼬리) — 수학 벡터 관례
\draw[-{Latex[length=3pt]}] ...

% stealth (뾰족함, 굵음) — 강조용
\draw[-{Stealth[length=3pt]}] ...

% classical | (serif 수직바)
\draw[|-|, thin] ...
```

**한국 관례 결정 규칙**:
```
필요 화살표 판단:
  ├─ 단순 길이 표기: 화살표 없음 (★)
  ├─ 변위/방향 포함: latex, length=3pt
  └─ 기술 도면 톤: |-|, size=2pt
```

---

## 4. 화살표 크기

| 맥락 | 크기 |
|------|------|
| 작은 도형 (< 3cm) | `length=2pt` |
| 표준 | `length=3pt` |
| 큰 도형 / 강조 | `length=4pt` |

```latex
\draw[thin, -{Latex[length=3pt]}] ...
\draw[thin, {Latex[length=3pt]}-{Latex[length=3pt]}] ...   % 양끝
```

---

## 5. 본체 굵기

**표준**: `thin` (0.4pt) — extension과 같은 굵기

```latex
\draw[thin] (dA) to[bend right=20] ... (dB);
```

**굵기 금지 조합**:
- `thick` (0.8pt) → 주 도형과 혼동
- `ultra thin` (0.1pt) → PDF 인쇄 시 끊김

---

## 6. 호 방향 판단 (bend right vs left)

`to[bend right=N]`은 **진행 방향의 오른손 쪽**으로 휘어진다 (skill.md와 동일).

| 출발→도착 | bend right | bend left |
|-----------|-----------|-----------|
| 좌→우 (동쪽) | ↓ 아래 | ↑ 위 |
| 우→좌 (서쪽) | ↑ 위 | ↓ 아래 |
| 위→아래 (남쪽) | ← 왼쪽 | → 오른쪽 |
| 아래→위 (북쪽) | → 오른쪽 | ← 왼쪽 |

**실전 적용 (선분 AB 바깥쪽으로 호)**:
```latex
% AB가 수평 (A좌, B우), 치수선을 아래에
\draw[thin] (dA) to[bend right=20] ... (dB);
% 위에 두려면:
\draw[thin] (dA) to[bend left=20] ... (dB);
% 또는 순서 뒤집기:
\draw[thin] (dB) to[bend right=20] ... (dA);
```

---

## 7. 방향과 라벨 결합

**Pattern D4 (점선 호 + fill=white)** — skill.md Method 2의 tuned variant (짧은 수평변, L<4):
```latex
\draw[dashed] (A) to[bend right=30]
  node[midway, fill=white, inner sep=2pt, font=\small] {$4\,\mathrm{cm}$} (B);
```
- 점선 호 자체가 치수선. extension line 없음.
- 표기가 단순하고 공간 절약.

**Pattern D5 (실선 호 + 양끝 dashed extension)** — skill.md Method 3의 수직 variant:
```latex
\coordinate (dA) at ($(A)!0.5cm!-90:(B)$);
\coordinate (dB) at ($(B)!0.5cm!90:(A)$);
\draw[dashed, thin] (A) -- (dA);
\draw[dashed, thin] (B) -- (dB);
\draw[thin] (dA) to[bend right=20]
  node[midway, below, font=\small] {$4$} (dB);
```
- extension (점선) + body (실선 호) 분리.
- **변 바깥에 치수선을 명확히 분리**할 때 사용.

---

## 8. 국내 관례 요약

| 파라미터 | 표준값 | 허용 범위 |
|---------|--------|----------|
| 형태 | **arc (`to[bend]`)** | 직선은 예외 |
| Bend 각도 | **20** | 10–30 (길이에 따라) |
| 화살표 | **없음** | `|-|` (명확성), `<->` (방향) |
| 굵기 | **thin (0.4pt)** | 고정 |
| 패턴 | **solid** (실선 호) | `dashed` (Pattern D4의 경우) |

## 9. 안티패턴

```latex
% ❌ 화살표 과다 + 굵기 불일치
\draw[thick, <->, red] (A) -- (B);

% ❌ 라벨 없는 치수선 (무의미)
\draw[thin] (dA) to[bend right=20] (dB);

% ❌ 호 + fill=white 없이 이름 배치 (호와 겹침)
\draw[thin] (dA) to[bend right=20] node[midway] {$4$} (dB);

% ✓ 올바름
\draw[thin] (dA) to[bend right=20]
  node[midway, below, font=\small] {$4$} (dB);
```
