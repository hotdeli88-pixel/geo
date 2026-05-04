# skill.md 업데이트 제안 (research/ → .claude/skills/geometry-figure/skill.md)

## 1. 요약

본 제안은 67개 리서치 파일(AXIS A-G)과 Codex 리뷰(§1-§9), Phase 3a/3b/3c 수정 결과를
`.claude/skills/geometry-figure/skill.md`(현 1018줄)에 반영하기 위한 체리픽 방식 패치 목록이다.
핵심 변경: (1) `font=\Large` → 프리셋 기반 `\small` 기본값, (2) `\;\mathrm{cm}` → `\,\mathrm{cm}`,
(3) 라벨 배치 8방위 규칙 추가, (4) 치수선 결정 트리 신규 섹션, (5) F/G 핸드오프 레시피 추가.
위험 수준은 **중간** — 기존 Method 1-3 구조와 점 라벨 정책은 변경하지 않으며, 프리셋 미지정 시
기본값(`\small`, 0.5pt)이 적용되어 기존 사용자 코드에 영향 없음.
**권장 적용 방식**: 사용자가 각 항목을 개별 검토 후 선택 반영 (cherry-pick).

---

## 2. EXTEND (기존 섹션 뒤 추가)

### E-1. 스타일 프리셋 선택 가이드
- **위치**: skill.md 약 L540 (`**라벨 표기**: 대문자는 $\mathrm{A}$…` 뒤, Step 3 코드 작성 규칙 말미)
- **근거**: research/01_publisher-catalog/SUMMARY-comparison-table.md, research/03_typography/preambles/
- **추가 텍스트**:
```markdown
**스타일 프리셋 선택:**
사용자가 스타일을 명시하면 아래 프리셋을 적용합니다:

| 사용자 표현 | 프리셋 | main_line | label_font | point | 색상 |
|-------------|--------|-----------|------------|-------|------|
| "수능 스타일" | exam | 0.5pt | `\small` | size=0 | 흑백 |
| "EBS/교과서 스타일" | textbook | 0.65pt | `\small` | size=0 | 2-tone |
| "쎈/문제집 스타일" | workbook | 0.55pt | `\footnotesize` | size=0 | 흑백~2-tone |
| "학원 프린트 스타일" | academy | 0.45pt | `\scriptsize` | size=0 | 흑백 |
| "현대/컬러 스타일" | modern | 0.8pt | `\normalsize` | size=2 | 4색 |

프리셋 미지정 시 **exam**이 기본값입니다.
```

### E-2. 라벨 배치 8방위 규칙
- **위치**: skill.md 약 L547 (`라벨 배치 전략` 섹션 뒤)
- **근거**: research/02_text-placement/B1-vertex-labels.md, B2-angle-labels.md, B3-length-labels.md
- **추가 텍스트**:
```markdown
**8방위 정점 라벨 배치 규칙:**
정점 P의 라벨은 인접 변들의 외각 이등분선 방향(= 도형 바깥쪽)에 배치합니다:

| 방위각 θ | 앵커 | 예시 |
|----------|------|------|
| 0° ± 22.5° (E) | `right` | 오른쪽 꼭짓점 |
| 45° ± 22.5° (NE) | `above right` | 우상단 |
| 90° ± 22.5° (N) | `above` | 꼭대기 |
| 135° ± 22.5° (NW) | `above left` | 좌상단 |
| ±180° (W) | `left` | 왼쪽 |
| −135° ± 22.5° (SW) | `below left` | 좌하단 |
| −90° ± 22.5° (S) | `below` | 하단 |
| −45° ± 22.5° (SE) | `below right` | 우하단 |

**충돌 우선순위**: 정점 라벨 (고정) > 변 길이 라벨 (pos 조정) > 각 라벨 (pos 축소)

**각도 라벨 pos 규칙:**
| 각 크기 θ | `\tkzMarkAngle[size=…]` | `\tkzLabelAngle[pos=…]` |
|----------|-------------------------|-------------------------|
| θ ≥ 90° | 0.8–1.0 | 1.1–1.3 |
| 60°–90° | 0.7–0.9 | 1.2–1.4 |
| 30°–60° | 0.6–0.8 | 1.3–1.5 |
| 15°–30° | 0.5–0.7 | 1.5–1.8 |
| θ < 15° | 외부 전용 | leader line |

**변 길이 라벨 수평 유지 원칙**: 숫자+단위 라벨은 기울어진 변에서도 `sloped` 사용 금지 (수평 유지). 변수 기호(`a`, `c`)만 `sloped` 허용.
```

### E-3. 겹침 방지 전략 확장: 방향 스택 + 충돌 우선순위
- **위치**: skill.md 약 L996 (전략 4 수동 미세 조정 뒤)
- **근거**: research/04_dashed-dimension/D7-direction-rules.md
- **추가 텍스트**:
```markdown
### 전략 5: 치수선 방향 스택 (D7)

같은 변에 여러 치수선이 필요할 때 평행하게 쌓습니다:

```latex
% 1차 치수선 (가장 가까운 변, offset 0.5cm)
\coordinate (d1A) at ($(A)!0.5cm!-90:(B)$);
\coordinate (d1B) at ($(B)!0.5cm!90:(A)$);
% 2차 치수선 (offset 0.9cm = 0.5 + 0.4 간격)
\coordinate (d2A) at ($(A)!0.9cm!-90:(B)$);
\coordinate (d2B) at ($(B)!0.9cm!90:(A)$);
```

**스택 간격**: base=0.5cm, step=0.4cm. 4레이어(1.7cm) 초과 시 라벨 재배치 권장.

### 전략 6: 치수선 방향 우선순위

| 변 방향 | 치수선 배치 | bend 방향 |
|---------|-----------|----------|
| 수평 하변 | 아래쪽 | (좌→우) `bend right` |
| 수평 상변 | 위쪽 | (좌→우) `bend left` |
| 수직 좌변 | 왼쪽 | (아래→위) `bend right` |
| 수직 우변 | 오른쪽 | (위→아래) `bend right` |
| 경사 변 | 외측 법선 방향 | 도형 바깥쪽 |
```

### E-4. 점선 표시 확장: 의미 기반 패턴
- **위치**: skill.md 약 L950 (`점선 표시` 커스텀 패턴 뒤)
- **근거**: research/04_dashed-dimension/D1-extension-lines.md, D5-equality-marks.md, D6-special-cases.md
- **추가 텍스트**:
```markdown
### 의미 기반 점선 패턴 규칙

| 의미 역할 | 패턴 | 굵기 | 사용 |
|----------|------|------|------|
| 확장 보조선 (extension) | `dashed` | `thin` (0.4pt) | 치수선까지 뻗는 선 |
| 치수선 본체 | `dashed` | `thin` | 외곽 치수선 호/선 |
| 숨은 변 (3D 또는 뒤쪽) | `densely dashed` | `thin` | 보이지 않는 모서리 |
| 동치 마킹 (`\|`, `\|\|`) | solid | 0.4pt | 등변 표시 — dashed 아님 |
| 대칭축 | `dash dot` | `thin` | 대칭 변환 축 |
| 호 길이 치수 | `dashed` | `thin` | 원호/부채꼴 외측 |

동치 마킹 스트로크 길이: mark 기본 `size=0.17` (tikz-euclide 기본 + 수능 A1 관례 5pt).
```

---

## 3. REPLACE (대체)

### R-1. Method 2 기본 폰트 + 단위 간격
- **위치**: skill.md L811–L812
- **기존 텍스트**:
```markdown
\draw[dashed] (A) to[bend right=30]
  node[midway, fill=white, inner sep=2pt, font=\Large] {$4\;\mathrm{cm}$} (B);
```
- **신규 텍스트**:
```markdown
\draw[dashed] (A) to[bend right=30]
  node[midway, fill=white, inner sep=2pt, font=\small] {$4\,\mathrm{cm}$} (B);
```
- **이유**: `\Large`는 한국 교과서(9pt) 대비 과대. DECISION-TREE §2 및 C2 크기 계층에서 `\small`(9pt)이 표준. 단위 간격 `\;`(thick space) → `\,`(thin space)는 P5 확정 사항. 동일 패턴이 L835, L842, L849에도 반복 — 모두 동일 치환 필요.

### R-2. 파라미터 표 기본값
- **위치**: skill.md L853–L858
- **기존 텍스트**:
```markdown
**조절 파라미터:**
| 파라미터 | 역할 | 기본값 |
|----------|------|--------|
| `bend right=30` | 호의 곡률 (클수록 휨) | 30 |
| `font=\Large` | 라벨 폰트 크기 | `\Large` |
| `fill=white` | 호를 끊는 배경 (**필수**) | 항상 사용 |
| `inner sep=2pt` | 배경 패딩 | 2pt |
```
- **신규 텍스트**:
```markdown
**조절 파라미터:**
| 파라미터 | 역할 | 기본값 | 프리셋별 |
|----------|------|--------|---------|
| `bend right=20` | 호의 곡률 (클수록 휨) | 20 (변 5cm 기준) | L≤2→35, L≤4→30, L≤6→20, L≤10→15, L>10→10 |
| `font=\small` | 라벨 폰트 크기 | `\small` (exam) | textbook=`\small`, workbook=`\footnotesize`, academy=`\scriptsize`, modern=`\normalsize` |
| `fill=white` | 호를 끊는 배경 (**필수**) | 항상 사용 | — |
| `inner sep=2pt` | 배경 패딩 | 2pt | — |
```
- **이유**: font와 bend를 프리셋 × 변 길이 함수로 문서화. `\Large` 기본값 제거.

### R-3. 예외사항 확장 — 고급 확장 포인터
- **위치**: skill.md L1000–L1008
- **기존 텍스트**:
```markdown
## 예외사항

다음은 **문제가 아닙니다**:

1. **3D 도형** — tkz-euclide는 2D 유클리드 기하 전용입니다. 3D가 필요하면 tikz-3d 또는 다른 패키지를 안내합니다.
2. **함수 그래프** — 함수 플롯은 pgfplots를 사용해야 합니다. tkz-euclide는 기하 작도 전용입니다.
3. **비유클리드 기하** — 쌍곡 기하, 구면 기하 등은 tkz-euclide의 범위 밖입니다.
4. **애니메이션** — 정적 도형만 생성합니다.
5. **정밀도 한계** — pgfmath의 부동소수점 정밀도 제한이 있을 수 있으며, `\fpeval`로 보완할 수 있습니다.
```
- **신규 텍스트**:
```markdown
## 예외사항

다음은 **문제가 아닙니다**:

1. **3D 도형** — tkz-euclide는 2D 유클리드 기하 전용입니다. 3D가 필요하면 tikz-3dplot를 사용합니다. → 아래 `고급 확장` 섹션의 G 핸드오프 참조.
2. **함수 그래프** — 함수 플롯은 pgfplots를 사용해야 합니다. → 아래 `고급 확장` 섹션의 F 핸드오프 참조.
3. **비유클리드 기하** — 쌍곡 기하, 구면 기하 등은 tkz-euclide의 범위 밖입니다.
4. **애니메이션** — 정적 도형만 생성합니다.
5. **정밀도 한계** — pgfmath의 부동소수점 정밀도 제한이 있을 수 있으며, `\fpeval`로 보완할 수 있습니다.
```
- **이유**: 기존 예외 목록을 유지하되, 3D와 함수 그래프 항목에 새 N-4 섹션으로의 교차 참조를 추가. 범위를 확장하지 않으면서 사용자가 대안을 찾을 수 있게 안내.

### R-4. 합동 기호 (해당 사항 확인)
- **위치**: skill.md 전체 검색
- **검색 결과**: skill.md에 `\equiv`는 없음. `\cong`도 없음. 합동 기호 자체가 skill.md에 미등재.
- **조치**: N/A (교체 불필요). 다만 N-2 타이포그래피 정책 섹션에서 `\cong` 기하 합동 규칙을 신규 기재.

---

## 4. NEW SECTIONS (skill.md 새 섹션)

### N-1. ## 스타일 프리셋

삽입 위치: `## 핵심 구성 관용구` 앞 (약 L588, `Step 5: 검증 체크리스트` 뒤)

```markdown
## 스타일 프리셋

사용자가 스타일을 명시하면 아래 프리셋을 자동 적용합니다. 미지정 시 **exam** 기본.

| 프리셋 | main_line_pt | aux_line_pt | label_font | point_style | color_count | use_case |
|--------|-------------|-------------|------------|-------------|-------------|----------|
| **exam** | 0.50 | 0.40 dashed | `\small` | size=0 | 1 (흑백) | 수능·평가원·모의고사 |
| textbook | 0.65 | 0.40 dashed | `\small` | size=0 | 2 (흑+accent) | EBS 수능특강·교과서 |
| workbook | 0.55 | 0.40 dashed | `\footnotesize` | size=0 | 1–2 | 쎈·마플·블랙라벨 |
| academy | 0.45 | 0.35 dashed | `\scriptsize` | size=0 | 1 | 학원 자체제작 프린트 |
| modern | 0.80 | 0.60 dashed | `\normalsize` | size=2 | 4 | IB·디지털 교재 |

**프리셋 적용 코드 예시 (exam):**
```latex
\tkzSetUpLine[line width=0.5pt,color=black]
\tkzSetUpLabel[font=\small]
\tkzSetUpPoint[size=0]
```

사용자가 "수능 스타일"이라 하면 exam 프리셋을 적용합니다.
"EBS 스타일", "교과서 스타일"이면 textbook, "현대적 스타일", "컬러"이면 modern.
```

### N-2. ## 점 라벨 타이포그래피 정책

삽입 위치: `## 스타일 프리셋` 바로 뒤

```markdown
## 점 라벨 타이포그래피 정책

**기본값 (모든 프리셋)**: 점 이름은 **upright** `$\mathrm{A}$` — ISO 80000-2 권고 준수.

| 요소 | 표기 | LaTeX |
|------|------|-------|
| 대문자 점 (A, B, C) | upright | `$\mathrm{A}$` |
| 소문자 변수 (x, a) | italic | `$x$`, `$a$` |
| 함수 이름 | upright (자동) | `$\sin$`, `$\cos$` |
| 단위 | upright + thin space | `$4\,\mathrm{cm}$` |
| 각도 기호 | `^\circ` | `$60^\circ$` |
| 기하 합동 | `\cong` (≅) | `$\triangle\mathrm{ABC} \cong \triangle\mathrm{DEF}$` |
| 수론 합동 | `\equiv` (≡) | `$a \equiv b \pmod{n}$` — 기하에서 사용 금지 |

**italic 선택 프리셋** (사용자가 "italic 수능 스타일" 명시 시만):
preamble에 다음 토글 추가:
```latex
% 기본: upright
\newcommand{\ptlab}[3][]{\tkzLabelPoint[#1](#2){$\mathrm{#3}$}}
% italic 전환 (주석 해제):
% \renewcommand{\ptlab}[3][]{\tkzLabelPoint[#1](#2){$#3$}}
```

> `\ptlab`은 preamble 유틸리티입니다. skill.md 본문 예시는 `\tkzLabelPoint`를 직접 사용합니다.
```

### N-3. ## 치수선 결정 트리 (Decision Tree)

삽입 위치: `## 길이 표시 (Dimension Annotation)` 뒤, `## 점선 표시` 앞 (약 L917 뒤)

```markdown
## 치수선 결정 트리

입력 튜플 `(P, S, θ, L, C)` → 정확히 하나의 Method/Pattern 출력.
최초 매치에서 확정, 오버라이드 없음.

```
입력: P=위치, S=레이어수, θ=방향, L=변길이(cm), C=라벨문자수

1. P == internal (내부 선분)?
   └── Method 1 (\tkzLabelSegment + fill=white)

2. S ≥ 2 (다중 레이어)?
   ├── S=2 → Pattern D7 (2-layer stack)
   └── S≥3 → Pattern D8 (3+layer stack)

3. C/L ≥ 2 (짧은 변 + 긴 라벨)?
   └── Pattern D9 (Leader 외부 배치)

4. 호/반경 치수?
   └── Pattern D10 (Arc/radial)

5. θ == slanted (경사)?
   └── Pattern D6 (법선 외측 오프셋)

6. θ == vertical (수직)?
   └── Pattern D5 (외측 오프셋)

7. θ == horizontal (수평, 기본):
   ├── L < 4 → Pattern D4 (bend=30, font=\footnotesize)
   └── L ≥ 4 → Method 2 (bend=20, font=\small)
```

**bend 값** (변 길이 기준): L≤2→35, L≤4→30, L≤6→20, L≤10→15, L>10→10
**단위**: `$4\,\mathrm{cm}$` (thin space `\,` + upright 단위). 문제에 단위 명시 시 생략 가능(`$4$`).
고급 패턴(D4-D10) 상세는 `research/04_dashed-dimension/` 참조.
```

### N-4. ## 고급 확장 (pgfplots · tikz-3dplot)

삽입 위치: `## 예외사항` 뒤 (L1008 뒤)

```markdown
## 고급 확장 (예외사항 보강)

### F · 함수 그래프 (pgfplots 핸드오프)

함수식·좌표평면 도식은 tkz-euclide 범위 밖이므로 pgfplots를 사용합니다.
사용자가 `y=f(x)` 그래프를 요청하면 함수식·정의역·축 스타일을 확인 후:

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

상세: `research/06_graphs-coords/F1-F4`, `research/F-G-SCOPE-PROPOSAL.md`

### G · 3D 입체도형 (tikz-3dplot 핸드오프)

3D 입체는 tikz-3dplot를 사용합니다. 입체 종류·치수·숨은선 처리를 확인 후:

```latex
\documentclass{standalone}
\usepackage{tikz}
\usepackage{tikz-3dplot}
\tdplotsetmaincoords{70}{110}
\begin{document}
\begin{tikzpicture}[tdplot_main_coords, scale=1.5]
  \draw[thick] (0,0,0) -- (1,0,0) -- (1,1,0) -- (0,1,0) -- cycle;
  \draw[thick] (0,0,1) -- (1,0,1) -- (1,1,1) -- (0,1,1) -- cycle;
  \draw[thick] (0,0,0) -- (0,0,1); \draw[thick] (1,0,0) -- (1,0,1);
  \draw[thick] (1,1,0) -- (1,1,1); \draw[dashed,thin] (0,1,0) -- (0,1,1);
\end{tikzpicture}
\end{document}
```

상세: `research/07_solid-3d/G1-G3`, `research/F-G-SCOPE-PROPOSAL.md`
```

---

## 5. 메소드 번호 조정

| skill.md 기존 | research/ 신규 | 관계 |
|--------------|----------------|------|
| Method 1 (내부 라벨, `\tkzLabelSegment`) | — | 유지 (canonical) |
| Method 2 (점선 호 + fill=white) | Pattern D4 | D4는 Method 2의 짧은 변(L<4) tuned variant |
| Method 3 (오프셋 보조선) | Pattern D5 (수직), D6 (경사) | D5/D6는 방향별 특화 |
| — | Pattern D7, D8 | 신규: 평행 스택 2/3+레이어 |
| — | Pattern D9 | 신규: Leader 외부 배치 (짧은 변 + 긴 라벨) |
| — | Pattern D10 | 신규: Arc/radial (호·반경) |

> **원칙**: 기존 Method 1-3 이름과 번호는 변경하지 않음. D4-D10은 "고급 패턴"으로 별도 참조.

---

## 6. 잔존 정책 질문

P1-P6 및 Q1-Q3이 모두 해결되어 **잔존 미결 사항 없음**.

| 정책 | 결정 | 근거 |
|------|------|------|
| P1. 점 라벨 | `$\mathrm{A}$` 기본, exam-italic 선택 | ISO 80000-2 + skill.md 기존 |
| P2. 합동 기호 | `\cong` (기하), `\equiv` (수론) | C4-symbols.md |
| P3. F/G 범위 | 핸드오프 레시피 (예외사항 보강) | F-G-SCOPE-PROPOSAL.md |
| P4. 점 크기 | size=0 기본 | skill.md 기존 |
| P5. 단위 간격 | `\,\mathrm{cm}` | B5, C4, DECISION-TREE |
| P6. 강조색 | 구하는 값 강조 금지 | skill.md 체크리스트 #6 |
| Q1. 프리셋 | skill.md는 PRESET-AWARE | E-1 반영 |
| Q2. `\ptlab` | preamble 유틸리티 (skill.md 본문은 `\tkzLabelPoint`) | N-2 명시 |
| Q3. ex2b | dual-purpose 유지 (D5 + B2) | DECISION-TREE §7 |

---

## 7. 위험 · 영향

### 하위 호환성
- 기존 `font=\Large` 사용자 코드: 프리셋 미지정 시 기본값(`\small`)이 적용되나,
  사용자가 이미 `font=\Large`를 명시한 코드는 **영향 받지 않음** (명시적 지정 우선).
- `\;\mathrm{cm}` → `\,\mathrm{cm}`: 시각적 차이 미미(0.06em). 기존 코드 동작에 영향 없음.
- Method 1-3 번호·구조 유지 → 기존 패턴 코드 호환.

### 마이그레이션 경로
1. 프리셋 섹션(N-1) 먼저 추가 → 기존 코드 영향 없음
2. Method 2 기본값(R-1, R-2) 교체 → 신규 생성 코드부터 적용
3. 결정 트리(N-3) 추가 → 기존 Method 선택 로직 보강
4. F/G 핸드오프(N-4) 추가 → 예외사항 텍스트만 수정

---

## 8. 적용 방법

**Cherry-pick 방식 권장:**
1. 사용자가 본 문서의 각 EXTEND(E-1~E-4) / REPLACE(R-1~R-3) / NEW(N-1~N-4) 항목을 개별 읽음
2. 동의하는 항목만 skill.md에 반영
3. REPLACE 항목은 기존 텍스트를 verbatim 검색하여 치환
4. 순서: N-1(프리셋) → N-2(타이포) → R-1,R-2(Method 2 기본값) → E-1~E-4 → N-3(결정 트리) → R-3,N-4(예외사항) 순서 권장

**일괄 적용하지 마십시오** — 각 항목의 영향을 개별 확인 후 반영.
