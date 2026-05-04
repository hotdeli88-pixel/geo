# C4 · 특수 기호 일관성

> **목적**: 기하·대수에서 자주 등장하는 특수 기호의 LaTeX 표현 표준화

## 1. 각도 기호 `°`

| 표기법 | LaTeX | 결과 | 사용 |
|--------|-------|-----|------|
| **표준** | `$60^\circ$` | 60° | **권장** (수식 모드, Times·LM 호환) |
| 금지 | `60°` (직접 유니코드) | 결과 폰트 깨짐 | 절대 사용 금지 |
| 금지 | `\degree` (siunitx 필요) | 60° | skill.md 규정상 금지 |
| 허용 | `\ang{60}` (siunitx) | 60° | siunitx 로드 시만 |

**skill.md 각도 기호 규정 확인**: `$40^\circ$` 형식만 사용. `\degree` 금지.

## 2. 관계 기호

| 개념 | 기호 | LaTeX | 권장 대안 | 비고 |
|-----|------|-------|----------|------|
| 평행 | ∥ | `\parallel` | `\mathbin{/\mkern-5mu/}` | amssymb 로드 시 `\parallel` 표준 |
| 불평행 | ∦ | `\nparallel` | — | amssymb 필요 |
| 수직 | ⊥ | `\perp` | — | 표준 |
| 닮음 | ∽ | `\sim` | `\backsim` | `\sim`이 표준 (닮음 비례) |
| 합동 (기하) | ≅ | **`\cong`** | — | **기하 합동 전용** (삼각형 합동, ≅) |
| 합동 (수론) | ≡ | `\equiv` | — | **수론(modulo) 전용** — 기하에서 사용 금지 |
| 비례 | ∝ | `\propto` | — | 표준 |
| 근사 | ≈ | `\approx` | `\simeq` | 수치 근사 `\approx`, 기하 근사 `\simeq` |

### 기하 합동 ≅ 정책 (P2)
- **정책 결정**: 기하 합동 기호는 **`\cong` (≅)**로 표준화.
- `\equiv`는 **수론 합동(a ≡ b mod n)** 전용 — 기하 문제에서 절대 사용 금지.
- 삼각형 ABC ≅ 삼각형 DEF → `\triangle\mathrm{ABC} \cong \triangle\mathrm{DEF}`.
- 국내 관행 혼재에도 불구하고 본 리서치는 `\cong` 단일화. 사용자가 수론 맥락을 명시한 경우에만 `\equiv`.

## 3. 삼각형·각도 전용 기호

| 개념 | 기호 | LaTeX | 비고 |
|-----|------|-------|------|
| 각 | ∠ | `\angle` | `\angle ABC` |
| 삼각형 | △ | `\triangle` | `\triangle ABC` |
| 직각 기호 (도형) | ⊾ | `\tkzMarkRightAngle` (tkz-euclide) | 도형에선 매크로, 본문엔 `\angle` 후 90° |
| 호 | ⌢ | `\overgroup` (없음 → `\wideparen` from yhmath) | `\wideparen{AB}` = 호 AB |
| 길이 표시 | \|AB\| | `|AB|` 또는 `\overline{AB}` | 양쪽 혼용 |
| 선분 | AB | `\overline{AB}` | 관행적 |
| 벡터 | → | `\vec{AB}` | 화살표 위 |

## 4. 집합·논리 기호 (기하 문제 흔함)

| 기호 | LaTeX | 사용 |
|-----|-------|------|
| ∈ | `\in` | 점 ∈ 직선 |
| ∉ | `\notin` | 점 ∉ 원 |
| ∩ | `\cap` | 교집합, 두 도형 교점 |
| ∪ | `\cup` | 합집합 |
| ⊂ | `\subset` | 부분집합 |
| ∅ | `\emptyset` / `\varnothing` | 공집합 |

## 5. 도량 단위

| 단위 | LaTeX | 권장 |
|-----|-------|------|
| cm | `\mathrm{cm}` 또는 `\,\mathrm{cm}` | 공백 `\,` 포함 |
| 각도 (수식) | `^\circ` | 기본 |
| 각도 (본문) | `°` 또는 `\degree` (gensymb) | 가급적 수식 사용 |

**예**:
```latex
\tkzLabelSegment[above](A,B){$4\,\mathrm{cm}$}
% 또는 단위 생략 (수능 관행):
\tkzLabelSegment[above](A,B){$4$}
```

## 6. 국내 관행 특이사항

### 6.1 각도 표기 순서
- 국내: ∠ABC (B가 꼭짓점) — 국제 동일
- 영미: angle ABC with vertex B — 동일

### 6.2 길이 절댓값 표기
- 국내 교과서: `AB` (선분 이름을 그대로 길이로 사용)
- 엄격: `\overline{AB}` (선분) vs `|AB|` 또는 `AB` (길이)
- tkz-euclide 라벨에서는 `$AB$` 혹은 `$\overline{AB}$` 선택.

### 6.3 "삼각형의 각 A"
- 국내: ∠A = 60° (단문자)
- 정식: ∠BAC = 60° (3문자)
- 도형 라벨에서는 **∠A 형태** 다수.

## 7. 자주 틀리는 패턴

| 잘못된 패턴 | 바른 패턴 | 이유 |
|------------|----------|------|
| `60°` (본문 직접) | `$60^\circ$` | 폰트 일관성 |
| `\triangle ABC` | `\triangle \mathrm{ABC}` 또는 `\triangle ABC` (italic OK) | italic 관행이면 그대로 |
| `//` (평행) | `\parallel` | 슬래시는 수학 기호 아님 |
| `=~` (닮음) | `\sim` | ASCII 표기 금지 |
| `angle` (영어 그대로) | `\angle` | 기호 사용 |

## 8. 권장 매크로 모음 (preamble 삽입용)

```latex
% 자주 쓰는 단위·기호 매크로
\newcommand{\unit}[1]{\,\mathrm{#1}}           % $4\unit{cm}$ → 4 cm
\newcommand{\angdeg}[1]{#1^\circ}              % $\angdeg{60}$ → 60°
% 각도·삼각형 (amssymb 이미 포함)
\newcommand{\ang}[1]{\angle #1}
\newcommand{\trig}[1]{\triangle #1}
```

> **중요**: `\deg`는 LaTeX 기본 정의(math operator)가 존재함. `\newcommand{\deg}`는 "Command \deg already defined" 에러로 컴파일 실패. 반드시 **`\angdeg`** 같은 새 이름을 써야 함.

## 출처
- [ISO 80000-2 (2019)](https://cdn.standards.iteh.ai/samples/64973/329519100abd447ea0d49747258d1094/ISO-80000-2-2019.pdf)
- `amssymb`, `amsmath` LaTeX 공식 매뉴얼
- tkz-euclide 매뉴얼 (프로젝트 root PDF)
