# G1 · 투영 방식 (Projection Systems)

## 세 가지 표준

### 1. Isometric (등각 투영) — 표준 교과서
- 모든 축이 120° 간격, 길이 비율 1:1:1
- tikz-3dplot 설정: `\tdplotsetmaincoords{60}{120}` (근사치)
- **특징**: 보기 대칭, 원근 없음, 치수 측정 가능
- 수능·교과서 3D 도형의 **주류 선택**

```latex
\usepackage{tikz-3dplot}
\tdplotsetmaincoords{70}{110}   % Isometric 근사 (θ_main=70°, φ_main=110°)

\begin{tikzpicture}[tdplot_main_coords, scale=2]
  \draw[->] (0,0,0) -- (1.5,0,0) node[anchor=north east]{$x$};
  \draw[->] (0,0,0) -- (0,1.5,0) node[anchor=north west]{$y$};
  \draw[->] (0,0,0) -- (0,0,1.5) node[anchor=south]{$z$};
\end{tikzpicture}
```

### 2. Cabinet (캐비닛 투영)
- 정면은 1:1, 후면축(깊이)은 45° + 길이 축소 1/2
- **특징**: 정면 면이 왜곡 없이 보임
- 원기둥·직육면체 단면 문제에 유리
- tikz-3dplot으론 직접 지원 X → 수동 변환 행렬

```latex
% Cabinet projection via transform
\begin{tikzpicture}[
  x={(1cm,0cm)}, y={(0cm,1cm)},
  z={(-0.353cm,-0.353cm)}   % 45도 방향, 1/2 축소 (≈√2/4)
]
  \draw (0,0,0) -- (2,0,0) -- (2,2,0) -- (0,2,0) -- cycle;
  \draw (0,0,0) -- (0,0,2);
\end{tikzpicture}
```

### 3. Oblique (사축 투영)
- 정면 1:1, 후면축 30° 또는 45°, 축소 비율 자유
- 캐비닛의 일반화
- 초등·중등 교재에서 흔함

## 한국 수능 관례 (추정)

**가설 (공개 기출 육안 판단)**:
- 대부분 **Isometric 근사** (등각 투영)
- 정면 강조가 필요하면 **Cabinet** (1/2 축소)
- θ_main=70°, φ_main=110° ~ 120° 범위가 자주 보임
- 원뿔·원기둥은 밑면 원을 **타원**으로 표현 (단축:장축 ≈ 1:3)

> **명시**: 저자가 기출 PDF 수치 측정을 하지 않음. tikz-3dplot 기본 `\tdplotsetmaincoords{70}{110}`로 맞추면 교과서 인상과 유사하다는 관찰적 진술.

## 축 그리기 관례
- 보이는 축: 실선 `->`, `-stealth` 화살표
- 숨은 축(음의 방향): dashed 또는 생략
- 라벨 위치: 축 끝 바깥 (`anchor=south` 등)

## tikz-3dplot 빠른 참조

```latex
\usepackage{tikz-3dplot}

% 시점 설정
\tdplotsetmaincoords{θ}{φ}
% θ=65~75 (위에서 본 각도), φ=100~135 (좌우 회전)

\begin{tikzpicture}[tdplot_main_coords]
  % 3D 좌표 (x,y,z)
  \draw (1,1,0) -- (1,1,2);
\end{tikzpicture}

% 회전 좌표계 (곡면 그릴 때)
\tdplotsetrotatedcoords{α}{β}{γ}
\begin{tikzpicture}[tdplot_rotated_coords]
  % 회전된 좌표로 그리기
\end{tikzpicture}
```

## 결정 트리

```
3D 도형이 필요한가?
├── 단순 직육면체/정다면체
│   └── Isometric (tikz-3dplot 기본) → ★
├── 정면 면 관찰 중요 (전개도, 단면)
│   └── Cabinet (수동 transform)
└── 회전체·곡면·벡터공간
    └── Isometric + tdplot_rotated_coords
```

## 공통 시점 템플릿

| 용도 | `\tdplotsetmaincoords{θ}{φ}` |
|------|------------------------------|
| 정면 위쪽에서 (표준) | `{70}{110}` |
| 정면 강조 | `{80}{100}` |
| 위에서 내려다보기 | `{30}{120}` |
| 측면 강조 | `{70}{140}` |
