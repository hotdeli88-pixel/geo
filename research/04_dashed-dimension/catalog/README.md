# Compile Matrix — research/ TeX 산출물

> **빌드 날짜**: 2026-04-16  
> **엔진**: XeLaTeX (TeX Live 2025, Windows native)  
> **명령**: `xelatex -interaction=nonstopmode -halt-on-error <file>`

## 1. 04_dashed-dimension/catalog/ (fig-D01 ~ fig-D30)

| 파일 | 엔진 | 상태 | 비고 |
|------|------|------|------|
| fig-D01.tex | XeLaTeX | OK | Extension lines 기본 |
| fig-D02.tex | XeLaTeX | OK | Dimension line 직선 |
| fig-D03.tex | XeLaTeX | OK | Leader line |
| fig-D04.tex | XeLaTeX | OK | Label insertion fill=white |
| fig-D05.tex | XeLaTeX | OK | Equality marks |, ||, ||| |
| fig-D06.tex | XeLaTeX | OK | Arc length (수정된 arc 문법) |
| fig-D07.tex | XeLaTeX | OK | Direction rules 수평 |
| fig-D08.tex | XeLaTeX | OK | Direction rules 수직 |
| fig-D09.tex | XeLaTeX | OK | Direction rules 경사 |
| fig-D10.tex | XeLaTeX | OK | Arc outer dimension |
| fig-D11.tex | XeLaTeX | OK | Short segment label |
| fig-D12.tex | XeLaTeX | OK | Multi-layer stack (2) |
| fig-D13.tex | XeLaTeX | OK | Multi-layer stack (3) |
| fig-D14.tex | XeLaTeX | OK | Internal diagonal |
| fig-D15.tex | XeLaTeX | OK | Parallel offset exterior |
| fig-D16.tex | XeLaTeX | OK | Slanted offset |
| fig-D17.tex | XeLaTeX | OK | Dense annotation |
| fig-D18.tex | XeLaTeX | OK | No-unit exam label |
| fig-D19.tex | XeLaTeX | OK | Long expression label |
| fig-D20.tex | XeLaTeX | OK | Mixed angle+length |
| fig-D21.tex | XeLaTeX | OK | Left vertical offset |
| fig-D22.tex | XeLaTeX | OK | Top horizontal stack |
| fig-D23.tex | XeLaTeX | OK | Internal short leader |
| fig-D24.tex | XeLaTeX | OK | Arc outer w/ label |
| fig-D25.tex | XeLaTeX | OK | Dotted extension variant |
| fig-D26.tex | XeLaTeX | OK | Arrow one-end dim |
| fig-D27.tex | XeLaTeX | OK | No-unit exam compact |
| fig-D28.tex | XeLaTeX | OK | Long expression offset |
| fig-D29.tex | XeLaTeX | OK | Dense graph collision |
| fig-D30.tex | XeLaTeX | OK | Trapezoid midline |

**소계**: 30/30 OK (0 FAIL)

## 2. 04_dashed-dimension/real-examples/

| 파일 | 엔진 | 상태 | 비고 |
|------|------|------|------|
| ex1-improved.tex | XeLaTeX | OK | 1.md 이등변삼각형 |
| ex2a-parallelogram.tex | XeLaTeX | OK | 2.md 평행사변형 |
| ex2b-isosceles.tex | XeLaTeX | OK | 2.md 이등변 |
| ex2c-trapezoid.tex | XeLaTeX | OK | 2.md 사다리꼴 |
| ex3-improved.tex | XeLaTeX | OK | 3.md 20° 이등변 |

**소계**: 5/5 OK (0 FAIL)

## 3. 03_typography/preambles/

| 파일 | 엔진 | 상태 | 비고 |
|------|------|------|------|
| preset-exam.tex | XeLaTeX | FAIL | `Noto Serif CJK KR` 폰트 미설치 (환경 의존) |
| preset-textbook.tex | XeLaTeX | FAIL | `Noto Serif CJK KR`, `Pretendard` 미설치 |
| preset-modern.tex | XeLaTeX | FAIL | `Inter`, `Pretendard`, `STIX Two Math` 미설치 |

**소계**: 0/3 OK (3 FAIL — 모두 시스템 폰트 부재. LaTeX 문법 오류 아님.)

> **조치**: 프리앰블 코드 자체는 문법적으로 유효. 빌드 환경에 해당 OpenType 폰트를
> 설치하면 컴파일 성공. Codex 리뷰 §2에 이미 "폰트 fallback 전략 필요"로 기록됨.
> skill.md 통합 시 fallback 가이드를 DESIGN-SYSTEM.md에 추가함.

## 4. 06_graphs-coords/examples/

| 파일 | 엔진 | 상태 | 비고 |
|------|------|------|------|
| graph-01.tex | XeLaTeX | OK | 이차함수 + 접선 |
| graph-02.tex | XeLaTeX | OK | 삼각함수 |

**소계**: 2/2 OK (0 FAIL)

## 5. 07_solid-3d/examples/

| 파일 | 엔진 | 상태 | 비고 |
|------|------|------|------|
| solid-01.tex | XeLaTeX | OK | 정육면체 |
| solid-02.tex | XeLaTeX | OK | 원뿔 |

**소계**: 2/2 OK (0 FAIL)

## 종합

| 디렉토리 | 총 파일 | OK | FAIL | 실패 원인 |
|----------|--------:|---:|-----:|----------|
| catalog/ | 30 | 30 | 0 | — |
| real-examples/ | 5 | 5 | 0 | — |
| preambles/ | 3 | 0 | 3 | 시스템 폰트 미설치 |
| graphs examples/ | 2 | 2 | 0 | — |
| solid examples/ | 2 | 2 | 0 | — |
| **합계** | **42** | **39** | **3** | 환경 의존 (코드 오류 0) |

PDF 파일은 각 디렉토리에 보존됨. `.aux`/`.log`/`.out`/`.synctex.gz`는 정리 완료.
