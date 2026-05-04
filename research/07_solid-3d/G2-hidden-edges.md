# G2 · 숨은 모서리 (Hidden Edges)

## 원칙
3D 도형에서 보이지 않는 모서리는 **dashed**로 그려야 공간 관계가 명확해진다.

## 스타일 규약

### 보이는 모서리 (front/visible)
- 굵기: **0.8pt** (`thick` 또는 `line width=0.8pt`)
- 패턴: `solid`
- 색: 검정

### 숨은 모서리 (back/hidden)
- 굵기: **0.3–0.4pt** (`thin` 또는 `line width=0.3pt`)
- 패턴: `dashed` 또는 `densely dashed`
- 색: 검정 또는 `gray!70`

**핵심 원칙**: 숨은 모서리는 **눈에 띄지 않되 존재가 확인 가능**한 수준이어야 함.

```latex
% 앞면 엣지
\draw[thick] (A) -- (B) -- (C);

% 뒷면 엣지
\draw[thin, dashed] (A) -- (D) -- (C);
% 또는 더 옅게
\draw[line width=0.3pt, densely dashed, gray!70] (A) -- (D);
```

## dashed 패턴 파라미터

기본 `dashed`는 TikZ 기본 패턴 (약 3pt on, 3pt off). 세밀 조정:

```latex
% 짧은 dash (교과서 스타일)
\draw[dash pattern=on 2pt off 2pt, thin] (A) -- (D);

% 조밀한 dash (dense)
\draw[densely dashed, thin] (A) -- (D);

% 긴 dash (loose, 디자인)
\draw[loosely dashed, thin] (A) -- (D);
```

**권장 기본값**: `densely dashed, thin` — 한국 교과서 관례에 가깝다.

## 직육면체 예시 (정답 템플릿)

```latex
\usepackage{tikz-3dplot}
\tdplotsetmaincoords{70}{110}

\begin{tikzpicture}[tdplot_main_coords, scale=2]
  % 꼭짓점 정의
  \coordinate (A) at (0,0,0);
  \coordinate (B) at (2,0,0);
  \coordinate (C) at (2,1,0);
  \coordinate (D) at (0,1,0);
  \coordinate (E) at (0,0,1.5);
  \coordinate (F) at (2,0,1.5);
  \coordinate (G) at (2,1,1.5);
  \coordinate (H) at (0,1,1.5);

  % 숨은 엣지 먼저 그리기 (아래 레이어)
  \draw[thin, densely dashed]
    (A) -- (B)
    (A) -- (D)
    (A) -- (E);

  % 보이는 엣지 (위 레이어)
  \draw[thick]
    (B) -- (C) -- (D)
    (E) -- (F) -- (G) -- (H) -- cycle
    (B) -- (F)
    (C) -- (G)
    (D) -- (H);
\end{tikzpicture}
```

> **순서 중요**: 숨은 엣지를 **먼저** 그리고 보이는 엣지를 나중에. 그래야 교차점에서 보이는 선이 위로 온다.

## 보이는 vs 숨은 판별

### 방법 1: 수동 분류 (간단한 도형)
각 꼭짓점의 좌표에서 투영된 순서로 앞/뒤 결정. 직육면체·각뿔은 대략 수동 가능.

### 방법 2: 시점 규칙
`\tdplotsetmaincoords{70}{110}` 기준:
- **보이는 면**: 앞면, 오른면, 윗면
- **숨은 면**: 뒷면, 왼면, 아랫면
- 보이지 않는 꼭짓점을 포함한 엣지 = 숨은 엣지

### 방법 3: 3d 렌더링 자동화 (고급)
`3d-foundation` 패키지 또는 `asymptote`로 자동 hidden-surface removal.
tikz-3dplot 단독으로는 수동 필요.

## 면 채움과 엣지 레이어

반투명 채움이 있으면 숨은 엣지는 그대로 보임. 불투명 채움은 숨은 엣지를 가리므로 dashed 불필요:

```latex
% 불투명 면
\draw[fill=gray!30] (E) -- (F) -- (G) -- (H) -- cycle;
% → 뒷면 엣지는 안 그려도 됨

% 반투명 면
\draw[fill=blue!20, opacity=0.3] (E) -- (F) -- (G) -- (H) -- cycle;
% → 뒷면 엣지 dashed로 보여줘야 함
```

## 체크리스트
- [ ] 숨은 엣지 `dashed` + `thin`?
- [ ] 숨은 엣지를 보이는 엣지 **이전에** 그렸나?
- [ ] `line width` 차이 0.5pt 이상 (명확한 계층)?
- [ ] 반투명 채움 시 숨은 엣지 표시?
