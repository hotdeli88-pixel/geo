# E3 · 채움 패턴 (Fill Patterns)

## 원칙
영역 강조는 **opacity 음영 → 패턴 → 색 조합** 순으로 선택. 흑백 출력 대응이 우선.

## 1. 균일 opacity 음영 (기본)

| 용도 | opacity | 코드 |
|------|---------|------|
| 배경 강조 (매우 옅게) | 0.10 | `fill=gray, opacity=0.1` |
| 적분 영역 (표준) | 0.20 | `fill=blue!20` |
| 핵심 강조 | 0.30 | `fill=red!30` |
| 최대 허용 | 0.40 | 이상은 텍스트 가독성 위협 |

```latex
\draw[fill=blue!20, draw=none] (0,0) rectangle (3,2);
\path[fill=gray, opacity=0.15] (A) -- (B) -- (C) -- cycle;
```

## 2. 빗금/도트 패턴 (TikZ `patterns` 라이브러리)

```latex
\usetikzlibrary{patterns}
```

| 패턴 이름 | 용도 | 예시 |
|----------|------|------|
| `north east lines` | 오른쪽 위 빗금 (**표준**) | 적분 영역, 교집합 A |
| `north west lines` | 왼쪽 위 빗금 | 교집합 B |
| `crosshatch` | 격자 빗금 | A∩B 교집합 |
| `crosshatch dots` | 격자 + 도트 | 특수 영역 |
| `dots` | 도트만 | 가벼운 강조 |
| `horizontal lines` | 가로줄 | 2D 일부분 |
| `grid` | 정격자 | 셈 문제 |

```latex
\path[pattern=north east lines, pattern color=blue] (A) -- (B) -- (C) -- cycle;
\path[pattern=crosshatch dots, pattern color=gray!60] (A) rectangle (B);
```

## 3. 밀도 조절 (확장 패턴)
기본 패턴은 밀도 고정. 밀도 변경은 `patterns.meta` 라이브러리 필요:

```latex
\usetikzlibrary{patterns.meta}
\path[pattern={Lines[angle=45, distance=3pt, line width=0.3pt]},
      pattern color=black] (A) -- (B) -- (C) -- cycle;
```

## 4. 혼합 순서 규칙 (Layering)

**규약** (AND/OR/XOR 시각화):

```
A ∪ B : 두 영역 동일 색 fill, opacity=0.2
A ∩ B : crosshatch 또는 opacity 중첩 (0.2+0.2=0.4 시각적)
A - B : A에는 opacity, B 경계만 dashed
A ⊕ B (XOR): 각각 다른 패턴 (NE lines + NW lines)
```

**그리기 순서** (중요):
```
1. 넓은 영역 fill (배경)
2. 좁은 영역 fill (전경)
3. 경계선 draw
4. 라벨 node
```

위 순서 위반 시 경계선이 fill에 가려진다.

## 5. 한국 교과서 관례 (추정)

- **기본**: `opacity=0.2` 단색 음영 (파랑 또는 회색)
- **적분 구간**: 파란색 `fill=blue!20`, opacity 없이
- **교집합 표시**: `crosshatch` 또는 두 색 중첩
- **흑백 시험지**: `pattern=north east lines`로 대체
- **원/부채꼴 강조**: `fill=gray!20`이 가장 흔함

## 접근성 체크
- opacity 음영 단독은 흑백 출력 시 구분 가능 (밝기 차)
- 빨강/초록 대비는 패턴으로 보강 (색맹 대응)
- 3단계 이상 영역 구분은 패턴 혼용 권장

## 예시 스니펫
```latex
\begin{tikzpicture}
  % 영역 A (배경)
  \path[fill=blue!15] (0,0) rectangle (4,3);
  % 영역 B (교집합 강조)
  \path[pattern=north east lines, pattern color=red!60]
    (2,1) rectangle (4,3);
  % 경계
  \draw[thick] (0,0) rectangle (4,3);
  \draw[thick] (2,1) rectangle (4,3);
\end{tikzpicture}
```
