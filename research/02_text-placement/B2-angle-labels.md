# B2 · 각(Angle) 라벨 배치 규칙

## 1. 전문가 알고리즘: 각 이등분선 + 거리 함수

각 라벨은 **꼭짓점 O의 각 이등분선 방향**에 `pos` 파라미터만큼 떨어진 위치에 배치. `\tkzLabelAngle[pos=k](A,O,B){...}`에서 `pos`는 **호 반지름의 배수**(k=1.0 → 호 바로 위).

### 좁은 각에서 라벨이 커지는 문제
각 θ가 작을수록 각 내부 공간이 좁아져 라벨이 선분을 침범. 해결책: **pos를 늘려** 외부로 빼거나 **leader line** 전환.

## 2. pos 값 범위 (한국 교과서 관례 추정)

| 각 크기 θ | `\tkzMarkAngle[size=...]` | `\tkzLabelAngle[pos=...]` | 배치 전략 |
|----------|--------------------------|---------------------------|----------|
| θ ≥ 90° | 0.8 ~ 1.0 | **1.1 ~ 1.3** | 내부 호 위 정중앙 |
| 60° ≤ θ < 90° | 0.7 ~ 0.9 | **1.2 ~ 1.4** | 내부 호 위 |
| 30° ≤ θ < 60° | 0.6 ~ 0.8 | **1.3 ~ 1.5** | 내부, 호 약간 바깥 |
| 15° ≤ θ < 30° | 0.5 ~ 0.7 | **1.5 ~ 1.8** | 호 바깥 또는 leader |
| θ < 15° | 외부 전용 | leader line 필수 | `\tkzDrawSegment[->]` |

### 꼭짓점 거리 함수
라벨 중심과 꼭짓점 O 사이 실제 거리 d:
```
d ≈ size × pos × scale   (cm 단위)
```
size=0.8, pos=1.2, scale=1 → d ≈ 0.96cm. **θ가 작으면 size를 줄이되 pos는 키운다** (반비례).

## 3. 앵커 매핑표

| 상황 | 코드 예 |
|------|---------|
| 내부 라벨(기본) | `\tkzLabelAngle[pos=1.2](A,O,B){$\alpha$}` |
| 외부 라벨 | `\tkzLabelAngle[pos=-0.5](A,O,B){$\alpha$}` (음수 pos) |
| 라벨 회전 금지 | 기본 (tkz는 회전 안 함) |
| 가독성 확보 | `\tkzLabelAngle[pos=1.2, fill=white, inner sep=1pt]` |
| leader line | `\draw[->, thin] (label_pos) -- ($(O)!1.2!bisector$);` |

## 4. 워크드 예시

### 예시 1 — 40° 꼭지각 (1.md)
```latex
% CORRECT: ∠BAC=40° (중간 크기) → pos=1.2, size=0.8
\tkzMarkAngle[size=0.8](B,A,C)
\tkzLabelAngle[pos=1.2](B,A,C){$40^\circ$}

% WRONG: pos=0.8 (호 안쪽) → 라벨이 호선과 겹침
\tkzLabelAngle[pos=0.8](B,A,C){$40^\circ$}   % ✗ 호 위에 텍스트 찍힘
```

### 예시 2 — 20° 좁은 각 (3.md)
```latex
% CORRECT: θ=20° → size 축소 + pos 증가
\tkzMarkAngle[size=0.6](B,A,C)
\tkzLabelAngle[pos=1.5](B,A,C){$20^\circ$}

% WRONG: 기본 pos=1.2 → 좁은 각 내부 공간 부족, AB/AC 선분과 라벨 겹침
\tkzMarkAngle[size=0.8](B,A,C)
\tkzLabelAngle[pos=1.0](B,A,C){$20^\circ$}    % ✗ 선분 위로 범람
```

### 예시 3 — 미지각 x (구하는 값, 1.md/3.md)
```latex
% CORRECT: x도 동일한 pos 관례 + 크기 일관
\tkzMarkAngle[size=0.7](D,E,C)
\tkzLabelAngle[pos=1.3](D,E,C){$x$}

% WRONG: x만 특별히 크게/채움으로 강조 → skill.md 체크리스트 #6 위반
\tkzFillAngle[fill=red!30](D,E,C)              % ✗ 구하는 값 강조 금지
\tkzLabelAngle[pos=1.2](D,E,C){$\bm{x}$}       % ✗ 볼드 강조 금지
```

## 실무 팁
- 다층 각(3.md의 20°→80°→50° 연쇄): 각 층별 size를 0.05~0.1씩 차등 → 호 중첩 시각적 분리.
- `mark=|` 동치각 표시는 `size`를 동일하게 유지 (동치성 시각 단서).
