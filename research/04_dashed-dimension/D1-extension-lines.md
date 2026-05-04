# D1 · Extension Lines (확장 보조선) 규격

> **정의**: 도형의 꼭짓점/끝점에서 치수선까지 수직으로 뻗어나가는 가느다란 선.
> 한국 교과서에서는 **점선 형태(`dashed`)** 가 표준. 기술 도면과 달리 endpoint gap은 거의 없다.

---

## 1. Endpoint gap (끝점 공백)

**정의**: 도형의 꼭짓점에서 extension line이 시작되는 지점까지의 공백 거리.

| gap 값 | 용도 | 한국 교과서 관례 |
|--------|------|-----------------|
| **0pt** (공백 없음) | 기본: 꼭짓점에서 바로 시작 | ★ 표준 (수능·EBS·교과서) |
| 0.5pt | 라벨·점 마커와 시각적 분리 필요 시 | 드묾 |
| 1pt | ISO/기술도면 표기 | 수학교육에선 미사용 |

**tkz-euclide 구현**:
```latex
% 공백 0pt (표준)
\draw[dashed, thin] (A) -- ($(A)!0.5cm!90:(B)$);

% 공백 0.5pt (점 마커 분리)
\draw[dashed, thin] ($(A)!0.5pt!90:(B)$) -- ($(A)!0.5cm!90:(B)$);
```

**결정 규칙**:
- `\tkzDrawPoints[size=0]`로 점 크기를 0으로 두는 한국 관례에서는 **gap=0이 최적**.
- `size=3pt` 이상 큰 점 마커를 쓰는 출판사(일부 문제집)에서는 gap≈1pt 권장.

---

## 2. Overshoot (치수선 넘어 연장)

**정의**: extension line이 치수선(dimension line)의 위치를 넘어 얼마나 더 연장되는지.

| overshoot 값 | 적용 |
|-------------|------|
| **0pt** (치수선 위치에서 정확히 종료) | ★ 수학 표준 (절대 다수) |
| +1pt | 기계 도면 관례 |
| +2pt | 건축 도면 관례 |

**tkz-euclide 구현 (0pt overshoot, 표준)**:
```latex
\coordinate (dA) at ($(A)!0.5cm!90:(B)$);
\coordinate (dB) at ($(B)!0.5cm!-90:(A)$);
\draw[dashed, thin] (A) -- (dA);   % 정확히 dA 지점에서 종료
\draw[dashed, thin] (B) -- (dB);
```

**tkz-euclide 구현 (+1pt overshoot, 드묾)**:
```latex
\coordinate (dA) at ($(A)!0.5cm!90:(B)$);
\coordinate (dAover) at ($(dA)!1pt!(A)-(0,-1pt)$);  % 1pt 연장 (근사)
\draw[dashed, thin] (A) -- (dAover);
```

> **권고**: 한국 문제집·교과서 관행에 맞춰 **overshoot=0**이 기본.

---

## 3. Thickness (선 굵기)

| 용도 | 굵기 | tkz-euclide 키 |
|------|------|----------------|
| 주 도형 변 | 0.8pt–1.0pt | 기본 `\tkzDrawPolygon` |
| **Extension line** | **0.3pt–0.5pt** | `thin` (≈0.4pt) |
| 치수선 본체 (arc) | 0.4pt | `thin` |
| 눈금/보조선 | 0.3pt | `very thin` |

**표준**: `thin` (0.4pt) 사용 — 주 도형과 명확한 굵기 계층 제공.

```latex
% ★ 표준
\draw[dashed, thin] (A) -- (dA);

% 더 가늘게 (고밀도 도형에서)
\draw[dashed, very thin] (A) -- (dA);

% ❌ 피해야 함: 주 도형과 같은 굵기
\draw[dashed] (A) -- (dA);   % 기본 0.4pt지만 문맥상 굵게 보임
```

---

## 4. Line pattern (선 패턴)

| 패턴 | TikZ 키 | 한국 교과서 사용 빈도 |
|------|---------|---------------------|
| `dashed` (3pt on, 3pt off) | `dashed` | ★★★ 표준 |
| `densely dashed` (3pt on, 1.5pt off) | `densely dashed` | ★ 숨은 변 표현 |
| `loosely dashed` (3pt on, 6pt off) | `loosely dashed` | 드묾 |
| `dotted` (1pt on, 2pt off) | `dotted` | ★ 섬세한 보조선 |
| custom: `on 2pt off 2pt` | `dash pattern={...}` | 특수 목적 |

**권장 커스텀 패턴 (치수선용 경량 패턴)**:
```latex
% 치수선 extension 전용 경량 패턴 (너무 촘촘하지 않게)
\draw[dash pattern={on 2pt off 2pt}, thin] (A) -- (dA);

% dotted는 공간이 좁을 때
\draw[dotted, thin] (A) -- (dA);
```

**결정 규칙**:
- 기본: `dashed` (TikZ 기본 패턴 그대로)
- extension line이 **주 도형의 dashed 보조선과 인접**할 때: `dotted` 또는 `densely dashed`로 구분
- 1cm 미만 짧은 extension: `dotted` 더 안정적

---

## 5. 시작 오프셋 관례 (Start offset from vertex along perpendicular)

**정의**: 꼭짓점에서 치수선까지의 **수직 거리** (도형 변에서 치수선이 얼마나 떨어져 있는지).

| 도형 크기 | 권장 오프셋 | tkz-euclide 표현 |
|----------|------------|------------------|
| 작은 도형 (≤ 3cm) | 0.3cm | `!0.3cm!90:(B)` |
| **중간 도형 (3–7cm)** | **0.4–0.5cm** | `!0.4cm!90:(B)` ★ |
| 큰 도형 (≥ 7cm) | 0.6–0.8cm | `!0.6cm!90:(B)` |

**여러 치수선을 쌓을 때 (평행 스택)**:
- 첫 번째 레이어: 0.5cm
- 두 번째 레이어: 0.9cm (+0.4cm 간격)
- 세 번째 레이어: 1.3cm (+0.4cm 간격)

```latex
% 1차 치수선 (가까운 변, 근접)
\coordinate (d1A) at ($(A)!0.5cm!90:(B)$);
% 2차 치수선 (멀리, 겹침 방지)
\coordinate (d2A) at ($(A)!0.9cm!90:(B)$);
```

---

## 6. 국내 관례 요약표

| 파라미터 | 국내 표준값 | 변형 허용 범위 |
|---------|-------------|---------------|
| Endpoint gap | **0pt** | 0–1pt |
| Overshoot | **0pt** | 0–2pt |
| Thickness | **thin (0.4pt)** | very thin–0.5pt |
| Pattern | **dashed** | dotted (좁을 때) |
| Start offset | **0.4–0.5cm** (중간도형) | 0.3cm (작음)–0.8cm (큼) |
| Stack spacing | **0.4cm** | 0.3–0.5cm |

## 7. 구현 스니펫 (완전)

```latex
% 표준 extension line 쌍 (선분 AB 아래쪽, 오프셋 0.4cm)
\coordinate (dA) at ($(A)!0.4cm!-90:(B)$);
\coordinate (dB) at ($(B)!0.4cm!90:(A)$);
\draw[dashed, thin] (A) -- (dA);
\draw[dashed, thin] (B) -- (dB);
% 이후 (dA)와 (dB)를 잇는 치수선 본체는 D2 참조
```
