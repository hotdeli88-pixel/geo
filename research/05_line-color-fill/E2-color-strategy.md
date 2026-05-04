# E2 · 색상 전략 (Color Strategy)

## 세 가지 전략

### 전략 1: 흑백 (Monochrome) — 수능·평가원 표준
**원칙**: 검정 선 + 회색 음영만. 색상 의미 전달은 **패턴·굵기·dashed**로 대체.

```latex
% 프리앰블
\definecolor{shade}{gray}{0.85}    % 옅은 음영 (HEX #D9D9D9)
\definecolor{shadeMed}{gray}{0.70} % 중간 음영 (HEX #B3B3B3)
\definecolor{shadeDark}{gray}{0.40} % 강조 음영 (HEX #666666)
```

**사용**: 시험지 스타일, 단색 출력 대비, 공식 평가 문항.

### 전략 2: 2-Tone (흑 + 1 accent) — EBS/교과서 본문
**원칙**: 검정 기본 + **1개 accent color**로 강조 영역/정답 선·적분 구간 표시.

```latex
% EBS 스타일 (파란색 accent)
\definecolor{ebsBlue}{HTML}{1F4E79}   % 진한 남색
\definecolor{ebsBlueLight}{HTML}{BDD7EE} % 배경용 연한 파랑

% 교과서 스타일 (빨강/주황 accent)
\definecolor{txtRed}{HTML}{C00000}     % 진한 빨강 (오류 방지)
\definecolor{txtOrange}{HTML}{ED7D31}  % 주황
```

**적용 원칙**:
- Accent는 **면적의 10% 미만**에 한정 (과용 금지)
- 채움은 `opacity=0.2` 권장 → 텍스트 가독성 유지
- 선 accent는 `line width=1.2pt`로 구분

### 전략 3: 4-Color Palette — 교과서 최신판·문제집
**원칙**: 역할별로 4색을 엄격히 분담.

```latex
\definecolor{mainLine}{HTML}{2E3440}   % 거의 검정 (nord dark)
\definecolor{accent1}{HTML}{BF616A}    % 빨강 (영역1, 적분 구간)
\definecolor{accent2}{HTML}{5E81AC}    % 파랑 (영역2, 보조선 강조)
\definecolor{accent3}{HTML}{A3BE8C}    % 초록 (정답·일치)
\definecolor{neutral}{HTML}{D8DEE9}    % 연회색 (배경 grid)
```

**색맹 안전성**: 빨강-초록은 적록색맹에 불구별 → 면적으로 중첩 시 패턴 병용 필수.

## 출판사 실측 HEX 가설 (공개 자료 기준)
| 출판사 | Primary Accent | HEX 추정 |
|--------|---------------|---------|
| EBS 수능특강 | 남색 | #1F4E79 |
| 천재교육 | 빨강 | #C00000 |
| 미래엔 | 주황 | #E8801F |
| 비상교육 | 청록 | #0099A8 |
| 쎈/블랙라벨 | 검정 + 회색 | #000000 + #808080 |

> 실측값이 아님을 명시. 정확한 HEX는 AXIS A 코퍼스 측정으로 확정 필요.

## 색 사용 체크리스트
- [ ] 흑백 인쇄 시에도 의미가 전달되는가? (dashed/mark 병용)
- [ ] Accent가 전체의 10% 미만인가?
- [ ] 텍스트는 항상 흑색인가? (color on color 금지)
- [ ] 채움은 `opacity≤0.3`인가?
