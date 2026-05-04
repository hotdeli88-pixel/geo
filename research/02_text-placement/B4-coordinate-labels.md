# B4 · 좌표평면·함수 라벨 배치 규칙

> **주의**: tkz-euclide 범위 밖. pgfplots 또는 TikZ `\draw plot` 사용 시 적용.

## 1. 전문가 알고리즘: 곡선 기울기 대비 배치

함수식 라벨 `y=f(x)`은 **곡선의 접선 방향 법선**(곡선 위쪽 또는 아래쪽)으로 오프셋. 평평한 부분 > 가파른 부분.

```
label_pos(x0) = (x0, f(x0)) + offset × normal(f'(x0))
offset 부호: 함수가 증가 구간이면 위쪽(+), 감소면 아래쪽 고려
```

### 표준 파라미터
| 항목 | 표준값 | 비고 |
|------|-------|------|
| 라벨-곡선 거리 | **8~12pt** | 가독성 + 비침범 |
| 선호 x 위치 | 정의역의 0.7~0.85 지점 | 우측 끝 약간 안쪽 |
| 회피 기울기 | |f'(x)| > 2 구간 | 가파른 곳에 라벨 금지 |
| 교점 라벨 거리 | 10pt (꼭짓점과 동일) | B1 규칙 차용 |
| 좌표 `(a, b)` 라벨 | 교점에서 12pt | 수평 유지 |

## 2. 앵커 매핑표

| 곡선 상황 | 라벨 위치 | TikZ 옵션 |
|----------|---------|-----------|
| 증가 곡선 (f'>0) 평평한 구간 | 곡선 위쪽 | `node[above right]` |
| 감소 곡선 (f'<0) 평평한 구간 | 곡선 위쪽 | `node[above left]` |
| 포물선 꼭짓점 근처 | 바깥쪽 (위 또는 아래) | `above=12pt` 또는 `below=12pt` |
| 점근선 근처 | 점근선 반대쪽 | 반대 sign 오프셋 |
| 교점 A,B | 곡선 반대 방향 | B1 8방위 규칙 적용 |
| 축 레이블 x, y | 축 끝 오른쪽/위 | `node[right]`, `node[above]` |
| 원점 O | 좌하 | `node[below left]` |

## 3. 워크드 예시

### 예시 1 — 이차함수 그래프
```latex
% CORRECT: 곡선 우측 평평한 부분, 위쪽 오프셋
\draw[thick, smooth, samples=200, domain=-3:3]
  plot (\x, {\x*\x - 2})
  node[above right=2pt] at (2.3, 3.3) {$y=x^2-2$};

% WRONG: 꼭짓점(가장 가파르게 변하는 곳) 위에 라벨
\draw[thick, smooth] plot (\x, {\x*\x - 2});
\node at (0, -1.7) {$y=x^2-2$};    % ✗ 곡선 내부, 꼭짓점 근처로 겹침
```

### 예시 2 — 두 곡선 교점 A, B
```latex
% CORRECT: 교점 위치에서 곡선 반대쪽, 동일 pt 오프셋
\node[above right=4pt] at (A) {$\mathrm{A}$};
\node[below left=4pt]  at (B) {$\mathrm{B}$};
% 함수식은 교점에서 멀리
\node[above right=2pt] at (2.5, 5.5) {$y=f(x)$};
\node[below right=2pt] at (2.5, 1.2) {$y=g(x)$};

% WRONG: 교점과 함수식 라벨이 같은 영역
\node[above] at (A) {$\mathrm{A}$};
\node[above] at (A) {$y=f(x)$};    % ✗ A와 f(x) 라벨 충돌
```

### 예시 3 — 축·원점 표준
```latex
% CORRECT: 국내 교과서 관례 (O 좌하, 축 끝 오른쪽/위)
\draw[->] (-0.5,0) -- (5,0) node[right] {$x$};
\draw[->] (0,-0.5) -- (0,4) node[above] {$y$};
\node[below left] at (0,0) {$\mathrm{O}$};

% WRONG: 축 레이블을 축 중간에 배치
\draw[->] (-0.5,0) -- (5,0);
\node[above] at (2.5,0) {$x$};    % ✗ 수능 관례 위반 (끝이 아님)
```

## 4. 교점 라벨 간 거리

두 교점이 가까울 때(<1cm 떨어짐):
- 동일 방위 금지 (A above, B above → 겹침)
- **반대 방위** 할당: A `above right`, B `below left`
- 극단적으로 겹치면 leader line으로 외부 전치

## 한국 교과서 특수 관례
- 원점은 `$\mathrm{O}$` (로만체), 좌표 변수 `x, y`는 italic
- 함수명 `f`, `g`는 italic, `\sin`, `\log`는 upright (자동)
- 곡선에 화살표(끝점 방향)는 **입시 관례상 생략**이 일반적 — 정의역이 명확한 경우
- `y=f(x)` 표기는 문제집(쎈·블랙라벨)에서는 우측 끝, 교과서에서는 곡선 중간에도 배치 가능
