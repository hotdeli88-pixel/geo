# DESIGN-SYSTEM — 기하 도형 스타일 시트

## 목적

본 문서는 `geometry-figure` 스킬이 생성하는 tkz-euclide 기반 기하 도형의 **시각 디자인 규격을 한 곳에 집약**한다. 프리셋 선택, 타이포그래피, 라벨 배치, 치수선, 선·색·채움의 모든 수치 기준이 여기에 정의되어 있다. skill.md의 코드 생성 규칙과 함께 사용한다.

---

## 프리셋 정의 (Master Table)

| 프리셋 | main_line_pt | aux_line_pt | label_font | point_style | color_count | accent_hex | padding | use_case |
|--------|:-----------:|:-----------:|:----------:|:-----------:|:-----------:|:----------:|:-------:|----------|
| **exam** | 0.50 | 0.40 dashed | `\small` (9pt) | size=0 | 1 (흑백) | — | 0.15 | 수능·평가원·모의고사 |
| textbook | 0.65 | 0.40 dashed | `\small` (9pt) | size=0 | 2 (흑+accent) | `#FF6B35` | 0.12 | EBS·교과서 |
| workbook | 0.55 | 0.40 dashed | `\footnotesize` (8pt) | size=0 | 1–2 | `#1E6FB8` | 0.09 | 쎈·마플·블랙라벨 |
| academy | 0.45 | 0.35 dashed | `\scriptsize` (7pt) | size=0 | 1 | — | 0.06 | 학원 프린트 |
| modern | 0.80 | 0.60 dashed | `\normalsize` (10pt) | size=2, blue | 4 | `#2563EB` | 0.20 | IB·디지털 교재 |

> 미지정 시 **exam** 기본. padding = figure_padding / figure_width 비율.

---

## 타이포그래피 계층 (Size / Weight / Family)

### 크기 계층

| 요소 | exam pt | textbook pt | workbook pt | academy pt | modern pt | LaTeX 매크로 |
|------|:-------:|:-----------:|:-----------:|:----------:|:---------:|:------------|
| 본문 기준 | 10.5 | 10.5 | 10 | 10 | 11 | — |
| 정점 라벨 | 9 | 9–10 | 8 | 7–8 | 10 | `\small` ~ `\normalsize` |
| 변 길이 라벨 | 9 | 9–10 | 8 | 7–8 | 10 | `\small` ~ `\normalsize` |
| 각도 라벨 | 8 | 8–9 | 7 | 6 | 9 | `\footnotesize` ~ `\small` |
| 좌표 눈금 | — | 8 | — | — | 9 | `\scriptsize` ~ `\footnotesize` |

### 스타일 규칙

| 항목 | 스타일 | LaTeX |
|------|--------|-------|
| 대문자 점 (A, B, C) | **upright** (기본) | `$\mathrm{A}$` |
| 소문자 변수 (x, a) | italic | `$x$` |
| 함수 이름 | upright (자동) | `$\sin$` |
| 단위 (cm) | upright + thin space | `$4\,\mathrm{cm}$` |
| 기하 합동 | `\cong` (≅) | `$\triangle\mathrm{ABC} \cong \triangle\mathrm{DEF}$` |
| 수론 합동 | `\equiv` (≡) | 기하에서 사용 금지 |

### 폰트 조합 (3 프리셋)

| 프리셋 | 본문 | 한글 | 수학 | 엔진 |
|--------|------|------|------|------|
| exam | TeX Gyre Termes | Noto Serif CJK KR | TeX Gyre Termes Math | XeLaTeX |
| textbook | Latin Modern | Noto Serif KR | Latin Modern Math | XeLaTeX/LuaLaTeX |
| modern | Inter | Pretendard | STIX Two Math | XeLaTeX |

> 폰트 미설치 환경: Latin Modern (기본 내장) fallback. 한글이 불필요하면 fontspec/xeCJK 생략.

---

## 라벨 배치 8방위 규칙

### 정점 라벨 (B1)

외각 이등분선 방향으로 배치. `label_dir(P) = -normalize(Σ normalize(P→neighbor_i))`

```
              above
         NW ─── N ─── NE
          |             |
   left ─ W      P      E ─ right
          |             |
         SW ─── S ─── SE
             below
```

| θ 범위 (반시계, 동쪽=0°) | 앵커 |
|--------------------------|------|
| −22.5° ~ 22.5° | `right` |
| 22.5° ~ 67.5° | `above right` |
| 67.5° ~ 112.5° | `above` |
| 112.5° ~ 157.5° | `above left` |
| 157.5° ~ −157.5° | `left` |
| −157.5° ~ −112.5° | `below left` |
| −112.5° ~ −67.5° | `below` |
| −67.5° ~ −22.5° | `below right` |

### 각도 라벨 (B2)

| 각 크기 θ | mark size | label pos |
|----------|-----------|-----------|
| ≥ 90° | 0.8–1.0 | 1.1–1.3 |
| 60°–90° | 0.7–0.9 | 1.2–1.4 |
| 30°–60° | 0.6–0.8 | 1.3–1.5 |
| 15°–30° | 0.5–0.7 | 1.5–1.8 |
| < 15° | 외부 전용 | leader line |

### 변 길이 라벨 (B3)

- 외측 수직 오프셋 6–8pt
- 숫자+단위: **수평 유지** (`sloped` 금지)
- 변수 기호만 `sloped` 허용

### 충돌 우선순위

정점 라벨 (고정) > 변 길이 라벨 (pos 조정) > 각 라벨 (pos 축소/외부)

---

## 치수선 결정 트리

```
1. 내부 선분?           → Method 1 (\tkzLabelSegment + fill=white)
2. 레이어 ≥ 2?          → Pattern D7 (S=2) / D8 (S≥3)
3. C/L ≥ 2? (짧+긴라벨) → Pattern D9 (Leader)
4. 호/반경?             → Pattern D10 (Arc/radial)
5. 경사 변?             → Pattern D6 (법선 외측)
6. 수직 변?             → Pattern D5 (외측 오프셋)
7. 수평 변:
   ├── L < 4  → Pattern D4 (bend=30, font=\footnotesize)
   └── L ≥ 4  → Method 2  (bend=20, font=\small)
```

**bend 값**: L≤2→35, L≤4→30, L≤6→20, L≤10→15, L>10→10
**단위**: `\,\mathrm{cm}` (thin space). `\;\mathrm{cm}` 금지.
**스택**: base=0.5cm, step=0.4cm (k번째 offset = 0.5 + (k-1)×0.4).

---

## 선 · 색 · 채움 계층

### 선 굵기 (E1)

| 역할 | exam | textbook | workbook | academy | modern | TikZ 키 |
|------|:----:|:--------:|:--------:|:-------:|:------:|---------|
| 주도형 | 0.50 | 0.65 | 0.55 | 0.45 | 0.80 | `line width=Xpt` |
| 강조 엣지 | — | 1.00 | 0.80 | 0.60 | 1.20 | `highlight` style |
| 보조선 | 0.40 | 0.40 | 0.40 | 0.35 | 0.60 | `aux` style, dashed |
| 축 | 0.50 | 0.80 | 0.60 | 0.50 | 0.80 | `semithick` |
| 격자 | — | 0.30 | — | — | 0.30 | `very thin, densely dotted` |

### 색상 전략 (E2)

| 전략 | 프리셋 | 구현 |
|------|--------|------|
| 흑백 (1색) | exam, academy | 검정 선 + 회색 음영 |
| 2-tone (흑+accent) | textbook, workbook | `\definecolor{accent}{HTML}{...}`, 면적 10% 이내 |
| 4-color | modern | 주(검정) + accent1(빨강) + accent2(파랑) + accent3(초록) |

### 채움 패턴 (E3)

| 용도 | opacity | 코드 |
|------|---------|------|
| 배경 옅게 | 0.10 | `fill=gray, opacity=0.1` |
| 적분 영역 | 0.20 | `fill=blue!20` |
| 핵심 강조 | 0.30 | `fill=red!30` |
| 최대 허용 | 0.40 | 이상은 텍스트 가독성 위협 |

빗금: `\usetikzlibrary{patterns}` → `north east lines`, `crosshatch` 등.

---

## 그래프 · 3D 핸드오프 경로

### F · 함수 그래프 (pgfplots)

tkz-euclide 범위 밖. 사용자가 `y=f(x)` 그래프, 접선, 적분 영역을 요청하면 pgfplots로 전환한다. `\usepackage{pgfplots}` + `\pgfplotsset{compat=1.18}` 필수. 축 스타일은 간이(`axis lines=middle`) vs 상세(격자 포함) 구분. 상세: `research/06_graphs-coords/F1-F4`, `research/F-G-SCOPE-PROPOSAL.md`.

### G · 3D 입체도형 (tikz-3dplot)

tkz-euclide 범위 밖. 정육면체·원뿔·절단면 등 3D 요청 시 tikz-3dplot로 전환한다. `\tdplotsetmaincoords{70}{110}` 기본 관측각. 숨은선은 `dashed, thin`. 상세: `research/07_solid-3d/G1-G3`, `research/F-G-SCOPE-PROPOSAL.md`.

---

## 참조 파일 트리

```
research/
├── PLAN.md                              — 리서치 계획 (7 AXIS, 5 Phase)
├── CODEX-REVIEW.md                      — Phase 2 검증 + Phase 3a/3c 수정 기록
├── SKILL-UPDATE-PROPOSAL.md             — skill.md 패치 제안 (cherry-pick)
├── TKZ-PATTERNS.md                      — 재사용 가능 스니펫 총집합
├── DESIGN-SYSTEM.md                     — 이 문서 (스타일 시트)
├── F-G-SCOPE-PROPOSAL.md               — F/G 핸드오프 결정안
├── measurements.csv                     — 12행 측정 데이터 (5군)
├── corpus/
│   └── README.md                        — 공개 소스 정책 + 확장 방법
├── 01_publisher-catalog/                — AXIS A: 출판사 5군 분석
│   ├── A1-suneung.md … A5-foreign.md
│   └── SUMMARY-comparison-table.md      — 정량 비교표 (8행 × 7컬럼)
├── 02_text-placement/                   — AXIS B: 라벨 배치 규칙
│   ├── B1-vertex-labels.md              — 8방위 + 충돌 우선순위
│   ├── B2-angle-labels.md               — pos-by-theta 표
│   ├── B3-length-labels.md              — 외측 오프셋 + 수평 유지
│   ├── B4-coordinate-labels.md          — 좌표평면 (pgfplots)
│   └── B5-korean-mix.md                 — 한글·수식 혼용 규칙
├── 03_typography/                       — AXIS C: 폰트·크기·스타일
│   ├── C1-font-families.md              — 3 프리셋 폰트 조합
│   ├── C2-size-hierarchy.md             — pt 계층 표
│   ├── C3-italic-roman.md              — ISO 80000-2 + P1 정책
│   ├── C4-symbols.md                    — 특수 기호 (\cong, \angdeg)
│   └── preambles/
│       ├── preset-exam.tex              — 수능 (컴파일: 폰트 의존)
│       ├── preset-textbook.tex          — 교과서 (폰트 의존)
│       └── preset-modern.tex            — 현대 (폰트 의존)
├── 04_dashed-dimension/                 — AXIS D: 치수선 세밀화
│   ├── D1-D7 규격 문서
│   ├── DECISION-TREE.md                 — 결정적 7단계 우선순위
│   ├── catalog/
│   │   ├── fig-D01.tex … fig-D30.tex   — 30 변형 (전수 컴파일 OK)
│   │   ├── fig-D01.pdf … fig-D30.pdf   — 컴파일 PDF
│   │   └── README.md                    — 컴파일 매트릭스
│   └── real-examples/
│       ├── ex1-improved.tex             — 1.md 이등변 (컴파일 OK)
│       ├── ex2a-parallelogram.tex       — 2.md 평행사변형
│       ├── ex2b-isosceles.tex           — 2.md 이등변
│       ├── ex2c-trapezoid.tex           — 2.md 사다리꼴
│       └── ex3-improved.tex             — 3.md 20° 이등변
├── 05_line-color-fill/                  — AXIS E: 선·색·채움
│   ├── E1-line-weight.md                — 프리셋별 선 굵기 Lookup
│   ├── E2-color-strategy.md             — 3 전략 (흑백/2-tone/4색)
│   └── E3-fill-patterns.md             — opacity + 빗금
├── 06_graphs-coords/                    — AXIS F: pgfplots (핸드오프)
│   ├── F1-F4 규격 문서
│   └── examples/ graph-01/02.tex+pdf    — 컴파일 OK
└── 07_solid-3d/                         — AXIS G: tikz-3dplot (핸드오프)
    ├── G1-G3 규격 문서
    └── examples/ solid-01/02.tex+pdf    — 컴파일 OK
```

---

## 샘플 문제 적용 결과

| 문제 | 도형 유형 | 적용 패턴 | 참조 tex | 개선 요약 |
|------|----------|----------|----------|----------|
| 1.md | 이등변 ∠BAC=40°, CD=BC=CE | B1(8방위) + B2(40° pos) + D5(동치마크 3층) | `ex1-improved.tex` | 각 라벨 pos를 theta 기반으로 조정, 동치 마크 3계층(`\|`,`\|\|`,`\|\|\|`) 체계화 |
| 2.md-a | 평행사변형 BP=4 | B1(4꼭짓점 외각) + D6(경사 치수) + Method 1(MN 내부) | `ex2a-parallelogram.tex` | 내부/외부 치수선 자동 분리, font `\small`로 통일 |
| 2.md-b | 이등변 AB=AC, BD=CD | B2(54° pos) + D5(동치 2층) | `ex2b-isosceles.tex` | D5 동치 + B2 각 배치 dual-purpose 예시 |
| 2.md-c | 사다리꼴 AD=15, BC=21 | Method 2(수평 L≥4) + Method 1(EF 내부) | `ex2c-trapezoid.tex` | `\,\mathrm{cm}` 통일, font `\small` |
| 3.md | 이등변 ∠A=20°, 3중 이등변 | B2(20° 좁은각 pos=1.5) + D5(동치 3층) | `ex3-improved.tex` | 좁은 각 size=0.6/pos=1.5 적용, 다층 마크 분리 |
