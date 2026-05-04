# D6 · Special Cases (특수 상황) 규격

> **정의**: 표준 변 길이 표기 외의 **특수한 치수 상황** — 호 길이, 반지름+호 중복, 닮음 색마킹, 방향성 길이 등.

---

## 1. 원호 길이 (Arc length) 표기

원이나 부채꼴 위의 **호 길이**를 표기할 때:

```latex
\tkzDefPoint(0,0){O}
\tkzDefPoint(3,0){A}
\tkzDefPoint(1.5,2.6){B}     % 60°
\tkzDrawArc(O,A)(B)
\tkzDrawSegments(O,A O,B)

% 호 위 라벨 (호 바깥쪽 방사상 배치)
\path (O) -- ($(A)!0.5!(B)$) coordinate (M);
\coordinate (Mout) at ($(O)!1.3!(M)$);
\node at (Mout) [font=\small] {$\ell$};
```

**변형 — 호 길이 치수선 (점선 곡선으로 호 바깥쪽)**:
```latex
% 기존 A,B (반지름 3cm 원 위)를 외측으로 1.2배 homothety → 외곽 점 A', B'
\tkzDefPointBy[homothety=center O ratio 1.2](A) \tkzGetPoint{A'}
\tkzDefPointBy[homothety=center O ratio 1.2](B) \tkzGetPoint{B'}
% A'에서 B'까지 중심 O의 점선 호 (반지름 3.6cm)
\tkzDrawArc[dashed, thin](O,A')(B')
\node at ($(O) + (30:3.9cm)$) [font=\small] {$\ell = r\theta$};
```

> **주의**: `\tkzDrawArc[dashed,thin](O, 3.5cm)(A,B)` 형태는 tkz-euclide에서 **컴파일 실패**. 유효 형식은 `(center, startPoint)(endPoint)` 또는 `[R](center,radius)(startAngle,endAngle)`. 외측 호를 그리려면 homothety로 **새 점**을 만들어 `(O,A')(B')` 방식이 가장 안전.

---

## 2. 부채꼴 반지름 + 호 이중 표기

부채꼴에서 **반지름**과 **호 길이**를 동시에 표기:

```latex
\tkzDrawSegment(O,A)       % 반지름
\tkzLabelSegment[midway, below](O,A){$r$}     % 반지름 라벨
\tkzDrawArc(O,A)(B)                           % 호
% 호 바깥에 호 길이 라벨
\node at ($(O) + (30:3.5cm)$) [font=\small] {$r\theta$};
% 중심각 표기
\tkzMarkAngle[size=0.7](A,O,B)
\tkzLabelAngle[pos=1.0](A,O,B){$\theta$}
```

**결정 규칙**:
- 반지름 라벨: 선분 중앙 외측
- 호 라벨: 호 바깥 방사상 1.2~1.3배 반지름 위치
- 각 라벨: 꼭짓점(O)에서 1.0~1.2배 size

---

## 3. 닮음 삼각형 — 색상 + 마크 조합

두 삼각형이 닮음일 때 **대응 변을 색상+마크로 이중 식별**:

```latex
% 삼각형 1: ABC
\tkzDrawPolygon[thick](A,B,C)
\tkzMarkSegment[mark=|, color=red](A,B)
\tkzMarkSegment[mark=||, color=blue](B,C)
\tkzMarkSegment[mark=|||, color=green!60!black](C,A)

% 삼각형 2: DEF (닮음)
\tkzDrawPolygon[thick](D,E,F)
\tkzMarkSegment[mark=|, color=red](D,E)
\tkzMarkSegment[mark=||, color=blue](E,F)
\tkzMarkSegment[mark=|||, color=green!60!black](F,D)

% 닮음 기호 (두 삼각형 사이)
\node at ($(C)!0.5!(D)$) {$\sim$};
```

**색상 팔레트 (3쌍 대응 표준)**:
| 쌍 | 색 | 마크 |
|----|----|----|
| 1 | `red!80!black` | `|` |
| 2 | `blue!80!black` | `||` |
| 3 | `green!50!black` | `|||` |

**4쌍 이상 닮음 (사각형 이상)**:
| 쌍 | 색 | 마크 |
|----|----|----|
| 4 | `orange!80!black` | `|||+` 또는 `x` |

---

## 4. 방향성 (Signed / Directional) 길이

**벡터적 길이**(음수 가능)를 표기할 때:

```latex
% 화살표로 방향 명시
\draw[thin, -{Latex[length=3pt]}] (A) -- (B);
\node at ($(A)!0.5!(B)$) [above, font=\small] {$\vec{AB} = 3$};

% 또는 변 옆에 기호 포함
\tkzLabelSegment[above](A,B){$\overrightarrow{AB} = 3$}
```

**음수 길이 (방향 반대)**:
```latex
% (A)를 기점으로 B 반대 방향을 양으로 잡은 경우
\draw[thin, -{Latex[length=3pt]}] (A) -- (B);
\tkzLabelSegment[above](A,B){$\vec{AB} = -3$}
```

---

## 5. 절댓값 표기

```latex
% 절댓값 라벨
\tkzLabelSegment[midway, fill=white, inner sep=2pt](A,B){$\lvert AB \rvert = 5$}

% 또는 단순
\tkzLabelSegment[midway, fill=white, inner sep=2pt](A,B){$|AB| = 5$}
```

**수학적 정확성**: `\lvert \cdots \rvert` 권장 (spacing이 더 자연스러움).

---

## 6. 매개변수 길이 (a+b, ka, √2 등)

```latex
% 식 형태의 라벨
\tkzLabelSegment[midway, fill=white, inner sep=2pt](A,B){$a + b$}
\tkzLabelSegment[midway, fill=white, inner sep=2pt](C,D){$k \cdot a$}
\tkzLabelSegment[midway, fill=white, inner sep=2pt](E,F){$\sqrt{a^2 + b^2}$}
```

**폰트 권장**:
- 짧은 식 (`a+b`): `\small`
- 긴 식 (`\sqrt{...}`): `\small` 또는 `\normalsize`
- 분수 포함: `\normalsize` 필요 (가독성)

---

## 7. 접선·교점 길이 (Tangent / Secant lengths)

원과 접선 관련 길이:
```latex
% 접선 길이
\tkzDrawCircle(O,A)
\tkzDrawSegment(P,A)    % 접선
\tkzLabelSegment[midway, above](P,A){$t$}

% 할선 두 교점 거리
\tkzDrawSegment(P,B)
\tkzInterLC(P,B)(O,A) \tkzGetPoints{X}{Y}
\tkzLabelSegment[midway, below, font=\small](X,Y){$d$}
```

---

## 8. 수직선 길이 (도형 높이)

삼각형·사다리꼴의 **높이** 표기:

```latex
% A에서 BC에 내린 수선의 발 H
\tkzDefPointBy[projection=onto B--C](A) \tkzGetPoint{H}
\tkzDrawSegment[dashed](A,H)
% 높이 라벨
\tkzLabelSegment[midway, right, font=\small](A,H){$h$}

% 또는 수직 기호 추가
\tkzMarkRightAngle[size=0.2](A,H,B)
```

---

## 9. 대각선 및 내부 선분

내부 선분은 **fill=white 인라인 라벨**이 표준 (extension/호 치수선은 내부에서 불가).

```latex
% 사각형 ABCD 대각선 AC
\tkzDrawSegment[dashed](A,C)
\tkzLabelSegment[midway, fill=white, inner sep=2pt, font=\small](A,C){$d$}

% 삼각형 내부 중선
\tkzDefMidPoint(B,C) \tkzGetPoint{M}
\tkzDrawSegment[dashed](A,M)
\tkzLabelSegment[midway, fill=white, inner sep=2pt, font=\small](A,M){$m_a$}
```

---

## 10. 원주율·기호 포함 라벨

```latex
% π 사용
\tkzLabelSegment[midway, fill=white, inner sep=2pt](A,B){$2\pi r$}

% 각도 + 도분초
\tkzLabelAngle[pos=1.0](A,B,C){$30^\circ 15'$}
```

---

## 11. 다중 치수 표기 (변 하나에 여러 정보)

하나의 변에 **길이 + 각 + 색** 여러 정보:

```latex
% AB의 길이 5, AB가 ℓ이라는 이름을 가질 때
\tkzDrawSegment[very thick, blue!70!black](A,B)
\tkzLabelSegment[midway, above, font=\small](A,B){$\ell = 5$}
\tkzMarkSegment[mark=|, color=blue!70!black, pos=0.3](A,B)
```

---

## 12. 안티패턴

```latex
% ❌ 호 길이 라벨을 원 내부에 배치 (직관 반대)
\node at ($(O) + (30:1cm)$) {$\ell$};

% ❌ 닮음에서 색깔은 같고 마크만 다름
\tkzMarkSegment[mark=|, color=red](A,B)
\tkzMarkSegment[mark=||, color=red](B,C)    % 같은 색 = 같은 쌍으로 오해

% ❌ 방향성과 절댓값 혼용 없이 사용
\tkzLabelSegment[above](A,B){$AB = -3$}    % 단순 $AB$는 항상 양수 — 오류
```
