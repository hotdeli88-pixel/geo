# C2 · 폰트 크기 계층 (Size Hierarchy)

> **목적**: 도형 내부 텍스트 요소별 권장 폰트 크기를 pt 수치로 확정
> **본문 기준**: 10.5pt (수능·EBS 일반 본문)

## 크기 계층 표

| 요소 | 기호 (tkz 매크로) | pt 권장값 | LaTeX 매크로 | 이유 |
|-----|------------------|-----------|-------------|------|
| 도표 제목 / 캡션 | — | 10.5pt | `\normalsize` | 본문 동일 |
| 정점 라벨 (A, B, C) | `\tkzLabelPoint` | **9pt** | `\small` | 본문보다 약간 작아 도형 주목 유지 |
| 변 길이 라벨 (숫자·기호) | `\tkzLabelSegment` | **9pt** | `\small` | 정점 라벨과 동급 |
| 각도 라벨 (도, `$60^\circ$`) | `\tkzLabelAngle` | **8pt** | `\footnotesize` | 각 내부 공간 제약 |
| 눈금 숫자 (coord ticks) | `pgfplots` tick label | **7pt** | `\scriptsize` | 밀집 방지 |
| 미세 보조 라벨 | — | 6pt | `\tiny` | 거의 사용 안 함 |
| 도형 속 강조 텍스트 | — | 10pt | `\small` bold | 극히 제한 |

## 출판사별 측정치 (추정)

| 출판사 | 본문 | 정점 | 변 길이 | 각도 | 눈금 |
|--------|-----|------|--------|------|------|
| 평가원 수능 | 10.5 | 10 | 10 | 9 | 8 |
| EBS 수능특강 | 10.5 | 9 | 9 | 8 | 7 |
| 천재·미래엔 교과서 | 10.5 | 10 | 10 | 9 | 8 |
| 쎈·블랙라벨 | 10 | 8 | 8 | 7 | 6 |
| 대치동 학원 | 10 | 7–8 | 7–8 | 6 | 6 |
| AMC/AIME | 10 | 10 | 10 | 9 | 8 |
| IB 컬러 | 11 | 11 | 10 | 10 | 9 |

**관찰**: 수능·AMC·IB는 **도형 라벨 ≒ 본문** (또는 ±1pt). 학원 교재·시판 문제집은 **도형 라벨 < 본문** 2–3pt.

## tkz-euclide 적용 방법

```latex
% 전역 기본 설정
\tkzSetUpLabel[font=\small]                  % 9pt (본문 10.5pt 대비)

% 부분별 재정의
\tkzLabelPoint[above, font=\small](A){$A$}
\tkzLabelSegment[font=\small](A,B){$4$}
\tkzLabelAngle[font=\footnotesize, pos=1.2](B,A,C){$60^\circ$}
```

## fontsize 세부 제어

LaTeX 표준 크기 매크로는 클래스별 상대값입니다. `\documentclass[10pt]{article}` 기준:

| 매크로 | 실제 pt |
|-------|---------|
| `\tiny` | 5 |
| `\scriptsize` | 7 |
| `\footnotesize` | 8 |
| `\small` | 9 |
| `\normalsize` | 10 |
| `\large` | 12 |

`standalone` 클래스에서 기본 10pt 옵션 사용 → 위 값 직접 적용 가능.

## 정밀 pt 지정
표준 매크로로 부족할 때:
```latex
{\fontsize{9}{11}\selectfont $A$}           % 9pt, 줄간 11pt
```

## 결정 트리

```
도형 라벨 크기?
 ├── 수능풍 재현 → \small (9pt) 전역
 ├── 교과서풍 → \small (9pt) + 각도만 \footnotesize (8pt)
 ├── 압축(학원·시판) → \footnotesize (8pt) 전역
 └── 컬러 현대 → \normalsize (10pt) 전역
```

## 겹침·가독 체크

- 도형이 4cm × 4cm 이상 → \small (9pt) 기본 OK
- 도형이 2cm × 2cm 이하 → \footnotesize (8pt)로 축소
- 도형이 1cm × 1cm (인라인) → \scriptsize (7pt)

scale을 조정했다면 `transform shape`로 폰트도 같이 축소할지 판단:
```latex
\begin{tikzpicture}[scale=0.75, every node/.style={transform shape}]
```
**주의**: 폰트까지 scale되면 가독성 급락. 보통은 `transform shape` 빼고 폰트 유지.

## 출처
- [LaTeX Font Size — Wikibooks](https://en.wikibooks.org/wiki/LaTeX/Fonts#Sizing_text)
- [TikZ Node Font Size Guide](https://copyprogramming.com/howto/adjust-the-font-size-of-a-node-in-tikz)
- tkz-euclide 매뉴얼 (프로젝트 root)
