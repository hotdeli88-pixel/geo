# F2 · 눈금·격자 (Ticks & Grid)

## 눈금 밀도 규칙

### 주눈금 (major ticks)
- **숫자 표기**: 정수·유리수 단위에 표기 (0, 1, 2, ...)
- **간격**: 1 단위 기본, 함수 특성상 π/2, π 등 쓸 경우 `xtick={0,pi/2,pi,3*pi/2}`
- **밀도**: 축 길이당 **4–8개**가 적정. 12개 이상은 과밀.

### 부눈금 (minor ticks)
- 한국 교과서 관례: **거의 사용하지 않음** (깔끔함 우선)
- pgfplots 옵션: `minor tick num=4` → 주눈금 사이 4등분
- 사용할 경우: 눈금 선만 짧게, 숫자 표기 없음

```latex
\begin{axis}[
  xtick={0,1,2,3,4},
  ytick={-1,0,1,2,3},
  minor tick num=1,                    % 주눈금 사이 1개 보조
  xmajorgrids=true, ymajorgrids=true,  % 주격자만 (부격자 생략)
  tick style={line width=0.4pt, black},
]
```

## 눈금 길이/방향
- 기본 `tick align=center` (축 양쪽으로 나옴)
- 한국 교과서는 `tick align=inside` 흔함 (내부만)
- 길이는 변경 거의 안 함 (기본 2.5pt)

## 격자 (Grid)

### 표준 스타일 (매우 중요)
```latex
grid style={very thin, gray!30, densely dotted}
```
- **굵기**: `very thin` (0.2pt) 또는 `line width=0.3pt`
- **색상**: `gray!30` (HEX ≈ #B3B3B3, 밝은 회색)
- **패턴**: `densely dotted` 또는 `dotted` (실선 금지)

### 격자 종류
| 종류 | 옵션 | 용도 |
|------|------|------|
| 주격자만 | `xmajorgrids=true, ymajorgrids=true` | **기본** — 수능·EBS |
| 전체 격자 | `grid=both` | 워크북·풀이 |
| 주+부격자 | `grid=both, minor tick num=1` | 정밀 플롯 |
| 없음 | `grid=none` | 수능 기출 |

### 흔한 실수
- **격자가 주선만큼 굵음**: 시각 압도 → `very thin`, `gray!30` 고정
- **주격자 + 부격자 모두 진함**: 시각 혼란 → 부격자 옵션에 `gray!15` 적용
- **실선 격자**: 옛날 스타일 → `densely dotted` 권장

## 완성 예시 (수능 표준)

```latex
\begin{tikzpicture}
\begin{axis}[
  axis lines=middle,
  xlabel={$x$}, ylabel={$y$},
  xlabel style={below right}, ylabel style={above left},
  xmin=-1, xmax=5, ymin=-1, ymax=5,
  xtick={0,1,2,3,4}, ytick={0,1,2,3,4},
  tick style={line width=0.4pt, black},
  tick label style={font=\footnotesize},
  xmajorgrids=true, ymajorgrids=true,
  grid style={very thin, gray!30, densely dotted},
  axis line style={-stealth, line width=0.8pt},
  width=8cm, height=8cm
]
  \addplot[domain=-0.5:4.5, samples=100, thick, blue] {0.5*x + 1};
\end{axis}
\end{tikzpicture}
```

## 단위 표기 (π 눈금)
```latex
xtick={0, pi/2, pi, 3*pi/2, 2*pi},
xticklabels={$0$, $\frac{\pi}{2}$, $\pi$, $\frac{3\pi}{2}$, $2\pi$},
```

## 체크리스트
- [ ] 격자 `gray!30, densely dotted, very thin`?
- [ ] 눈금 숫자 `font=\footnotesize` 이하?
- [ ] 부눈금은 필요 시에만?
- [ ] 주격자만 사용? (과밀 방지)
