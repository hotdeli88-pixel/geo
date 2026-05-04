# B3 · 변 길이(Length) 라벨 배치 규칙

## 1. 전문가 알고리즘: 외측 수직 오프셋

변 AB 길이 라벨은 **변 중점에서 도형 외부로 수직 방향 오프셋**한 위치. 국내 교과서는 기본적으로 **수평 유지(회전 없음)**를 선호 — 가독성 > 시각적 정렬.

```
label_pos = midpoint(A,B) + offset × outward_normal(AB)
```

### 표준 오프셋 값 (교과서 측정 기반 추정)
| 용도 | 오프셋 | tkz-euclide 옵션 |
|------|-------|-----------------|
| 변 외측 (기본) | **6~8pt** (≈0.2~0.3cm) | `\tkzLabelSegment[above]` (자동 오프셋) |
| 변 내측 (대각선) | 0 (선분 위) + `fill=white` | `\tkzLabelSegment[fill=white,inner sep=2pt]` |
| 긴 변 (>8cm) | 6pt | 동일 |
| 짧은 변 (<2cm) | 4pt + leader 고려 | 방법 3 (오프셋 보조선) |
| 기울어진 변 | **회전 금지** (수평 유지) | `sloped` **사용하지 않음** |

### 회전 vs 수평 (국내 관례 확인)
- **수능/EBS/교과서**: 변 길이 숫자는 **수평 유지**가 표준. 기울어진 변이라도 `4`, `3\,\mathrm{cm}`를 눕히지 않음.
- **예외**: 변수 기호(`a`, `b`)는 `sloped` 가능 (변 방향 시각 연결). 숫자+단위는 절대 회전 금지.

## 2. 앵커/pos 매핑표

| 변 방향 | 외측 위치 | 옵션 |
|--------|----------|------|
| 수평 하변 (B→C) | 아래 | `\tkzLabelSegment[below]` |
| 수평 상변 (A→D) | 위 | `\tkzLabelSegment[above]` |
| 수직 좌변 (A→B) | 왼쪽 | `\tkzLabelSegment[left]` |
| 수직 우변 (D→C) | 오른쪽 | `\tkzLabelSegment[right]` |
| 사선 좌상→우하 | 우상 외측 | `[above right]` 또는 `swap` 반전 |
| 내부 대각선 | 위 + `fill=white` | `[above,fill=white,inner sep=2pt]` |

`swap` 옵션: `\tkzLabelSegment[swap]`은 **반대쪽으로** 이동(변 벡터의 왼쪽/오른쪽 뒤집기).

## 3. 워크드 예시

### 예시 1 — 평행사변형 변 (2.md: BP=4cm)
```latex
% CORRECT: BP는 내부 대각선 성분 → 방법 2(점선 호) 권장
\draw[dashed] (B) to[bend right=25]
  node[midway, fill=white, inner sep=2pt] {$4\,\mathrm{cm}$} (P);

% WRONG: 내부 선분을 그냥 아래에 라벨 → 다른 선분과 겹칠 위험
\tkzLabelSegment[below](B,P){$4\,\mathrm{cm}$}   % ✗ BD 대각선 위로 겹침
```

### 예시 2 — 사다리꼴 평행 변 (2.md: AD=15, BC=21)
```latex
% CORRECT: 외부 변 → above/below 수평 유지
\tkzLabelSegment[above](A,D){$15\,\mathrm{cm}$}
\tkzLabelSegment[below](B,C){$21\,\mathrm{cm}$}

% WRONG: sloped로 숫자+단위 회전 → 국내 관례 위반
\tkzLabelSegment[above,sloped](A,D){$15\,\mathrm{cm}$}   % ✗ 숫자 기울어짐
```

### 예시 3 — 기울어진 변(이등변 삼각형 AB)
```latex
% CORRECT: 변 기호 c 사용 시 sloped 허용
\tkzLabelSegment[left,sloped](A,B){$c$}

% CORRECT (대안): 숫자는 수평 유지 + 외측 벡터
\tkzLabelSegment[above left](A,B){$5$}

% WRONG: 숫자를 sloped
\tkzLabelSegment[above,sloped](A,B){$5$}    % ✗ "5"가 기울어짐
```

## 4. 방법 1/2/3 선택 결정 (skill.md 방법 참조)

| 상황 | 방법 | 근거 |
|------|------|------|
| 외곽 변 + 짧은 숫자 | **방법 1** (`\tkzLabelSegment`) | 가장 간결 |
| 외곽 변 + 강조(교과서풍) | **방법 2** (점선 호, skill.md 권장) | 한국 교과서 시각 스타일 |
| 도형 내부 대각선/중선 | 방법 1 + `fill=white` | 겹침 제거 |
| 여러 평행 치수(스택) | 방법 3 (오프셋 보조선) | 기술도면 스타일 |

## 단위 표기 관례
- **cm 단위 포함**: `$4\,\mathrm{cm}$` (`\,`로 thin space)
- **단위 생략**: 문제에서 "단위 cm"를 명시 시 숫자만 `$4$`
- 1.md/3.md는 단위 없는 비율 문제 → 숫자만
- 2.md는 "BP=4cm" 명시 → `\,\mathrm{cm}` 첨부
