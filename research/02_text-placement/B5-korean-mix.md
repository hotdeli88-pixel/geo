# B5 · 한글·수식 혼용 라벨 배치

## 1. 전문가 규칙: 도형 내부 vs 문제 본문

한국 교과서·시험지의 **도형 내부** 라벨은 원칙적으로 **수식 기호만** 사용 ("점 A" X, "$\mathrm{A}$" O). 한글 명칭("점 A", "선분 AB", "∠B")은 **도형 외부 캡션/문제 본문**에서만 등장.

### 핵심 관례
| 영역 | 표기 방식 | 예 |
|------|---------|-----|
| 도형 내부 정점 | 로만체 기호만 | `$\mathrm{A}$` |
| 도형 내부 각 | 숫자+`^\circ` 또는 변수 | `$40^\circ$`, `$x$` |
| 도형 내부 변 길이 | 숫자+단위 | `$4\,\mathrm{cm}$` |
| 문제 본문 | 한글+기호 병기 | "변 AB 위의 점 D" |
| 도형 외부 캡션 | 필요 시 한글 | "그림 1. 이등변삼각형" |

## 2. 한글 배치 시 kerning·spacing

한글과 수식이 **한 라벨 내** 공존할 때(드문 경우, 예: "점 $\mathrm{A}$"를 도형 위에 찍는 경우):

| 상황 | 권장 | 금지 |
|------|-----|------|
| 한글+수식 경계 | `\,` (thin space, 3/18 em) | 공백 없음 |
| 수식+단위 | `\,\mathrm{cm}` | `cm` (이탤릭 cm 금지) |
| 한글 조사 | 한글 바로 앞에 `\,` | `점A` (붙여쓰기 금지) |
| 한글 폰트 | `kotex` + 기본 바탕체 | 도형 내부 한글 자체를 지양 |

### tkz-euclide 한글 사용
```latex
\usepackage{kotex}   % 필수
% 도형 내부에 한글이 꼭 필요한 경우(캡션 등)
\tkzLabelPoint[above](A){점\,$\mathrm{A}$}
```

## 3. 국내 기호 생략 관례

시험·교과서에서 자주 **생략**되는 표현:
| 정식 | 생략형(관례) | 적용 |
|-----|-----------|------|
| `선분 AB` | `$\overline{\mathrm{AB}}$` 또는 `$\mathrm{AB}$` | 도형 내부는 생략 |
| `∠BAC` | `$\angle\mathrm{BAC}$` | 본문에서만 |
| `호 AB` | `$\overset{\frown}{\mathrm{AB}}$` | 본문 전용 |
| `삼각형 ABC` | `$\triangle\mathrm{ABC}$` | 본문 전용 |
| 길이 단위 | 문제에서 "단위 cm" 명시 시 생략 | 1.md/3.md가 예 |

### 기호 체계(ISO vs 국내)
- **ISO 80000-2**: 점 이름 upright(`$\mathrm{A}$`) — 국내 교과서 대세
- **구식/일부 문제집**: italic `$A$` — 수능·EBS에서 **로만체가 표준**
- skill.md 체크리스트 #9: "대문자 `$\mathrm{A}$`, 소문자 `$a$`" — 이 규칙 준수

## 4. 워크드 예시

### 예시 1 — 도형 내부 순수 기호 (1.md, 3.md)
```latex
% CORRECT: 도형 내부는 기호만, 한글은 문제 본문에
\tkzLabelPoint[above](A){$\mathrm{A}$}
\tkzLabelPoint[below left](B){$\mathrm{B}$}
\tkzLabelPoint[below right](C){$\mathrm{C}$}
% 각 라벨: 숫자+° 또는 미지수
\tkzLabelAngle[pos=1.2](B,A,C){$40^\circ$}
\tkzLabelAngle[pos=1.3](D,E,C){$x$}

% WRONG: 도형 내부에 한글 섞기 (국내 관례 위반)
\tkzLabelPoint[above](A){점 A}         % ✗ 한글 + italic A
\tkzLabelAngle[pos=1.2](B,A,C){각 40도}  % ✗ 한글 "각", "도" 사용
```

### 예시 2 — 길이 단위 (2.md)
```latex
% CORRECT: 단위 명시 문제는 \,\mathrm{cm} 병기
\draw[dashed] (B) to[bend right=25]
  node[midway, fill=white] {$4\,\mathrm{cm}$} (P);
\tkzLabelSegment[above](A,D){$15\,\mathrm{cm}$}

% WRONG: 단위 italic 또는 공백 없음
\tkzLabelSegment[above](A,D){$15cm$}      % ✗ "cm" italic
\tkzLabelSegment[above](A,D){$15\mathrm{cm}$}  % ✗ thin space 없음
```

### 예시 3 — 외부 캡션 + 한글 병기 (필요 시)
```latex
% CORRECT: kotex 로드 후 그림 아래 캡션만 한글
\usepackage{kotex}
% ...
\node[below=10pt] at (current bounding box.south)
  {[그림 1]\,이등변삼각형 $\mathrm{ABC}$};

% WRONG: 한글과 italic 기호 혼용 (국내 로만체 관례 위반)
\node at (...) {[그림 1] 삼각형 $ABC$};    % ✗ italic ABC
```

## 실무 체크리스트 (skill.md 통합)
1. 도형 내부는 **기호만** — 한글 완전 배제
2. 대문자 점: `$\mathrm{A}$` — italic 금지
3. 숫자+단위 사이 `\,` 필수
4. 문제 본문 인용 시 `$\overline{\mathrm{AB}}$`, `$\angle\mathrm{B}$` 등 정식 표기
5. 각도 기호 `^\circ`, `\degree` 금지 (skill.md 재확인)
6. `kotex`는 캡션·외부 텍스트 있을 때만 로드 (내부 기호 전용이면 불필요)
