I completed the review, but I could not write `research/GF2-CODEX-REVIEW.md` because the session is read-only and the patch was rejected by the approval settings. Here is the markdown content for that file:

```markdown
# GF2 Codex Review

## 1. STRUCTURAL REVIEW

GF2 is broadly well organized, but it is now too long for a skill that should guide generation behavior quickly. The order is logical at the macro level: reference API (L26-L443), workflow (L447-L627), new GF2 policies (L629-L678), idioms/patterns (L680-L875), dimension logic (L879-L1047), overlap/exception handling (L1049-L1273). That said, the high-value behavioral rules are buried after 600 lines of tkz reference, so Claude may over-index on the older examples before seeing GF2 policy.

There is no duplicate markdown heading, and code fences are balanced: 158 fence markers, even count. The main duplication is conceptual: style presets appear twice, once inside Step 3 (L542-L553) and again as a full section (L629-L649). Label placement is also split across Step 3 (L555-L586), overlap strategies (L1096-L1164), and visual refinement (L1224-L1263). This is usable, but it creates maintenance risk because future preset or priority changes must be edited in multiple places.

The biggest structural gap is that the decision tree (L1011-L1045) references Pattern D4-D10 but the skill only gives executable examples for Methods 1-3. It says “see research” (L1045), but a skill should be self-contained enough for the model to apply the branches without opening research files.

## 2. CRITICAL ERRORS

1. **Point label examples contradict the new typography policy.** The reference block still uses italic point labels `{$A$}` and `{$B$}` at L328-L329, while the policy requires `$\mathrm{A}$` at L540, L625, and L655-L660. This is the most direct R/P policy regression.

2. **Potentially invalid TikZ coordinate syntax in Method 3.** Lines L965-L966, L975-L976, and L1146-L1150 use `($(A)!0.5cm!-90:(B)$)`. TikZ calc interpolation syntax normally uses a numeric fraction for `!t!`, while distance plus angle is not the standard form. If this was not tested, replace with a known-compilable vector/shift pattern from the research examples.

3. **Contradictory circle guidance.** L269 lists `\tkzDrawCircle[R](O,3)` as an example, but L1271 says not to use it and recommends `\tkzDefCircle[R]` followed by `\tkzDrawCircle(O,o)`. If the direct form is discouraged, remove it from the core reference or mark it as legacy.

4. **`\tkzDefCircle[R](O,3) \tkzGetPoint{o}` may be ambiguous.** L181 and L1271 imply `o` is a point on the radius circle. If tkz-euclide returns a point for the radius endpoint this is fine, but the surrounding circle examples mix `\tkzGetPoint` and `\tkzGetPoints{O}{r}` (L183-L190), increasing the chance of generated code using the wrong getter.

5. **`\tkzAutoLabelPoints` appears as a core recommended macro but may not be standard/stable.** It appears in examples and strategy text at L332, L556, L772, L870, L1119-L1125. If this is a local/custom macro, the skill never defines it. If it is package-version dependent, generated standalone examples may fail.

6. **Parallel-marking example likely uses the wrong semantic macro.** L864-L865 use `\tkzMarkSegment[mark=>>]` to show parallelism. `\tkzMarkSegment` is for equality/tick marks, and the skill’s own semantic dashed/marking table says equivalence marks are separate from line style (L1085-L1092). Use arrow decorations or a tested tkz mark for parallel lines.

7. **Internal example contradicts “do not highlight unknown” policy.** The checklist forbids fill/highlight for the sought value and says `\tkzFillAngle` is forbidden for that purpose (L622), but the workflow still recommends using `\tkzFillAngle` for visual confirmation (L518). That may be meant as a temporary debugging step, but it is not scoped as such.

8. **Pattern 4 fills the same angle twice with different colors.** L814 and L819 both fill `(D,Q,F)`, first blue and then red. This is probably a copy/paste error and produces misleading visual semantics.

No malformed code blocks or duplicate section headings were found. R-1’s old `font=\Large` and `\;\mathrm{cm}` do not remain in GF2.

## 3. CONSISTENCY CHECK

- Preset values match between the Step 3 table (L545-L551) and the full preset table (L633-L639): exam 0.50/`\small`, textbook 0.65/`\small`, workbook 0.55/`\footnotesize`, academy 0.45/`\scriptsize`, modern 0.80/`\normalsize`. The only mismatch is column naming: Step 3 says `main_line`, while the canonical table says `main_line_pt`.
- The decision tree generally matches the Method/Pattern mapping from `research/SKILL-UPDATE-PROPOSAL.md`: Method 1 internal, Method 2 canonical, Method 3 offset, D4-D10 advanced (L1019-L1045). However, it does not include the research decision tree’s `special` input or STOP semantics, and it omits concrete parameters for D7-D10 except a research pointer.
- The visual checklist references the correct priority rule from Step 3: L1245 and L1249-L1251 repeat L575. It does not explicitly name B1/B2/B3 except the fallback note at L1263.
- Unit spacing is consistent. `\;\mathrm{cm}` is absent from GF2, and all explicit cm examples use `\,\mathrm{cm}` at L662, L903, L926, L933, L940, and L1044.
- Point labels are not consistent. New examples mostly use `$\mathrm{A}$`, but the core reference still uses `$A$`/`$B$` at L328-L329. Auto labels at L772 and L870 are also uncontrolled by the upright policy unless `\tkzAutoLabelPoints` itself formats labels as roman.

## 4. COMPLETENESS

Against `research/SKILL-UPDATE-PROPOSAL.md`, the requested patches are mostly applied:

- E-1 presets: applied at L542-L553 and L629-L649.
- E-2 8-direction and B1/B2/B3 label rules: applied at L561-L586, though compressed and not cross-referenced by rule IDs.
- E-3 overlap direction stack: applied at L1140-L1164.
- E-4 semantic dashed patterns: applied at L1081-L1092.
- R-1/R-2 Method 2 default font/unit: applied at L902-L949; no `font=\Large` or `\;\mathrm{cm}` remains.
- R-3 exceptions: applied at L1171-L1172.
- R-4 congruence: applied in typography table at L664-L665.
- N-1/N-2/N-3/N-4: applied at L629-L678, L1011-L1045, and L1177-L1222.

The visual refinement loop is directionally complete but not fully actionable. It gives commands (L1230-L1231), loop count (L1226), and checklist (L1236-L1245), but “Read tool로 PNG 판독” (L1232) is Claude-Code-specific and not a reproducible command. It also lacks failure handling for LaTeX logs, missing packages, cropped bounding boxes, and the exact output filename (`pdftoppm` will create `<file>-preview.png`).

The pgfplots handoff example is likely compilable if `pgfplots` is installed (L1184-L1199). The tikz-3dplot handoff is also likely compilable if the package is installed (L1207-L1220). Both are minimal but not Korean exam styled; neither demonstrates labels, hidden-edge policy beyond one dashed edge, or dimensions.

## 5. TOP 10 IMPROVEMENT SUGGESTIONS

1. `.claude/skills/gf2/skill.md` L328-L329: change `$A$`, `$B$` to `$\mathrm{A}$`, `$\mathrm{B}$`. This removes the clearest contradiction with the new typography policy.

2. `.claude/skills/gf2/skill.md` L965-L979 and L1146-L1150: replace `($(A)!0.5cm!-90:(B)$)` style coordinates with tested tkz/TikZ calc code. These snippets are central to Method 3 and D7; if they fail, the decision tree’s advanced branches fail.

3. `.claude/skills/gf2/skill.md` L1016-L1045: expand D4-D10 into a compact self-contained table with exact code templates. A skill should not depend on reading `research/04_dashed-dimension/` during generation.

4. `.claude/skills/gf2/skill.md` L542-L553 and L629-L649: keep one canonical preset table and make Step 3 point to it. This prevents preset drift.

5. `.claude/skills/gf2/skill.md` L332, L556, L772, L870, L1119-L1125: either define/verify `\tkzAutoLabelPoints` or demote it to optional. If it is unavailable, multiple generated examples break.

6. `.claude/skills/gf2/skill.md` L518 and L622: clarify that `\tkzFillAngle` is allowed only as temporary debugging and must be removed from final output when the angle is the unknown. Current wording conflicts.

7. `.claude/skills/gf2/skill.md` L813-L819: fix Pattern 4 so the second red angle is not the same `(D,Q,F)` already filled blue. This is a visible semantic error in a reusable example.

8. `.claude/skills/gf2/skill.md` L864-L865: replace `mark=>>` parallel indication with a tested arrow/parallel-line convention. Equality marks and parallel marks should not share ambiguous segment-mark syntax.

9. `.claude/skills/gf2/skill.md` L1228-L1263: add compile-log triage and exact artifact names: run xelatex, inspect nonzero exit/log, convert to `<name>-preview.png`, then visually check. This makes the loop executable rather than aspirational.

10. `.claude/skills/gf2/skill.md` L1179-L1222: add one labeled/dimensioned pgfplots example and one hidden-edge 3D example with point labels. The current handoff recipes compile, but they do not show how GF2 style policies carry over.

## 6. OVERALL GRADE

**B.** GF2 successfully incorporates the major research-backed upgrades: presets, upright typography, thin-space units, a deterministic dimension tree, visual refinement, and F/G handoffs. The R-1 regression is fixed, and the section order is serviceable. It is not an A because several high-impact reference examples still contradict the new policy or may generate uncompilable code, and the D4-D10 decision tree is not self-contained enough to drive reliable output. The next pass should focus less on adding content and more on validating every canonical snippet as standalone-compilable LaTeX.
```