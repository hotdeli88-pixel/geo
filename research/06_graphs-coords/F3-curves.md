# F3 · 함수 곡선 (Curves)

## 기본 플롯 옵션 (pgfplots)

```latex
\addplot[
  domain=-3:3,              % 정의역 (필수)
  samples=200,              % 샘플 수 (★ 중요)
  smooth,                   % 부드럽게 연결
  thick,                    % line width≈0.8pt
  blue,                     % 색상
] {x^2};
```

## `samples` 파라미터 가이드

| 함수 유형 | 권장 `samples` | 이유 |
|----------|---------------|------|
| 직선, 포물선 | 50–100 | 적은 표본으로 충분 |
| 삼각함수, 지수 | **200** ★ | 표준값 |
| 고주파 진동 | 400–500 | 피크 누락 방지 |
| 불연속 점 근처 | `samples=200, unbounded coords=jump` | 점프 처리 |

**기본값 25는 무조건 바꿀 것**. 수능 수준 함수는 최소 100, 표준 200.

## `smooth` vs `sharp plot`
- `smooth`: 베지어 보간 → 매끄러운 곡선 (**함수 기본**)
- `sharp plot`: 선분 연결 → 데이터 플롯·이산 함수
- 생략 시: `sharp plot` (기본)

## 선 굵기·색 (pgfplots 표준)

```latex
\addplot[thick, blue, smooth, samples=200, domain=-2:2] {sin(deg(x))};
```
- **주 곡선**: `thick` (0.8pt) 또는 `line width=1pt`
- **비교 곡선**: `thin` (0.4pt) 또는 `dashed`
- **색**: E2 전략 따름. 수능=검정, EBS=남색, 교과서=다색

## 정의역 vs 외삽 (extrapolation)

**패턴**: 주 정의역은 실선, 외곽은 dashed로 연장 (점근 거동 시각화).

```latex
% 주 구간 실선
\addplot[domain=0:3, samples=200, thick, blue] {x^2};
% 외삽 점선 (확장)
\addplot[domain=-1:0, samples=50, thick, blue, dashed] {x^2};
\addplot[domain=3:4, samples=50, thick, blue, dashed] {x^2};
```

또는 한 번에:
```latex
\addplot[domain=-1:4, samples=200, thick, blue,
  restrict x to domain=0:3] {x^2};  % 0~3 실선
```

## 특수점 강조 (극값·교점)

```latex
% 점 + 라벨
\addplot[only marks, mark=*, mark size=1.5pt] coordinates {(1,1)};
\node[above right] at (axis cs:1,1) {$\mathrm{P}$};

% 대체: 원 크기 조절
mark options={fill=black, scale=0.8}
```

**점 크기 관례**: `mark size=1.5pt` ~ `2pt`. 너무 크면 촌스러움.

## 여러 곡선 비교

```latex
\addplot[thick, blue,  domain=-2:2, samples=200] {x^2};
\addplot[thick, red,   domain=-2:2, samples=200, dashed] {2*x};
\addplot[thick, black, domain=-2:2, samples=200, dotted] {1};
\legend{$y=x^2$, $y=2x$, $y=1$}
```

## 함수식 라벨

**방법 1: `legend`** — 그래프 박스 내부.
**방법 2: 직접 node** — 곡선 옆 배치 (한국 교과서 선호):

```latex
\addplot[thick, blue, domain=-2:2, samples=200] {x^2}
  node[pos=0.9, above left] {$y=x^2$};
```

**위치 원칙**:
- 곡선이 **평평한 부분**에 라벨 (급경사에 놓지 않음)
- `pos=0.8~0.9` (곡선 말단)
- `above left`/`above right`로 바깥쪽

## 불연속 함수
```latex
% 정의역 양쪽 분할
\addplot[domain=-3:0, samples=100, thick] {-x};
\addplot[domain=0:3, samples=100, thick] {x^2};
% 불연속점 open circle
\addplot[only marks, mark=o, mark size=2pt] coordinates {(0,0)};
% 정의값 filled circle
\addplot[only marks, mark=*, mark size=2pt] coordinates {(0,1)};
```

## 체크리스트
- [ ] `samples≥100` (기본값 25 탈출)?
- [ ] `smooth` 옵션 (데이터 플롯 제외)?
- [ ] 정의역 외 점선 처리?
- [ ] 곡선 라벨은 평평한 부분에?
