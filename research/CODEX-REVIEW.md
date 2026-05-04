## 1. COMPLETENESS MATRIX

| AXIS | 평가 | 근거 |
|---|---|---|
| AXIS A · 출판물 스타일 카탈로그 | PARTIAL | `research/01_publisher-catalog/*.md`와 `SUMMARY-comparison-table.md`는 있으나, PLAN이 요구한 `corpus/`, `measurements.csv`, 50개 샘플 실측이 없음(`research/PLAN.md:247-248`, `research/PLAN.md:324-327`). 값도 “추정”으로 표시됨(`research/01_publisher-catalog/A1-suneung.md:12`, `research/01_publisher-catalog/A1-suneung.md:49`). |
| AXIS B · 텍스트 배치 관례 | PARTIAL | `research/02_text-placement/B1-B5*.md`는 존재하고 8방위/pos 규칙을 제시하지만, “한국 교과서 측정 기반 추정치” 수준(`research/02_text-placement/B1-vertex-labels.md:11`, `research/02_text-placement/B2-angle-labels.md:88`)이며 실제 측정·충돌 테스트 없음. |
| AXIS C · 타이포그래피 체계 | PARTIAL | C1-C4와 3개 preamble은 있으나 `\deg` 재정의 오류, italic/upright 정책 충돌, 폰트 hard dependency가 남음(`research/03_typography/C3-italic-roman.md:40-43`, `research/03_typography/C4-symbols.md:100-111`, `research/03_typography/preambles/preset-exam.tex:49`). |
| AXIS D · 점선 길이표시 세밀화 | PARTIAL | D1-D7, `DECISION-TREE.md`, real examples, fig-D01-D20까지만 있음. PLAN은 fig-D30+와 compiled PDF를 요구함(`research/PLAN.md:157-160`, `research/PLAN.md:324-325`). 결정 트리와 예제 매핑 오류도 있음(`research/04_dashed-dimension/DECISION-TREE.md:136-151`). |
| AXIS E · 선·색·채움 | PARTIAL | E1-E3은 있으나 수능 선 굵기 값이 AXIS A와 충돌함: A1은 0.5pt(`research/01_publisher-catalog/A1-suneung.md:15`), E1은 1.0pt(`research/05_line-color-fill/E1-line-weight.md:10`, `research/05_line-color-fill/E1-line-weight.md:51`). 색상도 “실측값 아님”(`research/05_line-color-fill/E2-color-strategy.md:110`). |
| AXIS F · 그래프·좌표평면 | PARTIAL | F1-F4만 작성됨. PLAN은 F1-F8까지 요구함(`research/PLAN.md:177-191`). 예제 PDF는 있으나 skill.md 통합 범위·예외사항 조정이 없음. |
| AXIS G · 3D 입체도형 | PARTIAL | G1-G3와 예제 2개는 있으나 PLAN의 G4/G5가 독립 산출물로 없음(`research/PLAN.md:196-200`). `tikz-3dplot` 근사는 명시적으로 실측 없음(`research/07_solid-3d/G1-projection.md:52`). |

## 2. CRITICAL ISSUES

- `\deg` macro 재정의는 TeX 컴파일을 깨뜨릴 가능성이 큼. `\deg`는 LaTeX에 이미 정의된 math operator라 `\newcommand{\deg}`는 실패한다. 문제 위치: `research/03_typography/C4-symbols.md:100-111`, 실제 preamble: `research/03_typography/preambles/preset-exam.tex:49`.

- `\ptlab` macro가 tkz-euclide 문법상 불완전하다. `\tkzLabelPoint[#2]{$#1$}`는 label 대상 point `(A)`가 빠져 있어 사용하면 깨진다. 위치: `research/03_typography/preambles/preset-exam.tex:42-46`. 같은 패턴이 `preset-textbook.tex`에도 있음.

- `D6`의 arc length snippet은 tkz-euclide 문법이 아니다. `\tkzDrawArc[dashed, thin](O, 3.5cm)(A,B)`는 `(center, point)(end point)` 또는 `[R](center,radius)(angles)` 계열로 써야 한다. 위치: `research/04_dashed-dimension/D6-special-cases.md:24-28`.

- `C4-symbols.md`가 “skill.md line 117”을 잘못 인용한다. 실제 `.claude/skills/geometry-figure/skill.md:117`은 `\tkzDefGoldenRatio`이고, 합동 기호 규정이 아니다. 잘못된 근거로 skill.md 교체를 유도한다: `research/03_typography/C4-symbols.md:28-34`.

- 기존 skill.md 정책과 연구 산출물의 점 라벨 정책이 충돌한다. 기존 skill.md는 대문자 점을 `$\mathrm{A}$`로 고정(`.claude/skills/geometry-figure/skill.md:540`, `.claude/skills/geometry-figure/skill.md:585`)하지만 C3는 수능 기본을 `$A$` italic으로 바꾸자고 제안함(`research/03_typography/C3-italic-roman.md:31-43`, `research/03_typography/C3-italic-roman.md:83-90`). 사용자 정책 결정 없이 merge하면 출력 일관성이 깨진다.

- `D7` 수직 방향 규칙 내부가 서로 충돌한다. 표에서는 “사각형의 왼쪽 변 AB = bend right in B→A”라고 쓰고(`research/04_dashed-dimension/D7-direction-rules.md:55`), compact tree는 “아래→위 왼쪽 변 = bend left”라고 쓴다(`research/04_dashed-dimension/D7-direction-rules.md:246-248`). 하나는 틀리다.

- `DECISION-TREE.md`의 real example mapping이 틀렸다. `3.md`는 20° 이등변 문제(`3.md:1-2`)인데, decision tree는 Ex.C에서 `3.md`를 `AD=15, BC=21` 사다리꼴 문제로 처리한다(`research/04_dashed-dimension/DECISION-TREE.md:147-151`). 실제 사다리꼴은 `2.md:5-9`에 들어 있다.

- `2.md`에는 세 문제가 들어 있는데 연구는 평행사변형 하나만 처리한다. 실제 `2.md:1-9`에는 이등변, 평행사변형, 사다리꼴이 모두 있다. `ex2-improved.tex`는 평행사변형만 다룸(`research/04_dashed-dimension/real-examples/ex2-improved.tex:1-3`).

- `D1` overshoot 예시는 TikZ calc 문법이 불안정하고 “근사”라고만 되어 있다. 이 스니펫이 skill.md로 들어가면 복사 사용 시 깨질 수 있다: `research/04_dashed-dimension/D1-extension-lines.md:51-55`.

- preamble files hard-depend on local/system fonts with no fallback strategy. `Noto Serif CJK KR`, `Inter`, `Pretendard`, `TeX Gyre Termes Math`가 없는 환경에서는 compile failure 가능성이 높다(`research/03_typography/preambles/preset-exam.tex:10-19`). skill.md에는 안전한 fallback이 필요하다.

- 컴파일 검증 산출물이 없다. PLAN은 `preambles/*.tex` 컴파일 성공과 D catalog PDF를 요구했지만(`research/PLAN.md:324-328`), `research/04_dashed-dimension/catalog/`에는 `.tex`만 있고 PDF가 없다.

## 3. HIGH-PRIORITY IMPROVEMENTS

- 실측 데이터가 없다. PLAN의 핵심 루프는 “보고 측정하고 재현”(`research/PLAN.md:20-24`)인데 대부분 “추정”이다. `measurements.csv`와 `corpus/`가 없어서 AXIS A/C/E의 pt/HEX 값을 skill.md 기본값으로 넣기 어렵다.

- Method numbering이 충돌한다. 기존 skill.md는 길이 표시 방법 1-3을 이미 정의함(`.claude/skills/geometry-figure/skill.md:788-917`). `DECISION-TREE.md`는 Method 4-10을 새로 만들지만 일부는 기존 Method 2/3의 변형일 뿐이다(`research/04_dashed-dimension/DECISION-TREE.md:30-43`). merge 시 “Method 4”가 독립 방법인지 preset인지 불명확하다.

- AXIS D decision tree의 조건식이 모순된다. Ex.A에서 `L=5 ≥ 4`이면 Method 3 분기인데 바로 “Method 2도 가능, Method 2 우선”으로 뒤집는다(`research/04_dashed-dimension/DECISION-TREE.md:136-140`). 결정 트리라기보다 의견 메모다.

- `font=\Large`가 기존 skill.md Method 2 기본값(`.claude/skills/geometry-figure/skill.md:811-858`)과 연구 산출물 곳곳에 남아 있다. C2는 수능/교과서 라벨을 `\small` 또는 `\footnotesize`로 제안함(`research/03_typography/C2-size-hierarchy.md:86-96`). 기본값을 통일해야 한다.

- 단위 spacing이 `\;`와 `\,`로 갈린다. skill.md Method 2는 `$4\;\mathrm{cm}$`(`.claude/skills/geometry-figure/skill.md:812`), B5/C4는 `$4\,\mathrm{cm}$` 권장(`research/02_text-placement/B5-korean-mix.md:388-397`, `research/03_typography/C4-symbols.md:59-71`). 하나로 정해야 한다.

- 선 굵기 계층이 서로 충돌한다. A1/SUMMARY/preset-exam은 수능 main line 0.5pt(`research/01_publisher-catalog/A1-suneung.md:15`, `research/01_publisher-catalog/SUMMARY-comparison-table.md:273-300`, `research/03_typography/preambles/preset-exam.tex:27-33`)인데 E1은 수능 주도형 1.0pt라고 한다(`research/05_line-color-fill/E1-line-weight.md:6-15`, `research/05_line-color-fill/E1-line-weight.md:50-51`).

- AXIS F/G를 skill.md의 “예외사항”과 어떻게 연결할지 결정되지 않았다. 기존 skill.md는 3D/함수 그래프를 제외한다고 명시함(`.claude/skills/geometry-figure/skill.md:1000-1006`). 연구는 pgfplots/tikz-3dplot 확장을 제안하지만 skill scope 변경안이 없다.

- `DESIGN-SYSTEM.md`, `TKZ-PATTERNS.md`, `SKILL-UPDATE-PROPOSAL.md`가 없다. PLAN이 Phase 4/5 통합 문서로 명시함(`research/PLAN.md:300-302`, `research/PLAN.md:315-316`).

- `2.md`/`3.md` sample indexing을 재정리해야 한다. 지금은 `2.md`에 세 문제가 들어 있고, research는 PLAN의 가정만 따라 일부만 처리했다(`2.md:1-9`, `research/PLAN.md:372-374`).

## 4. LOW-PRIORITY NITS

- `D2` 표의 inline code가 Markdown escape 때문에 `\|-\|`처럼 보인다. 실제 TikZ option은 `[|-|]`이다(`research/04_dashed-dimension/D2-dimension-lines.md:58-64`).

- `C4`에서 `\ang{60}`를 허용한다고 쓰지만 skill.md는 `^\circ`만 허용하는 쪽이라 혼선을 만든다(`research/03_typography/C4-symbols.md:7-14`).

- `A3` 출처에 Scribd/나무위키 의존이 많다(`research/01_publisher-catalog/A3-workbook.md:157-162`). 근거 수준을 분리 표기해야 한다.

- `preset-exam.tex` 주석은 “Latin Modern Math”라고 쓰지만 실제 `TeX Gyre Termes Math`를 설정한다(`research/03_typography/preambles/preset-exam.tex:1-5`, `research/03_typography/preambles/preset-exam.tex:16-20`).

- `graph-01.tex`는 opacity 0.6을 사용한다(`research/06_graphs-coords/examples/graph-01.tex:41-43`). E3/F4는 opacity ≤0.3을 권고한다(`research/05_line-color-fill/E3-fill-patterns.md:122-129`, `research/06_graphs-coords/F4-regions-asymptotes.md:619-623`).

## 5. MISSING PIECES

- `research/SHARED-NOTES.md` 없음. PLAN 산출물에 명시됨(`research/PLAN.md:246-248`, `research/PLAN.md:256-258`).

- `research/measurements.csv` 없음. PLAN은 50개 샘플 측정과 CSV export를 요구함(`research/PLAN.md:224-230`, `research/PLAN.md:247-248`, `research/PLAN.md:324-327`).

- `research/corpus/` 없음. PLAN은 5군 corpus 디렉토리를 요구함(`research/PLAN.md:252-264`, `research/PLAN.md:312`).

- `DESIGN-SYSTEM.md`, `TKZ-PATTERNS.md`, `SKILL-UPDATE-PROPOSAL.md` 없음. PLAN에 명시됨(`research/PLAN.md:300-302`, `research/PLAN.md:315-316`).

- AXIS D catalog가 30+가 아니라 20개뿐이며 catalog PDF도 없음. PLAN 요구: `fig-D01 ~ fig-D30+`, `tex + compiled pdf`(`research/PLAN.md:157-160`, `research/PLAN.md:324-325`).

- “tkz-euclide / 순수 TikZ 코드 쌍”이 체계적으로 없다. PLAN 요구(`research/PLAN.md:157-160`).

- 샘플 문제 5개 전/후 PDF 비교 없음. PLAN 검증 방법(`research/PLAN.md:336-338`).

- Track 3 산출물인 `tkz-euclide.pdf` TOC, skill.md 미커버 영역, `test_figures/*.tex` 분석이 없음(`research/PLAN.md:232-237`).

- AXIS F의 F5-F8 독립 파일 없음. PLAN 요구(`research/PLAN.md:188-191`).

- AXIS G의 G4/G5 독립 검증 없음. PLAN 요구(`research/PLAN.md:196-200`).

## 6. PROPOSED PHASE-3 TASK LIST

1. **Fix broken preamble macros**
   - **File(s) to modify**: `research/03_typography/preambles/preset-exam.tex`, `research/03_typography/preambles/preset-textbook.tex`, `research/03_typography/C4-symbols.md`
   - **What to change**: Replace `\newcommand{\deg}` with `\newcommand{\angdeg}` or `\DeclareRobustCommand{\angdeg}`. Redefine `\ptlab` as `\newcommand{\ptlab}[3][]{\tkzLabelPoint[#1](#2){$#3$}}`.
   - **Expected outcome / acceptance**: All preambles compile under intended engine; no macro redefinition error.

2. **Correct invalid tkz arc snippets**
   - **File(s) to modify**: `research/04_dashed-dimension/D6-special-cases.md`, `research/04_dashed-dimension/catalog/fig-D10.tex`
   - **What to change**: Replace `\tkzDrawArc[dashed, thin](O, 3.5cm)(A,B)` with valid `[R]` syntax or pure TikZ arc using explicit angles.
   - **Expected outcome / acceptance**: Arc length examples compile and render an outer dashed arc.

3. **Reconcile vertical bend direction rules**
   - **File(s) to modify**: `research/04_dashed-dimension/D7-direction-rules.md`, `research/04_dashed-dimension/DECISION-TREE.md`
   - **What to change**: Make the table and compact tree agree for vertical left/right edges. Add a 4-row truth table for up/down drawing direction.
   - **Expected outcome / acceptance**: No contradictory `bend left/right` instruction remains.

4. **Fix sample mapping and split `2.md` cases**
   - **File(s) to modify**: `research/04_dashed-dimension/DECISION-TREE.md`, `research/04_dashed-dimension/real-examples/*`
   - **What to change**: Map `3.md` to the 20° isosceles example. Split `2.md` into `ex2a-isosceles`, `ex2b-parallelogram`, `ex2c-trapezoid`.
   - **Expected outcome / acceptance**: Every actual problem in `1.md`, `2.md`, `3.md` has a matching note and tex file.

5. **Create missing D catalog entries D21-D30**
   - **File(s) to modify**: `research/04_dashed-dimension/catalog/fig-D21.tex` through `fig-D30.tex`
   - **What to change**: Add missing variants: left vertical offset, top horizontal stack, internal short leader, arc outer dimension, dotted extension, arrow one-end, no-unit exam label, long expression label, dense graph collision, trapezoid midline.
   - **Expected outcome / acceptance**: ≥30 catalog `.tex` files exist.

6. **Compile all TeX artifacts and record results**
   - **File(s) to modify**: `research/04_dashed-dimension/catalog/README.md`, generated PDFs
   - **What to change**: Build all catalog, real examples, graph, solid, and preamble files. Add compile matrix with engine and status.
   - **Expected outcome / acceptance**: PLAN compile criteria satisfied or failures documented with fixes.

7. **Rewrite AXIS D decision tree as deterministic rules**
   - **File(s) to modify**: `research/04_dashed-dimension/DECISION-TREE.md`
   - **What to change**: Remove contradictory overrides. Define priority order: internal segment → arc → multi-layer → short-label exterior → long-label leader → fallback inline.
   - **Expected outcome / acceptance**: Each input tuple produces exactly one recommended method plus parameters.

8. **Normalize Method numbering**
   - **File(s) to modify**: `research/04_dashed-dimension/DECISION-TREE.md`, `research/04_dashed-dimension/D*.md`
   - **What to change**: Keep existing skill.md Methods 1-3. Rename new methods as 4A/4B variants or “Patterns D4-D10” to avoid implying full replacement.
   - **Expected outcome / acceptance**: No conflict with `.claude/skills/geometry-figure/skill.md:788-917`.

9. **Resolve label typography policy**
   - **File(s) to modify**: `research/03_typography/C3-italic-roman.md`, `research/03_typography/preambles/*.tex`, planned skill.md diff
   - **What to change**: Add preset switch: exam default italic or upright depending user decision. Do not silently override existing skill.md.
   - **Expected outcome / acceptance**: One explicit policy table maps preset → point label style.

10. **Unify unit spacing and dimension font defaults**
    - **File(s) to modify**: `research/02_text-placement/B5-korean-mix.md`, `research/04_dashed-dimension/D4-label-insertion.md`, `.claude/skills/geometry-figure/skill.md` proposal
    - **What to change**: Choose `\,\mathrm{cm}` or `\;\mathrm{cm}` once. Replace `font=\Large` default with preset-driven `\small`/`\footnotesize`.
    - **Expected outcome / acceptance**: No mixed unit spacing; no oversized default labels.

11. **Resolve line weight contradictions**
    - **File(s) to modify**: `research/05_line-color-fill/E1-line-weight.md`, `research/01_publisher-catalog/SUMMARY-comparison-table.md`
    - **What to change**: Align exam main line to 0.5pt or explain why E1 uses 1.0pt for “main emphasis” only.
    - **Expected outcome / acceptance**: Preset values are internally consistent.

12. **Create `SKILL-UPDATE-PROPOSAL.md`**
    - **File(s) to modify**: `research/SKILL-UPDATE-PROPOSAL.md`
    - **What to change**: Provide diff-style sections against `.claude/skills/geometry-figure/skill.md`: extend, replace, new sections, open policy questions.
    - **Expected outcome / acceptance**: Claude team can merge without guessing.

13. **Create `TKZ-PATTERNS.md`**
    - **File(s) to modify**: `research/TKZ-PATTERNS.md`
    - **What to change**: Extract only compile-safe snippets for Methods 1-10, with required packages/libraries.
    - **Expected outcome / acceptance**: Every snippet is copy-paste compilable.

14. **Create minimal measurement corpus**
    - **File(s) to modify**: `research/measurements.csv`, `research/corpus/README.md`
    - **What to change**: Add at least 10 verified public samples first, with source, DPI/method, line width, label pt, dash pattern.
    - **Expected outcome / acceptance**: Replace “추정” defaults with measured values where possible.

15. **Define F/G skill scope**
    - **File(s) to modify**: `research/SKILL-UPDATE-PROPOSAL.md`, `.claude/skills/geometry-figure/skill.md`
    - **What to change**: Decide whether F/G are full skill features or “handoff recipes” under exceptions.
    - **Expected outcome / acceptance**: Existing exception section is no longer contradicted by research.

## 7. SKILL.MD MERGE STRATEGY

- **Sections to EXTEND**
  - `.claude/skills/geometry-figure/skill.md` “Step 3: 코드 생성” after current code rules: add preset selection, typography switch, unit spacing.
  - “라벨 배치 전략” after `.claude/skills/geometry-figure/skill.md:542-547`: add B1/B2/B3 8방위, angle pos, length label rules.
  - “겹침 방지 전략” after `.claude/skills/geometry-figure/skill.md:954-996`: add collision priority and D7 direction stacking.
  - “점선 표시” after `.claude/skills/geometry-figure/skill.md:920-950`: add dashed/dotted usage by semantic role.

- **Sections to REPLACE**
  - “길이 표시 (Dimension Annotation)” should be partially replaced, not appended blindly. Keep Methods 1-3, but replace defaults `font=\Large`, unit `\;`, and vague “한국 교과서 스타일” claims with preset-driven values and D1-D7 rules.
  - “예외사항” should be replaced or extended if AXIS F/G enter scope. Current text excludes 3D/graphs(`.claude/skills/geometry-figure/skill.md:1000-1006`); research adds pgfplots/tikz-3dplot recipes.

- **NEW sections to add**
  - `## 스타일 프리셋`: `exam`, `textbook`, `workbook`, `modern`, `academy`.
  - `## 점 라벨 타이포그래피 정책`: upright vs italic switch.
  - `## 치수선 결정 트리`: compact deterministic D tree.
  - `## pgfplots 그래프 레시피`: only if user approves F scope.
  - `## tikz-3dplot 입체도형 레시피`: only if user approves G scope.

- **Method numbering reconciliation**
  - Existing Methods 1-3 remain canonical:
    - Method 1: `\tkzLabelSegment`
    - Method 2: dashed arc with `fill=white`
    - Method 3: offset extension + arc
  - New D patterns should be numbered 4-10 only as “advanced patterns”:
    - 4: Method 2 tuned variant
    - 5: vertical offset version of Method 3
    - 6: slanted offset version
    - 7: two-layer stack
    - 8: three-layer stack
    - 9: leader line for short segment
    - 10: arc length/radial label
  - Do not rename existing Method 2/3 inside skill.md.

- **Preset/style switch mechanism**
  - User says “수능 스타일” → `exam`: black, main line 0.5pt, aux 0.4pt dashed, no fill unless required, labels `\small` or chosen point-label policy, no color emphasis.
  - “EBS/교과서 스타일” → `textbook`: 0.65pt main, 2-tone accent, limited fill opacity 0.2-0.3.
  - “쎈/문제집 스타일” → `workbook`: compact labels `\footnotesize`, 0.55pt main, accent optional.
  - “학원 프린트 스타일” → `academy`: compact scale, `\scriptsize`, black only.
  - “현대/컬러 스타일” → `modern`: broader palette, but not default for exam problems.

## 8. APPROVAL MATRIX

| AXIS | Ready-to-merge? | Required changes | Blockers |
|---|---:|---|---|
| A | No | Add `measurements.csv`, clarify measured vs estimated, reduce weak sources | No corpus, no real measurements |
| B | Conditional | Keep as heuristic section, mark values as defaults not measured facts | Unsourced pt values |
| C | No | Fix macros, font fallbacks, decide italic/upright | `\deg` error, point-label policy conflict |
| D | No | Fix invalid snippets, deterministic tree, D30+, compile PDFs | Broken arc syntax, wrong sample mapping, incomplete catalog |
| E | Conditional | Resolve line-width/HEX contradictions | A/E preset mismatch |
| F | Conditional | Decide scope; add F5-F8 or mark out-of-scope | Existing skill.md excludes graphs |
| G | Conditional | Decide scope; verify snippets compile/render | Existing skill.md excludes 3D; mostly approximate |

## 9. UNRESOLVED POLICY QUESTIONS FOR USER

- 점 라벨 기본값을 `$\mathrm{A}$`로 유지할지, “수능 스타일”에서 `$A$` italic으로 바꿀지 결정 필요. 기존 skill.md는 upright다.

- 삼각형 합동 기호를 `\cong`로 표준화할지, 국내 일부 관행인 `\equiv`도 기본 허용할지 결정 필요.

- AXIS F/G를 `geometry-figure` skill의 실제 범위로 포함할지, 아니면 예외사항 아래 “pgfplots/tikz-3dplot로 안내”만 둘지 결정 필요.

- “수능 스타일”에서 점을 완전히 숨길지(`\tkzDrawPoints[size=0]`) 또는 꼭짓점 dot을 1.3pt로 찍을지 결정 필요. 현재 기존 skill.md는 size=0 중심이고 A1은 dot 반지름 값을 제시한다.

- 단위 표기를 문제 본문에 `cm`가 있을 때도 도형에 `$4\,\mathrm{cm}$`로 넣을지, 수능식으로 숫자 `$4$`만 넣을지 결정 필요.

- 색상 강조를 구하는 값에도 허용할지 결정 필요. 기존 skill.md는 구하는 값 강조색/채움 금지(`.claude/skills/geometry-figure/skill.md:582`)인데 EBS/교과서 연구는 강조색 사용을 제안한다.

---

## PHASE-3A FIXER NOTES FOR SKILL.MD

> Phase 3a 수정자가 `.claude/skills/geometry-figure/skill.md`를 **직접 수정하지 않고** 기록한 권장 편집 목록.
> 사용자 정책 결정(P1–P6)에 기반. skill.md 통합 담당자가 Phase 4/5에서 반영할 것.

### Recommended edits to skill.md (do not apply yet)

1. **Method 2 / Method 3 default font**
   - 현재 skill.md Method 2 기본값이 `font=\Large`일 가능성. 프리셋별로 다음으로 교체 권장:
     - exam/textbook 기본 → `font=\small`
     - workbook → `font=\footnotesize`
     - academy → `font=\scriptsize`
     - modern → `font=\normalsize`
   - 프리셋 자동 선택이 없다면 기본값을 `\small`로 단일화 (가장 균형).

2. **Unit spacing** (P5)
   - `\;\mathrm{cm}` → **`\,\mathrm{cm}`**로 통일. skill.md Method 2 예시 전반 교체.

3. **Point label policy** (P1)
   - skill.md `$\mathrm{A}$` upright 정책 **유지**. 변경 불필요.
   - 다만 "exam-italic" 선택 프리셋 존재를 문서에 한 줄 추가 권장: "기본은 `$\mathrm{A}$`; `exam-italic` 프리셋은 `$A$` italic."

4. **Congruence symbol** (P2)
   - skill.md가 `\equiv`를 기하 합동으로 쓰고 있다면 **`\cong`**으로 교체. `\equiv`는 수론 합동 전용으로 명시.

5. **Dimension Annotation 섹션에 "Pattern D4-D10" 교차참조 추가**
   - 기존 Methods 1-3 canonical 유지. 그 뒤에 "고급 변형 패턴은 `research/04_dashed-dimension/` 참조"만 anchor 추가 권장.
   - Method 번호를 4 이상으로 확장하지 말 것 (충돌 방지).

6. **치수선 결정 트리 section 추가** (옵션)
   - `research/04_dashed-dimension/DECISION-TREE.md`의 7단계 우선순위 요약판을 skill.md에 추가하면 자동 선택 기준이 명확해짐.

7. **Line weight contradiction** (P6 + Task 11)
   - skill.md가 "수능 0.5pt"를 canonical로 쓰고 있는지 확인. E1 lookup table이 preset별 값 정리 완료.

### Items NOT to change in skill.md

- 점 라벨 upright `$\mathrm{A}$` 기본 정책 (P1).
- 점 `size=0` 기본값 (P4).
- 색상 강조 금지 규정 (P6, skill.md:582 해당).
- Methods 1-3 이름/번호.

### Open questions for integrator (Phase 4/5)

- Method 2의 skill.md 기본값(font)을 실제 코드 어느 줄에서 `\Large`→`\small`로 바꿀지. 사용자가 프리셋 인자 인식 로직을 추가할지 여부 결정 필요.
- `\ptlab` 매크로를 skill.md 레벨에 포함할지, preamble에만 두고 skill.md는 `\tkzLabelPoint` 직접 사용을 고수할지.
- F/G 범위(P3: handoff recipes)의 skill.md "예외사항" 섹션 정확 문구.

---

## PHASE-3C INTEGRATOR FINAL CHECK

> 일시: 2026-04-16, Phase 3c 통합 완료 후 실행

### 1. `\newcommand{\deg}` 검색

| 파일 | 상태 | 비고 |
|------|------|------|
| CODEX-REVIEW.md | 의도적 | 이슈 기술 문맥 (§2 Critical Issues) |
| C4-symbols.md L110 | 의도적 | "사용 금지" 경고 문맥 |

**결론**: `\newcommand{\deg}`가 실제 코드에는 없음. 모두 경고/설명 문맥. Phase 3a에서 `\angdeg`로 교체 완료. **이상 없음.**

### 2. `\;\mathrm{cm}` 검색

| 파일 | 상태 | 비고 |
|------|------|------|
| CODEX-REVIEW.md (3건) | 의도적 | 이슈 기술 + "금지" 설명 문맥 |
| SKILL-UPDATE-PROPOSAL.md (3건) | 의도적 | R-1 기존 텍스트 인용 + 변경 사유 |
| DECISION-TREE.md L164 | 의도적 | "금지" 명시 문맥 |
| DESIGN-SYSTEM.md L122 | 의도적 | "금지" 명시 문맥 |

**결론**: 모든 `\;\mathrm{cm}` 출현은 "이것이 잘못"이라는 문맥 또는 기존 텍스트 verbatim 인용. 실제 스니펫에서 `\;\mathrm{cm}`를 사용하는 곳 없음. catalog/*.tex, real-examples/*.tex은 모두 `\,\mathrm{cm}` 사용. **이상 없음.**

### 3. `Method [4-10]` 검색

| 파일 | 상태 | 비고 |
|------|------|------|
| CODEX-REVIEW.md L41 | 의도적 | "Method 4-10을 새로 만들지만" — 이것이 문제였다는 기술 |

**결론**: Phase 3a에서 "Method 4-10" → "Pattern D4-D10"으로 전면 교체 완료. DECISION-TREE.md는 모두 "Pattern D4" 등으로 표기. CODEX-REVIEW.md의 출현은 이전 이슈 기록. **이상 없음.**

### 4. `font=\Large` 검색

| 파일 | 상태 | 비고 |
|------|------|------|
| CODEX-REVIEW.md (4건) | 의도적 | 이슈 기술 + 교체 권고 문맥 |
| SKILL-UPDATE-PROPOSAL.md (4건) | 의도적 | R-1/R-2 기존 텍스트 인용 + 변경 제안 |
| DECISION-TREE.md L222 | 의도적 | Quick Reference Card "font=\Large 기본값 금지" |

**결론**: 모든 출현은 "이것을 바꿔야 한다" 또는 "금지"라는 문맥. catalog/*.tex, real-examples/*.tex, preambles/*.tex에 `font=\Large`는 없음. **이상 없음.**

### 종합 판정

4개 검색 패턴 모두 **의도적 출현만 확인됨**. 비의도적(실제 코드에서 잘못 사용) 사례 **0건**.