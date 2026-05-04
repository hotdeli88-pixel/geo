# G3 · 프리셋 입체도형 (Preset Solids)

수능·교과서 빈출 7종 입체의 tikz-3dplot 스니펫.
공통 프리앰블:
```latex
\documentclass[border=15pt]{standalone}
\usepackage{tikz-3dplot}
\tdplotsetmaincoords{70}{110}
\begin{document}
\begin{tikzpicture}[tdplot_main_coords, scale=1.5]
```

## 1. 정사면체 (Regular Tetrahedron)

```latex
% 한 변의 길이 2
\coordinate (A) at (0,0,0);
\coordinate (B) at (2,0,0);
\coordinate (C) at (1,{sqrt(3)},0);
\coordinate (D) at (1,{sqrt(3)/3},{2*sqrt(6)/3});  % 꼭대기
\draw[thin, densely dashed] (A) -- (C);
\draw[thick] (A) -- (B) -- (C) -- cycle;  % 밑면 (C-A만 dashed 위에서 덮음)
\draw[thick] (A) -- (D) (B) -- (D) (C) -- (D);
```

> 주의: 시점에 따라 A-C 또는 A-B가 숨음. 위 코드는 A-C가 숨은 경우.

## 2. 정육면체 (Cube)

```latex
% 한 변의 길이 2
\coordinate (A) at (0,0,0); \coordinate (B) at (2,0,0);
\coordinate (C) at (2,2,0); \coordinate (D) at (0,2,0);
\coordinate (E) at (0,0,2); \coordinate (F) at (2,0,2);
\coordinate (G) at (2,2,2); \coordinate (H) at (0,2,2);
% 숨은 엣지
\draw[thin, densely dashed] (A)--(B) (A)--(D) (A)--(E);
% 보이는 엣지
\draw[thick] (B)--(C)--(D) (E)--(F)--(G)--(H)--cycle
             (B)--(F) (C)--(G) (D)--(H);
```

## 3. 정팔면체 (Regular Octahedron)

```latex
% 꼭짓점-중심 거리 1
\coordinate (T) at (0,0,1);    % 위
\coordinate (N) at (0,0,-1);   % 아래
\coordinate (A) at (1,0,0);  \coordinate (B) at (0,1,0);
\coordinate (C) at (-1,0,0); \coordinate (D) at (0,-1,0);
% 숨은 엣지 (뒷면 2개)
\draw[thin, densely dashed] (C)--(T) (C)--(N) (C)--(B) (C)--(D);
% 보이는 엣지
\draw[thick] (A)--(B)--(T)--cycle (A)--(D)--(T)
             (A)--(B)--(N)--cycle (A)--(D)--(N);
```

## 4. 원뿔 (Cone)

```latex
\def\r{1.5}     % 밑면 반지름
\def\h{3}       % 높이
\coordinate (O) at (0,0,0);
\coordinate (V) at (0,0,\h);
% 밑면 타원 (투영으로 자동 타원)
\draw[thick] (O) circle [x radius=\r, y radius={\r*sin(20)}];
% 보이는 모선
\draw[thick] ({-\r},0,0) -- (V);
\draw[thick] ({\r},0,0) -- (V);
% 축 (점선)
\draw[thin, densely dashed] (O) -- (V);
\draw[thin, densely dashed] (O) -- ({\r},0,0);  % 반지름
```

> 원뿔의 밑면 타원은 tikz-3dplot의 `\draw plot` 또는 `circle` + 좌표축 스케일로. 위는 간이 타원 근사.

## 5. 원기둥 (Cylinder)

```latex
\def\r{1}       % 반지름
\def\h{2.5}     % 높이
% 밑면/윗면 타원
\draw[thick] (0,0,0) circle [x radius=\r, y radius={\r*sin(20)}];
\draw[thick] (0,0,\h) circle [x radius=\r, y radius={\r*sin(20)}];
% 측면 윤곽선 (모선)
\draw[thick] ({-\r},0,0) -- ({-\r},0,\h);
\draw[thick] ({\r},0,0) -- ({\r},0,\h);
% 뒷면 밑면 절반 (dashed)
\draw[thin, densely dashed] (0,0,0) ++({-\r},0,0)
  arc [x radius=\r, y radius={\r*sin(20)}, start angle=180, end angle=360];
```

## 6. 구 (Sphere)

```latex
\def\R{1.5}
% 외곽 원 (시점에서 본 모습)
\draw[thick] (0,0,0) circle [radius=\R];
% 적도선 (투영된 타원)
\draw[thick] (0,0,0) circle [x radius=\R, y radius={\R*sin(20)}];
% 자오선 (뒷쪽 반)
\draw[thin, densely dashed] (0,0,0) circle [x radius={\R*sin(20)}, y radius=\R];
% 중심점
\fill (0,0,0) circle [radius=1pt] node[below left] {$\mathrm{O}$};
```

## 7. 반구 (Hemisphere)

```latex
\def\R{1.5}
% 밑면 원 (적도 타원)
\draw[thick] (0,0,0) circle [x radius=\R, y radius={\R*sin(20)}];
% 상단 반구 윤곽 (반원)
\draw[thick] ({-\R},0,0) arc [start angle=180, end angle=0,
  radius=\R];   % 2D 상 반원 (시점 보정 필요)
% 내부 숨은 적도 반 (뒷쪽)
\draw[thin, densely dashed] ({-\R},0,0)
  arc [x radius=\R, y radius={\R*sin(20)}, start angle=180, end angle=360];
```

> 반구는 정확한 3D 표현이 까다로움. 수능 문항 수준에서는 위의 근사로 충분.

## 공통 팁
- **밑면 타원의 단축**: `y radius={r*sin(20)}` 여기서 20°는 시점각에 따라 조정
- **축 표시**: 점선으로 중심축 표시 (O-V, O-상단)
- **표면 음영**: `fill=gray!15, opacity=0.5` 추가로 입체감 강화
- **꼭짓점 라벨**: 바깥 방향으로, `above`/`below` 명시

## 스케일 가이드
- 수능 문항 인쇄 크기 감안: `scale=1.2 ~ 1.8`
- border=15pt로 여백 확보
