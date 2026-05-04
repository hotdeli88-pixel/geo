# F4 · 영역 음영·점근선 (Regions & Asymptotes)

## 1. 적분 영역 음영

### 방법 A: `\addplot fill between` (표준)
```latex
\usepgfplotslibrary{fillbetween}

\begin{axis}[...]
  % 곡선에 이름 부여
  \addplot[domain=0:2, samples=200, thick, name path=f] {x^2};
  \addplot[domain=0:2, samples=2, draw=none, name path=xaxis] {0};
  % 두 경로 사이 채움
  \addplot[fill=blue!20, opacity=0.5]
    fill between[of=f and xaxis, soft clip={domain=0:1}];
\end{axis}
```

**핵심**:
- `name path=` 로 두 곡선에 이름
- `fill between[of=A and B]` 로 영역 지정
- `soft clip={domain=a:b}` 로 x 범위 제한 (★ 적분 구간)

### 방법 B: `\addplot fill=...` 닫힌 경로
단순 영역은 직접 경로로:
```latex
\addplot[fill=blue!20, draw=none, domain=0:1, samples=100] {x^2}
  \closedcycle;   % 축까지 닫기
```

> `\closedcycle`은 x축까지 수직으로 닫아 영역 생성.

### 색·투명도 (E3 연계)
- `fill=blue!20` (opacity 없이, 파스텔)
- `fill=gray, opacity=0.2` (흑백)
- `pattern=north east lines` (시험지)

## 2. 두 곡선 사이 영역

```latex
\addplot[domain=0:2, samples=200, name path=A, thick, blue] {x^2};
\addplot[domain=0:2, samples=200, name path=B, thick, red] {2*x};
\addplot[fill=purple!20, opacity=0.4]
  fill between[of=A and B, soft clip={domain=0:2}];
```

교점 자동 찾기:
```latex
\addplot[fill=purple!20]
  fill between[of=A and B];  % soft clip 없이 자동 교차
```

## 3. 점근선 (Asymptotes)

### 수평 점근선
```latex
% y = L 에 수평 점근
\addplot[domain=-5:5, samples=2, dashed, thick, gray]
  {2};                          % y=2 가로선
\node[right] at (axis cs:4.8,2) {$y=2$};
```

### 수직 점근선
```latex
% x = a 에 수직 점근
\draw[dashed, thick, gray]
  (axis cs:1,\pgfkeysvalueof{/pgfplots/ymin})
  -- (axis cs:1,\pgfkeysvalueof{/pgfplots/ymax});
```

### 사선 점근선
```latex
\addplot[domain=-5:5, samples=2, dashed, thick, gray] {x + 1};
```

### 점근선 스타일 규약
- **항상 `dashed`** (실선 금지)
- **굵기 동일** 주곡선과 같거나 약간 얇게 (`thick` 또는 기본)
- **색상 회색** `gray` 또는 곡선 색상의 연한 버전
- **라벨 `$y = L$`** 점근선 끝에 `right` 배치

## 4. 영역 경계 스타일

### 포함 경계 (`≤`)
**실선**으로 그리기:
```latex
\addplot[domain=0:3, thick, solid] {x^2};
```

### 비포함 경계 (`<`)
**dashed**로 그리기:
```latex
\addplot[domain=0:3, thick, dashed] {x^2};
```

### 닫힌/열린 끝점
```latex
% 포함 끝점 (●)
\addplot[only marks, mark=*, mark size=2pt] coordinates {(3,9)};
% 비포함 끝점 (○)
\addplot[only marks, mark=o, mark size=2pt, thick] coordinates {(3,9)};
```

## 5. 복합 예시 — 적분 + 점근선

```latex
\begin{axis}[
  axis lines=middle, xlabel={$x$}, ylabel={$y$},
  xmin=-1, xmax=5, ymin=-1, ymax=5,
  axis line style={-stealth}
]
  % 수평 점근선 y=1
  \addplot[domain=-0.5:4.5, samples=2, dashed, gray] {1}
    node[right, pos=0.95] {$y=1$};

  % 주 곡선
  \addplot[domain=0.1:4.5, samples=200, thick, blue, name path=f]
    {1 + 2/x};
  \addplot[domain=1:4, samples=2, draw=none, name path=g] {1};

  % 영역 음영
  \addplot[fill=blue!15]
    fill between[of=f and g, soft clip={domain=1:3}];
\end{axis}
```

## 체크리스트
- [ ] 점근선 `dashed`?
- [ ] 적분 영역 `fill between` 사용?
- [ ] 경계 포함/비포함에 따라 solid/dashed?
- [ ] 영역 opacity ≤ 0.3?
