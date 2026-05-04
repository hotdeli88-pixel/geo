# A5 · 해외 비교군 (AMC/AIME · IB · A-level · MIT OCW)

> **대상**: 미국 수학경시(AMC 8/10/12, AIME), IB Diploma Math AA/AI, 영국 A-level(Cambridge/Edexcel), MIT OpenCourseWare 수학 강의록

## 디자인 언어 요약 — 군별 특징

### A5a. AMC / AIME (MAA)
- **조판**: Asymptote (벡터 언어) 기본. `.asy` 소스가 공개된 경우가 많음.
- **기본값**: 선 굵기 0.5bp (약 0.5pt), 폰트 Computer Modern / Times.
- **스타일**: 완전 흑백, 라벨 italic, 장식 없음. 수능과 유사한 미니멀 학계풍.
- **특징**: 라벨 배치에 `Label("A", A, NE)` 방식 — 8방위 명시.

### A5b. IB Math
- **출판사**: Pearson, Oxford, Haese & Harris.
- **스타일**: 풀컬러 3–5색, 개념 색분리(각 개념=고유색). 교과서 대비 가장 컬러풀.
- **선 굵기**: 0.7–1.0pt (두꺼움, 초급자 가독성).
- **한글 대응 없음**: 영어 전용.

### A5c. A-level (Edexcel/Cambridge)
- **스타일**: 영국 공식 시험지는 흑백 + 1 spot color (보통 녹색 `#006837`).
- **선 굵기**: 0.6pt.
- **폰트**: Times New Roman + custom math.
- **특징**: 눈금자(ruler) 사용 가능한 작도 문제 많음 → 도형 여백 크고 눈금 격자 배경 흔함.

### A5d. MIT OCW
- **조판**: LaTeX + TikZ/PSTricks 기반. 교수별 편차 큼.
- **스타일**: 흑백 레트로(1990~2000년대 스캔 PDF 다수) vs. 최신 컬러 SVG(2020~).
- **폰트**: Computer Modern 절대 다수.

## 정량 지표 (추정)
| 군 | 주선 | 점 | 라벨 | 색 | 여백 |
|----|------|-----|------|-----|------|
| AMC/AIME | 0.5pt | 1.5pt | 10pt CM | 1색 | 15% |
| IB | 0.8pt | 2.0pt | 11pt Sans | 4–5색 | 20% |
| A-level | 0.6pt | 1.8pt | 10pt Times | 2색 | 18% |
| MIT OCW | 0.5pt | 1.5pt | 10pt CM | 1–2색 | 15% |

## 한국 vs 해외 대비 관찰
1. **한국 수능이 훨씬 미니멀**: 평가원 흑백 선호는 AMC와 유사. IB와 극명한 대조.
2. **라벨 italic 보편**: 전 세계 공통 (ISO 80000-2에 대해 관행은 혼재).
3. **각도 표기**: 한국 `60°`, 영미 `60^\circ` (같음). IB는 `^\circ` 대신 `º`(ordinal) 혼용.
4. **치수선**: 영미 공학 도형은 화살표 치수선(dimension line with arrowheads) 흔함. 한국은 드묾.
5. **그리드**: A-level이 좌표평면 눈금 격자가 가장 진함. 수능은 눈금 최소화.

## 시사점 (국내 skill.md 방향)
- 기본 프리셋은 **수능/AMC 교집합** = 흑백 미니멀이 국제 표준.
- 교과서 프리셋은 **EBS/IB 교집합** = 2-tone이 교육적 기본.
- 현대 프리셋은 IB 스타일(풀컬러) 참고 — 디지털 교재 대응.

## 출처
- [Asymptote 공식 매뉴얼](https://asymptote.sourceforge.io/asymptote.pdf)
- [Asymptote Figure size](https://asymptote.sourceforge.io/doc/Figure-size.html)
- [AoPS Asymptote Basics](https://artofproblemsolving.com/wiki/index.php/Asymptote:_Basics)
- [AMC and AIME geometry must-know techniques (Amazon)](https://www.amazon.com/AMC-AIME-geometry-must-know-techniques/dp/B0CJBJMJRX)
- [Computer Modern Wikipedia](https://en.wikipedia.org/wiki/Computer_Modern)
