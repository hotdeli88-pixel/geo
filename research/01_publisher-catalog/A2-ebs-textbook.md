# A2 · EBS 수능특강/완성 + 중·고 교과서 스타일

> **대상**: EBS 수능특강·수능완성·인터넷강의 교재, 검정 교과서(천재교육·미래엔·동아출판·비상교육·지학사·금성출판사)
> **출처**: ebsi.co.kr, 교과서민원바로처리센터(에듀넷) 미리보기

## 디자인 언어 요약
- **교육적 2-tone**: 기본 흑 + 강조색 1개(출판사별: EBS 오렌지 `#FF6B35`, 미래엔 블루 `#0066CC`, 천재 레드 `#E8334D`).
- **보조선 풍부**: 보충 설명·유도 과정이 도형에 포함. 점선 보조선 평균 2–4개.
- **친화적 굵기**: 선이 수능보다 약간 굵어 초보자 가독성 우선.
- **컬러 음영**: 각·영역 `fill` 사용 적극 (opacity 0.1–0.3). 수능은 거의 안 씀.

## 정량 지표 (추정)
| 항목 | EBS 수능특강 | 검정 교과서(천재/미래엔) |
|------|-------------|------------------------|
| 주 선 굵기 | 0.6pt | 0.7pt |
| 보조선 굵기 | 0.4pt dashed | 0.4pt dashed/dotted |
| 점 반지름 | 1.5pt | 1.8pt (더 강조) |
| 라벨 폰트 | 9–10pt Latin Modern / 본문 맑은고딕 10.5pt | 10pt Noto Serif KR 가능성 |
| 강조색 | `#FF6B35` 오렌지 | `#0066CC`(미래엔)·`#E8334D`(천재) |
| 채움 opacity | 0.15 | 0.2 |
| 마크 스트로크 | 약 5.5pt | 약 6pt |
| 도형 여백 | 12% | 15% (한결 여유) |

## 특징적 관행
1. **2-tone 역할 분담**: 강조색은 (a) 구하려는 대상 선분·영역 표시, (b) 정답 포인트 강조에만 사용. 일반 변은 흑색.
2. **한글 라벨**: 도형 내부에 "(가)", "(나)" 같은 케이스 라벨이 흑색 박스로 표기. 점 이름은 `A`, `B` 알파벳.
3. **각도 채움**: 동위각·엇각 해설 시 같은 색 fill로 대응. 수능 기출과 크게 다른 지점.
4. **치수선**: 변 외측 2–3pt 오프셋에 라벨 직접. 외부 dashed 치수선은 부피·길이 측정 강조 시에만.
5. **화살표**: 평행선 표시 `>>` 2중 화살표 자주 등장 (수능은 드묾).

## tkz-euclide 재현 프리셋 스케치
```latex
\tkzSetUpPoint[size=2,color=black,fill=black]
\tkzSetUpLine[line width=0.6pt]
\definecolor{EBSaccent}{HTML}{FF6B35}
\tkzSetUpLabel[font=\footnotesize]
% 강조색 선: \tkzDrawSegment[color=EBSaccent,line width=0.8pt](A,B)
% 채움: \tkzFillAngle[fill=EBSaccent!20,opacity=0.3,size=0.8](A,O,B)
```

## 한글 폰트 사용 추정
- **교과서**: 본문은 중등 기준 12pt SM신명조 또는 Adobe 명조. 최신판은 맑은고딕·Pretendard 가능성.
- **EBS**: 표지·제목 Pretendard, 본문 맑은고딕·SM신신명조.
- 도형 내부 한글은 거의 없고, 있더라도 수식 폰트(LM Math)와 혼용.

## 미해결 질문
- 각 출판사 실제 XSL·InDesign 조판 프로파일 확보 불가. 측정은 PDF→픽셀 기반 추정.
- 2026 개정 교과서의 컬러 정책 변경 여부 (녹색 A/친환경 잉크 요구 등)는 미확인.

## 출처
- [EBSi 교재](https://www.ebsi.co.kr/ebs/pot/potn/retrieveBookSubMain.ebs)
- [EBS 수능특강 소개](https://www.ebsi.co.kr/ebs/pot/potg/retrieveSeriesSubjectList.ebs?seriesGrpId=PKG_0001&seriesId=PRO_1797)
- [수능특강 나무위키](https://namu.wiki/w/%EC%88%98%EB%8A%A5%ED%8A%B9%EA%B0%95)
