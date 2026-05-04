# A1 · 수능·평가원 기출 스타일

> **대상**: 한국교육과정평가원(KICE) 발행 대학수학능력시험·6월/9월 모의평가 수학 문항
> **출처**: assessment.re.kr(기출 PDF), KICE 학생평가지원포탈(stas.moe.go.kr)

## 디자인 언어 요약
- **절대주의**: 장식 전혀 없음. 정보 전달만을 위한 순수 벡터 도형.
- **흑백 단색**: 컬러 인쇄 시 평가원 블루(후술) 1색만 제한적 사용. 기본은 순흑(K=100).
- **벡터 원본**: 시험지 조판 도구(주로 QuarkXPress 구판·InDesign CJK)에서 EPS/PDF 벡터로 삽입. PDF를 200% 확대해도 에일리어싱 없음.
- **직선 선호**: 자유곡선·bezier 장식 거의 없음. 호는 각 표시·원·부채꼴에 한정.

## 정량 지표 (추정)
| 항목 | 값 | 근거/메모 |
|------|-----|----------|
| 주 도형 선 굵기 | 0.5pt | 점선 호 치수와 동일 굵기 (균일) |
| 보조선(dashed) 굵기 | 0.4pt | 주선보다 약간 얇음 |
| dash 패턴 | on 2pt off 2pt | 표준 `dashed` 거의 동일 |
| 점(dot) 반지름 | 1.3pt (≈2.5pt diameter) | 꼭짓점만 표시, 나머지는 교점이라도 점 생략 |
| 라벨 폰트 크기 | 10pt (수식 기본) | 본문 10.5pt 기준 대비 약간 작음 |
| 점 이름 폰트 | italic (`$A$`) | 한국 관행: upright보다 italic 다수 |
| 각도 표기 | `60°` (Times/수식 italic) | `^\circ` 위첨자 |
| 길이 표기 | 숫자만, 단위 생략 (`4` not `4cm`) | 단위는 문제 본문에 명시 |
| 도형 여백 | 약 15% (padding/width) | 도형 주변 여백이 넉넉 |
| 색상 | 순흑 K100, 간혹 KICE 블루 `#1F4E79` | 블루는 강조 영역·채색 한정 |
| 마크 스트로크(동변 \|) 길이 | 약 5pt | 변에 수직, 굵기 0.5pt |

## 특징적 관행
1. **라벨 위치**: 점 외곽 2–3pt. 겹치지 않으면 `above/below`, 겹치면 8방위로 정밀 배치.
2. **각도 표시**: 내부 원호만 그리고 숫자는 원호 바깥 2pt. 채움(filled angle) 사용은 드묾 — 순수 작도 스타일.
3. **치수선**: 외부 치수선은 거의 사용 안 함. 변 라벨을 외측 중점 2pt 오프셋으로 직접 표기 (tkz-euclide `\tkzLabelSegment[above]`와 동일).
4. **직각 표시**: 크기 약 3pt 정사각형. 채움 없음.
5. **한글 혼용**: 도형 내부에는 한글 거의 없음 — "점 A", "점 B"는 본문에만. 도형에는 `A`, `B`만.

## tkz-euclide 재현 프리셋 스케치
```latex
\tkzSetUpPoint[size=0]                        % 점은 필요시에만 명시
\tkzSetUpLine[line width=0.5pt,color=black]
\tkzSetUpArc[line width=0.5pt,color=black]
\tkzSetUpLabel[font=\small]                    % 10pt 기준
```

## 미해결 질문
- 평가원이 사용하는 조판 소프트웨어가 확정되지 않음 (QuarkXPress CJK vs InDesign vs 자체 XML→PDF 파이프라인).
- KICE 블루의 정확한 HEX 값은 공식 문서 없음 — 추정치 `#1F4E79` (Office Calibri 계열 기본 블루와 유사).

## 출처
- [assessment.re.kr](https://www.assessment.re.kr/) — 평가원 공식
- [KICE 학생평가지원포탈](https://stas.moe.go.kr/) — 문항 보관
- 실측은 후속 Phase 1(코퍼스 수집 Track 2)에서 픽셀 측정으로 보정 필요.
