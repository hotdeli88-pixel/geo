# B1 · 정점(Vertex) 라벨 배치 규칙

## 1. 전문가 알고리즘: 외각 이등분선 방향 원칙

정점 P의 라벨은 **P에서 뻗어 나오는 변들의 외각 이등분선 방향**(= 두 인접 변 방향 벡터의 합의 반대 방향을 정규화)에 배치합니다. 다각형 일반화에서도 동일.

```
label_dir(P) = -normalize( Σ normalize(P → neighbor_i) )
```

### 파라미터 (한국 교과서 측정 기반 추정치)
| 파라미터 | 표준값 | 비고 |
|---------|-------|------|
| 라벨-정점 거리 | **4pt** (≈0.14cm) | `\tkzLabelPoint[above=4pt]` |
| 8방위 양자화 임계 | ±22.5° | 45° 구간당 1개 방위 |
| 겹침 시 최소 간격 | 6pt | 이웃 정점과의 거리 |
| 폰트 | `\normalsize` (10pt 기준) | 점이 밀집 시 `\small` |

## 2. 8방위 → tkz-euclide 앵커 매핑

외각 이등분선 방향 각도 θ (수학 관례, 반시계, 동쪽=0°) → 앵커:

| θ 범위 | 방위 | tkz 옵션 |
|--------|------|---------|
| −22.5° ~ 22.5° | E | `right` |
| 22.5° ~ 67.5° | NE | `above right` |
| 67.5° ~ 112.5° | N | `above` |
| 112.5° ~ 157.5° | NW | `above left` |
| 157.5° ~ −157.5° | W | `left` |
| −157.5° ~ −112.5° | SW | `below left` |
| −112.5° ~ −67.5° | S | `below` |
| −67.5° ~ −22.5° | SE | `below right` |

## 3. 겹침 우선순위 (Priority Resolution)

충돌 시 밀어내는 순서 — **점 라벨 > 변 라벨 > 각 라벨**이 아니라, **점 라벨 고정**을 우선하고 변/각을 양보:

1. **정점 라벨 고정** (위치 이동 금지)
2. 변 길이 라벨: `pos` 조정 또는 `fill=white` 추가
3. 각 라벨: `pos` 축소(0.8 → 0.6) 또는 외부 leader 전환

## 4. 워크드 예시 (CORRECT vs WRONG)

### 예시 1 — 이등변삼각형 (1.md 적용)
```latex
% CORRECT: A는 위쪽 꼭짓점 → above, B/C는 아래쪽 양끝 → below left/right
\tkzLabelPoint[above](A){$\mathrm{A}$}
\tkzLabelPoint[below left](B){$\mathrm{B}$}
\tkzLabelPoint[below right](C){$\mathrm{C}$}

% WRONG: B를 below로 주면 BC 변 길이 라벨과 겹침
\tkzLabelPoint[below](B){$\mathrm{B}$}   % ✗ BC 치수선 충돌
```

### 예시 2 — 변 위의 점 D, E (1.md, 3.md)
```latex
% CORRECT: D는 AB 변 왼쪽 바깥 → left, E는 AC 변 오른쪽 바깥 → right
\tkzLabelPoint[left](D){$\mathrm{D}$}
\tkzLabelPoint[right](E){$\mathrm{E}$}

% WRONG: above/below는 변과 정렬되어 변 위로 라벨이 떨어짐
\tkzLabelPoint[above](D){$\mathrm{D}$}   % ✗ AB 선분 위로 겹침
```

### 예시 3 — 평행사변형 ABCD (2.md)
```latex
% CORRECT: 4꼭짓점 외각 이등분선 = 각 모서리 대각선 방향
\tkzLabelPoint[above left](A){$\mathrm{A}$}
\tkzLabelPoint[below left](B){$\mathrm{B}$}
\tkzLabelPoint[below right](C){$\mathrm{C}$}
\tkzLabelPoint[above right](D){$\mathrm{D}$}

% WRONG: A에 above를 주면 D 라벨과 수평으로 겹칠 위험
\tkzLabelPoint[above](A){$\mathrm{A}$}   % ✗ 평행사변형 폭 좁으면 D와 충돌
```

## 다각형 일반화
n각형: 각 꼭짓점 P_i에 대해 P_{i-1}→P_i, P_{i+1}→P_i 두 벡터의 내각 이등분 반대 방향(=외각 이등분선 방향)을 계산 후 8방위 양자화.
