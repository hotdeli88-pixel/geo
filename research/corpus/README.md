---
name: Measurement Corpus README
description: Public-source-only corpus for tkz-skill AXIS A/C/E pt measurements
type: reference
---

# Measurement Corpus

이 디렉토리는 AXIS A(출판물 스타일), AXIS C(타이포그래피), AXIS E(선·색·채움)의
pt/HEX 실측 값을 `research/measurements.csv`에 기록하기 위한 메타데이터 저장소입니다.

## 공개 소스 전용 정책 (Public-source-only policy)

- **저작권 보호 자료는 저장하지 않습니다.** 스캔된 교과서 이미지, 사설 문제집
  PDF, 유료 구독 자료의 실물을 이 저장소에 커밋하지 않습니다.
- `measurements.csv`는 **메타데이터와 실측 수치만** 기록합니다. 원본 PDF·이미지
  파일은 커밋하지 않습니다.
- 인용 가능한 공개 소스만 사용합니다:
  - 한국교육과정평가원 공식 수능/모의평가 문제지 PDF (https://www.suneung.re.kr,
    https://www.assessment.re.kr) — 공익 목적 공개.
  - EBS 수능특강·수능완성 공개 미리보기 (https://www.ebsi.co.kr) — 부분 샘플만.
  - 에듀넷 고등수학 교과서 공개 샘플 (https://www.edunet.net) — 공공 교육 자료.
  - AMC/AIME 공식 PDF (https://www.maa.org/math-competitions) — MAA 공개 배포.
  - MIT OpenCourseWare 강의 노트 (https://ocw.mit.edu) — CC BY-NC-SA 라이선스.

## 측정 방법 (method 컬럼 값)

- `visual-estimate-pdf` — PDF 화면에 자를 맞대어 추정. **오차 ±0.1pt.**
- `vector-measurement` — PDF의 벡터 오브젝트에서 직접 stroke-width를 추출
  (예: `pdftotext`, `mutool`, `inkscape` extract). 오차 ≤0.05pt.
- `published-specification` — 출판사 공식 스타일 가이드·레이아웃 매뉴얼에 명시된
  값 인용.
- `secondary-source` — 2차 자료(리뷰·블로그 등). **근거 약함, 최소화할 것.**

## 한계 (Limits)

- `visual-estimate-pdf`는 ±0.1pt 불확실성이 있으며, 스캔 해상도·디스플레이 PPI에
  영향을 받습니다.
- 샘플 수가 12개(목표 50개)이므로 통계적 유의성은 낮고, **중앙값·최빈값 참조용**
  으로만 사용합니다.
- `color_count`는 흑백(1)/2도(2)/풀컬러(3+) 대분류. HEX 값은 별도 `colors.csv`로
  분리해야 합니다(추후 작업).

## 확장 방법 (How to extend)

1. 공개 소스 PDF를 내려받아 화면에 띄운다 (저장소에 커밋하지 않음).
2. 대표 도형 1개를 선택하고, 자/눈금을 맞대어 main line / aux line / label /
   point dot을 각각 측정한다.
3. 행을 `measurements.csv`에 추가:
   ```
   id,source,group,main_line_pt,aux_line_pt,label_pt,point_pt,color_count,notes,method
   ```
4. `notes` 컬럼에 URL 또는 식별 가능한 소스 이름을 반드시 포함한다.
5. `method` 컬럼에 위 4가지 값 중 하나를 기록한다.

## 그룹 분류 (group 컬럼)

- `exam-korea` — 한국 수능·모의평가
- `textbook-korea` — 한국 교과서·수능특강·EBS 완성
- `workbook-korea` — 한국 문제집 (쎈, 일품 등) — **공개 샘플 한정**
- `exam-us` — AMC/AIME/Putnam 등 미국 수학 경시
- `lecture-us` — MIT OCW 등 영문 강의 자료

## 재현 (Replication)

각 행을 검증하려면:
1. `notes` 컬럼의 URL 또는 소스명으로 원본을 찾는다.
2. 동일 해상도(권장 200dpi 이상)로 화면 표시.
3. `method`에 명시된 방식으로 재측정.
4. 편차가 ±0.15pt 이상이면 해당 행을 `needs-review`로 표시.
