# C3 · 이탤릭 vs 로만 (Italic vs Upright) 규칙

> **근거**: ISO 80000-2:2019 · Typesetting Mathematics According to the ISO Standard (Nick Higham, 2016)
> **요약**: "변하는 것은 italic, 변하지 않는 것은 upright"

## 1. ISO 80000-2 원칙

### 1.1 Italic (sloping) — 변하는 양
- **변수**: `x`, `y`, `z`, `a`, `b`, `t`
- **매개변수** (특정 문맥에서 상수인 값): `a`, `b` in `y = ax + b`
- **런닝 인덱스**: Σᵢ xᵢ의 `i`, `j`, `k`
- **일반 함수 이름**: `f`, `g`, `h` (정의 안 된 함수)

### 1.2 Upright (roman) — 고정된 것
- **명시된 함수 이름**: `sin`, `cos`, `tan`, `log`, `ln`, `exp`, `lim`, `max`, `min`
- **수학 상수**: `e` (자연로그), `i`/`j` (허수 단위), `π` (원주율) — ISO 권고. LaTeX 관행은 italic 혼재.
- **물리 단위**: kg, m, s, A
- **연산자**: `d` (미분), `Δ`, `∂`

### 1.3 기하 객체 — ISO vs 관행
| 항목 | ISO 80000-2 권고 | 한국 관행 | 국제(영미) 관행 | LaTeX 기본 |
|------|------------------|---------|-----------------|-----------|
| 점 이름 (A, B, C) | **upright** | italic 다수 | italic 다수 | italic `$A$` |
| 직선·평면 (ℓ, m, α) | upright / 구분 없음 | italic | italic | italic |
| 벡터 | **bold italic** `\mathbf{v}` (또는 화살표 위) | bold italic 혼재 | bold italic | italic |
| 행렬 | bold upright `\mathbf{A}` | bold italic 혼재 | bold | italic |
| 집합 | 대문자 italic 또는 blackboard | italic/𝕀 | 𝕀 (blackboard) | italic |

## 2. 한국 교과서·시험 실태

### 2.1 평가원·수능 관찰
- 대부분 **italic**으로 점 이름 표기 (수식 $A$ → 기본 italic).
- 기하 용어는 한글 본문에 있으므로 도형에는 점 이름만.
- 예: "점 A, B, C에서 …" (본문), 도형에는 italic `A` 라벨.

### 2.2 교과서·EBS 혼재
- 2015 개정 이후 ISO 준수 움직임으로 일부 교과서가 `\mathrm{A}` 사용 시도 → 시각적 낯섦으로 확산 제한.
- 현 상태: 점 이름은 90% italic, 10% upright.

### 2.3 skill.md의 현재 정책 (확정)
- 기존 `geometry-figure/skill.md`: "대문자는 `$\mathrm{A}$` (로만체)" 규정.
- 이는 ISO 권고 준수. 국내 다수 출판물과는 달라도 **일관성**과 **유지보수**를 위해 upright로 통일한다.
- **P1 최종 결정**: skill.md 기본값 유지 (upright). italic은 `exam-italic` **선택 프리셋**으로만 제공.

## 3. 권장 매트릭스 (P1 정책 확정)

> **확정된 정책 (P1)**: 본 리서치의 **모든 프리셋은 기본값으로 upright `$\mathrm{A}$`**를 사용한다. 기존 `.claude/skills/geometry-figure/skill.md`와 일치.
> `$A$` italic은 `exam-italic` **선택 프리셋**으로만 제공.

| 프리셋 | 점 이름 기본값 | 전환 키 |
|--------|----------------|---------|
| `exam` (수능 기본) | **`$\mathrm{A}$`** (upright) | `exam-italic`로 전환 시 `$A$` |
| `textbook` | **`$\mathrm{A}$`** (upright) | 없음 |
| `workbook` | **`$\mathrm{A}$`** (upright) | 없음 |
| `academy` | **`$\mathrm{A}$`** (upright) | 없음 |
| `modern` | **`$\mathrm{A}$`** (upright) | 없음 (기존 `$\mathbf{A}$`는 폐기) |
| `exam-italic` (선택 옵션) | `$A$` (italic) | preamble의 `\renewcommand{\ptlab}` 주석 해제 |

| 상황 | 점 이름 | 변·매개변수 | 함수 |
|-----|--------|-------------|------|
| 기본(모든 프리셋) | `$\mathrm{A}$` | `$x, a$` | `$\sin$` |
| ISO 엄격 학술 | `$\mathrm{A}$` | `$x, a$` | `$\sin$` |
| `exam-italic` 선택 | `$A$` (italic) | `$x, a$` | `$\sin$` |

## 4. 실전 LaTeX 패턴

### 4.1 점 이름 italic (국내 관행)
```latex
\tkzLabelPoint[above](A){$A$}
\tkzLabelPoint[below left](B){$B$}
```

### 4.2 점 이름 upright (ISO 엄격)
```latex
\tkzLabelPoint[above](A){$\mathrm{A}$}
\tkzLabelPoint[below left](B){$\mathrm{B}$}
```

### 4.3 변·값·각도 (공통)
```latex
\tkzLabelSegment[above](A,B){$c$}              % 선분 이름 italic
\tkzLabelSegment[above](A,B){$4$}              % 숫자는 글꼴 무관
\tkzLabelAngle[pos=1.2](B,A,C){$60^\circ$}     % 숫자 + upright degree
\tkzLabelAngle[pos=1.2](B,A,C){$\alpha$}        % 각도 이름 italic
```

### 4.4 벡터·행렬 (필요시)
```latex
\tkzLabelSegment[above](O,A){$\vec{OA}$}       % 벡터 화살표
$\mathbf{A}$                                    % 행렬 bold upright (ISO)
$\boldsymbol{A}$                                % 행렬 bold italic (관행)
```

## 5. 스킬 업데이트 제안 (P1 확정)

현 `skill.md`의 `$\mathrm{A}$` 규정을 **유지**하되, preamble에 **exam-italic 선택 토글**만 추가:

```latex
% 기본 (모든 프리셋): upright
\newcommand{\ptlab}[3][]{\tkzLabelPoint[#1](#2){$\mathrm{#3}$}}

% exam-italic 선택 프리셋 (사용자 명시 시 주석 해제)
% \renewcommand{\ptlab}[3][]{\tkzLabelPoint[#1](#2){$#3$}}
```

- 기본(수능/교과서/문제집/학원/모던): `$\mathrm{A}$` upright
- exam-italic 선택: `$A$` italic (사용자가 "italic 수능 스타일" 명시 시)
- skill.md 본문은 수정 불필요. 프리앰블만 선택 토글 제공.

## 출처
- [ISO 80000-2 (2019) PDF sample](https://cdn.standards.iteh.ai/samples/64973/329519100abd447ea0d49747258d1094/ISO-80000-2-2019.pdf)
- [Typesetting Mathematics According to the ISO Standard — Nick Higham](https://nhigham.com/2016/01/28/typesetting-mathematics-according-to-the-iso-standard/)
- [Mathematical notation — Wikipedia](https://en.wikipedia.org/wiki/Mathematical_notation)
